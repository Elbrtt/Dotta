import { useEffect, useState } from "react"
import type { AlertFull } from "../models"
import {endpoint} from "../utils";

export default function AlertDetail({alertId}: {alertId: number | null}) {
  const [alert, setAlert] = useState<AlertFull | null>(null);

  useEffect(() => {
    if (alertId === null) return
    const load = async () => {
      const response = await fetch(`/api/alerts/${alertId}`);

      if (!response.ok) return;
      const data: AlertFull = await response.json();

      setAlert(data);
    }
    load()
  }, [alertId]);

  if (!alert) {
    return (
      <aside className="pane detail" id="alert-detail">
        <div className="pane-head"><h2>Selected alert</h2></div>
        <div className="detail-body">Click one of the alerts to show detail</div>
      </aside>
    )
  }

  return (
    <>
      <aside className="pane detail" id="alert-detail" aria-label="Selected alert">
        <div className="pane-head"><h2>Selected alert</h2><span>flow {alert.flow_id}</span></div>
        <div className="tabs" role="tablist">
          <a href="#alert-detail" role="tab" aria-current="true">Event</a>
          <a href="#alert-detail" role="tab">Rule</a>
          <a href="#alert-detail" role="tab">Flow</a>
          <a href="#alert-detail" role="tab">Related</a>
        </div>
        <div className="detail-body">
          <h3>{alert.signature}</h3>
          <p className="sub">sid {alert.sid}, severity {alert.severity}, action {alert.action}</p>
          <dl className="kv">
            <dt>time</dt><dd>{new Date(alert.ts).toLocaleTimeString('en-GB')}</dd>
            <dt>source</dt><dd>{endpoint(alert.src_ip,alert.src_port)}</dd>
            <dt>destination</dt><dd>{endpoint(alert.dest_ip,alert.dest_port)}</dd>
            <dt>app proto</dt><dd>{alert.app_proto || 'none'}</dd>
            <dt>category</dt><dd>{alert.category}</dd>
          </dl>
          <pre>
          {JSON.stringify(alert.raw,null,2)}
          </pre>
        </div>
      </aside>
    </>
  )
}
