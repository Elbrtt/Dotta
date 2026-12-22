#!/bin/bash
set -euo pipefail

INTERNAL_IP="172.30.0.2"
SUBNET="172.30.0.0/24"

# 1. Temukan interface secara dinamis
# Internal = interface yang punya IP 172.30.0.2
INT_IF=$(ip -o -4 addr show | awk -v ip="$INTERNAL_IP/" 'index($4, ip)==1 {print $2}' | head -n1)
# Uplink = interface IPv4 lain selain loopback dan internal
EXT_IF=$(ip -o -4 addr show | awk -v i="$INT_IF" '$2!=i && $2!="lo" {print $2}' | head -n1)

if [ -z "$INT_IF" ] || [ -z "$EXT_IF" ] || [ "$INT_IF" = "$EXT_IF" ]; then
  echo "[entrypoint] interface discovery failed (INT_IF='$INT_IF' EXT_IF='$EXT_IF')"
  ip -o -4 addr show
  exit 1
fi

# 2. Tentukan gateway uplink (alamat pertama .1 dari subnet uplink)
UPLINK_NET=$(ip -o -4 route show dev "$EXT_IF" | awk '$1 ~ /\// {print $1; exit}')
UPLINK_GW=$(echo "${UPLINK_NET%/*}" | awk -F. '{printf "%d.%d.%d.%d", $1,$2,$3,$4+1}')

if [ -z "$UPLINK_NET" ] || [ -z "$UPLINK_GW" ]; then
  echo "[entrypoint] cannot determine uplink gateway on $EXT_IF"
  exit 1
fi

# 3. Buang semua default route bawaan Docker, lalu jadikan uplink satu-satunya jalur keluar
while ip route del default 2>/dev/null; do :; done
ip route add default via "$UPLINK_GW" dev "$EXT_IF"

echo "[entrypoint] INT_IF=$INT_IF EXT_IF=$EXT_IF UPLINK_GW=$UPLINK_GW"

# 4. Pastikan IP forwarding aktif (diatur lewat sysctls di compose.yaml)
if [ "$(cat /proc/sys/net/ipv4/ip_forward)" != "1" ]; then
  echo "[entrypoint] ip_forward is not enabled"; exit 1
fi

# Simpan nama interface untuk dipakai saat testing
printf 'INT_IF=%s\nEXT_IF=%s\n' "$INT_IF" "$EXT_IF" > /run/ids_ifaces.env

# 5. NAT: ganti source IP paket keluar menjadi IP uplink Suricata
iptables -t nat -C POSTROUTING -s "$SUBNET" -o "$EXT_IF" -j MASQUERADE 2>/dev/null \
  || iptables -t nat -A POSTROUTING -s "$SUBNET" -o "$EXT_IF" -j MASQUERADE

# 6. Izinkan trafik keluar dan balasannya
iptables -C FORWARD -i "$INT_IF" -o "$EXT_IF" -j ACCEPT 2>/dev/null \
  || iptables -A FORWARD -i "$INT_IF" -o "$EXT_IF" -j ACCEPT
iptables -C FORWARD -i "$EXT_IF" -o "$INT_IF" -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT 2>/dev/null \
  || iptables -A FORWARD -i "$EXT_IF" -o "$INT_IF" -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT

# 7. Tes config, lalu jalankan Suricata (IDS pasif) di interface internal
suricata -T -c /etc/suricata/suricata.yaml
exec suricata -c /etc/suricata/suricata.yaml --af-packet="$INT_IF" -k none
