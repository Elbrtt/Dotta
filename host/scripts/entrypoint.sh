#!/bin/bash
set -e
ip route replace default via 172.30.0.2
echo "nameserver 1.1.1.1" > /etc/resolv.conf
exec sleep infinity
