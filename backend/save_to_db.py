import json


def save_alert(db, event):
    alert = event["alert"]
    db.execute(
        """
        INSERT into alerts (
            ts, flow_id, src_ip, src_port, dest_ip, dest_port,
            proto, app_proto, sid, signature, category,
            severity, action, raw
        )VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """,
        (
            event["timestamp"].replace("+0000", "Z"),
            event.get("flow_id"),
            event.get("src_ip"),
            event.get("src_port"),
            event.get("dest_ip"),
            event.get("dest_port"),
            event.get("proto"),
            event.get("app_proto"),
            alert["signature_id"],
            alert["signature"],
            alert["category"],
            alert["severity"],
            alert["action"],
            json.dumps(event),
        ),
    )


def save_dns(db, event):

    dns = event["dns"]
    db.execute(
        """
        INSERT into dns(
            ts, flow_id, src_ip, rrname, rrtype, rcode, answers
        )VALUES (?, ?, ?, ?, ?, ?, ?)
        """,
        (
            event["timestamp"].replace("+0000", "Z"),
            event.get("flow_id"),
            event.get("src_ip"),
            dns.get("rrname"),
            dns.get("rrtype"),
            dns.get("rcode"),
            json.dumps(dns.get("answers", [])),
        ),
    )


def save_flow(db, event):

    flow = event["flow"]
    db.execute(
        """
        INSERT into flows (
            ts, flow_id, src_ip, src_port, dest_ip, dest_port,
            proto, app_proto, bytes_out, bytes_in, state
        )VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """,
        (
            event["timestamp"].replace("+0000", "Z"),
            event.get("flow_id"),
            event.get("src_ip"),
            event.get("src_port"),
            event.get("dest_ip"),
            event.get("dest_port"),
            event.get("proto"),
            event.get("app_proto"),
            flow.get("bytes_toserver"),
            flow.get("bytes_toclient"),
            flow.get("state"),
        ),
    )


def save_http(db, event):
    http = event["http"]
    db.execute(
        """
        INSERT into http(
            ts, flow_id, src_ip,
            hostname, url, method, status, user_agent
        )VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        """,
        (
            event["timestamp"].replace("+0000", "Z"),
            event.get("flow_id"),
            event.get("src_ip"),
            http.get("hostname"),
            http.get("url"),
            http.get("http_method"),
            http.get("status"),
            http.get("http_user_agent"),
        ),
    )


def save_tls(db, event):
    tls = event["tls"]
    db.execute(
        """
        INSERT into tls(
            ts, flow_id, src_ip,
            sni, version
        )VALUES (?, ?, ?, ?, ?)
        """,
        (
            event["timestamp"].replace("+0000", "Z"),
            event.get("flow_id"),
            event.get("src_ip"),
            tls.get("sni"),
            tls.get("version"),
        ),
    )


def save_stats(db, event):
    stats = event["stats"]
    capture = stats["capture"]
    detect_engine = stats["detect"]["engines"][0]
    db.execute(
        """
        INSERT into stats(
            ts, uptime, packets, drops, rules_loaded
        )VALUES (?, ?, ?, ?, ?)
        """,
        (
            event["timestamp"].replace("+0000", "Z"),
            stats.get("uptime"),
            capture.get("kernel_packets"),
            capture.get("kernel_drops"),
            detect_engine.get("rules_loaded"),
        ),
    )
