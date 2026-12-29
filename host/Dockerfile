FROM ubuntu:24.04
RUN apt-get update && apt-get install -y --no-install-recommends \
    curl iproute2 iputils-ping dnsutils python3 ca-certificates \
&& rm -rf /var/lib/apt/lists/*
COPY scripts /scripts/
RUN chmod +x /scripts/*.sh
ENTRYPOINT [ "/scripts/entrypoint.sh" ]
CMD [ "bash","-c","bash /scripts/simulate.sh; exec sleep infinity" ]
