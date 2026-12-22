FROM ubuntu:24.04
RUN apt-get update && apt-get install -y --no-install-recommends \
    suricata iproute2 iputils-ping iptables tcpdump jq ca-certificates \
&& rm -rf /var/lib/apt/lists/*

RUN mkdir -p /etc/suricata/rules
COPY suricata.yaml /etc/suricata/suricata.yaml
COPY local.rules /etc/suricata/rules/local.rules
COPY entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh
ENTRYPOINT [ "/entrypoint.sh" ]
