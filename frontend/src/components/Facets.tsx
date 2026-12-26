import type { Summary } from "../models"
import { useApi } from "../useApi"

export default function Facets() {

  const summaryData = useApi<Summary>('/api/summary')

  return (
    <>
<aside className="pane" id="facets" aria-label="Facets">
        <div className="pane-head"><h2>Facets</h2><span>all time</span></div>
        <div className="facet">
          <h3>Severity</h3>
          <ul>
            {summaryData?.severity.map((s) => (
              <li key={s.severity}><a href="#alerts"><span><span className={`swatch sev-${s.severity}`}></span>{s.severity}</span><span className="count">{s.total}</span></a></li>
            ))}
            {/*<li><a href="#alerts"><span><span className="swatch sev-1"></span>1</span><span className="count">7</span></a></li>
            <li><a href="#alerts" aria-current="true"><span><span className="swatch sev-2"></span>2</span><span className="count">53</span></a></li>
            <li><a href="#alerts"><span><span className="swatch sev-3"></span>3</span><span className="count">68</span></a></li>*/}
          </ul>
        </div>
        <div className="facet">
          <h3>Protocol</h3>
          <ul>
            {summaryData?.alert_protocols.map((a) => (
              <li key={a.proto}><a href="#alerts"><span>{a.proto}</span><span className="count">{a.total}</span></a></li>
            ))}
          </ul>
        </div>
        <div className="facet">
          <h3>Source host</h3>
          <ul>
            {summaryData?.top_hosts.map((t) => (
              <li key={t.src_ip}><a href="#alerts"><span>{t.src_ip}</span><span className="count">{t.total}</span></a></li>

            ))}
          </ul>
        </div>
        <div className="facet">
          <h3>Category</h3>
          <ul>
            {summaryData?.categories.map((c) => (
              <li key={c.category}><a href="#alerts"><span>{c.category}</span><span className="count">{c.total}</span></a></li>
            ))}
          </ul>
        </div>
      </aside>
    </>
  )
}
