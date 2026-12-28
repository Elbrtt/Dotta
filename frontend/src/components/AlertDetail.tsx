import { useEffect, useState } from "react"
import type { AlertFull } from "../models"
import {endpoint} from "../utils";
import FlowTab from "./FlowTab";
import RelatedTab from "./RelatedTab";
import RuleTab from "./RuleTab";

const JSON_TOKEN = /("(?:\\.|[^"\\])*"(?:\s*:)?|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?|\btrue\b|\bfalse\b|\bnull\b)/g

const highlightJson = (value: unknown) => {
  // hasil split: index ganjil adalah token, index genap teks biasa
  return JSON.stringify(value, null, 2).split(JSON_TOKEN).map((part, i) => {
    if (i % 2 === 0) return part
    const kind = !part.startsWith('"') ? 'j-n' : part.endsWith(':') ? 'j-k' : 'j-s'
    return <span key={i} className={kind}>{part}</span>
  })
}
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

  type Tab ='event' | 'rule'| 'flow' | 'related'
  const [tab, setTab] = useState<Tab>('event')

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
          <a href="#alert-detail" role="tab" aria-current={tab === 'event'} onClick={(e) => { e.preventDefault(); setTab('event') }}>Event</a>
          <a href="#alert-detail" role="tab" aria-current={tab === 'rule'} onClick={(e) => { e.preventDefault(); setTab('rule')}}>Rule</a>
          <a href="#alert-detail" role="tab" aria-current={tab === 'flow'} onClick={(e) => { e.preventDefault(); setTab('flow')}}>Flow</a>
          <a href="#alert-detail" role="tab" aria-current={tab === 'related'} onClick={(e) => { e.preventDefault(); setTab('related')}}>Related</a>
        </div>
        <div className="detail-body">
          <h3>{alert.signature}</h3>
          <p className="sub">sid {alert.sid}, severity {alert.severity}, action {alert.action}</p>
          {tab === 'event' && (
            <>
            <dl className="kv">
              <dt>time</dt><dd>{new Date(alert.ts).toLocaleTimeString('en-GB')}</dd>
              <dt>source</dt><dd>{endpoint(alert.src_ip,alert.src_port)}</dd>
              <dt>destination</dt><dd>{endpoint(alert.dest_ip,alert.dest_port)}</dd>
              <dt>app proto</dt><dd>{alert.app_proto || 'none'}</dd>
              <dt>category</dt><dd>{alert.category}</dd>
            </dl>
            <pre>{highlightJson(alert.raw)}</pre>
            </>
          )}
          { tab === 'rule' && <RuleTab sid={alert.sid}/>}
          {tab === 'flow' && <FlowTab flowId={alert.flow_id} />}
          {tab === 'related' && <RelatedTab flowId={alert.flow_id} currentId={alert.id} />}
        </div>
      </aside>
    </>
  )
}
