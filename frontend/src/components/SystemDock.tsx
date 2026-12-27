import type {Rule,Stats,Summary } from "../models"
import { useApi } from "../useApi"
import { formatUptime } from "../utils"
import { HOST_NAMES } from "../utils"


export default function SystemDock() {

  const summaryData = useApi<Summary>('/api/summary')
  const statsData = useApi<Stats>('/api/stats/latest')
  const ruleData = useApi<Rule[]>('/api/rules') ?? []

  const isRunning =
    statsData !== null && Date.now() - new Date(statsData.ts).getTime() < 60_000

  return (
    <>
{/* ===== Dock 2: hosts, sensor, rulesets ===== */}
    <div className="dock">
      <section className="pane" id="hosts" aria-label="Hosts">
        <div className="pane-head"><h2>Hosts</h2><span>172.30.0.0/24</span></div>
        <table id="hosts-table">
          <thead><tr><th scope="col">Address</th><th scope="col">Name</th><th scope="col" className="num">Alerts</th></tr></thead>
            <tbody>
              {summaryData?.top_hosts.map((th) => (
                <tr key={th.src_ip}><td>{th.src_ip}</td><td>{HOST_NAMES[th.src_ip] ?? '-'}</td><td className="num">{ th.total}</td></tr>
              ))}
            {/*<tr><td>172.30.0.1</td><td>gateway</td><td className="num">0</td></tr>*/}
          </tbody>
        </table>
      </section>

      <section className="pane" id="sensor" aria-label="Sensor">
        <div className="pane-head"><h2>Sensor</h2><span>health</span></div>
        <dl className="kv">
            <dt>status</dt><dd className={isRunning ? 'ok' : 'muted' }>{ isRunning ? 'running' : 'down'}</dd>
            <dt>uptime</dt><dd>{ statsData ? formatUptime(statsData?.uptime) : '-'}</dd>
            <dt>packets</dt><dd>{ statsData?.packets ?? '-'}</dd>
            <dt>drops</dt><dd>{ statsData?.drops ?? '-'}</dd>
            <dt>last update</dt><dd>{statsData ? new Date (statsData?.ts).toLocaleTimeString('en-GB') : '-'}</dd>
        </dl>
      </section>

      <section className="pane" id="rulesets" aria-label="Rulesets">
        <div className="pane-head"><h2>Rules</h2><span>hits all time</span></div>
        <table id="rules-table">
          <thead><tr><th scope="col">SID</th><th scope="col">Signature</th><th scope="col" className="num">Hits</th><th scope="col">Last Seen</th></tr></thead>
            <tbody>
              {ruleData.map((r) => (
                <tr key={r.sid}>
                  <td>{r.sid}</td><td className="trunc">{r.signature}</td><td className="num">{r.total}</td><td>{new Date(r.last_seen).toLocaleTimeString('en-GB')}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </section>
    </div>
    </>
  )
}
