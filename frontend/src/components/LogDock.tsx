import type { Flow, Dns, Http } from "../models"
import { useApi } from "../useApi"
import {endpoint, formatBytes} from "../utils"

export default function LogDock() {

  const flowsData = useApi<Flow[]>('/api/flows?limit=5') ?? []
  const dnsData = useApi<Dns[]>('/api/dns?limit=5') ?? []
  const httpData = useApi<Http[]>('/api/http?limit=5') ?? []


  return (
    <>
<div className="dock">
      <section className="pane" id="flows" aria-label="Flows">
        <div className="pane-head"><h2>Flows</h2><span>active and recent</span></div>
        <table id="flows-table">
          <thead><tr><th scope="col">Source</th><th scope="col">Destination</th><th scope="col">App</th><th scope="col" className="num">Out</th><th scope="col" className="num">In</th><th scope="col">State</th></tr></thead>
          <tbody>
              {flowsData.map((f) => (
              <tr key={f.id}>
                  <td>{endpoint(f.src_ip, f.src_port)}</td>
                  <td>{endpoint(f.dest_ip, f.dest_port)}</td>
                  <td>{f.app_proto ?? 'none'}</td>
                  <td className="num">{formatBytes(f.bytes_out)}</td>
                  <td className="num">{formatBytes(f.bytes_in)}</td>
                  <td>{f.state}</td>
              </tr>
            ))}
            {/*<tr><td>172.30.0.10</td><td>93.184.216.34:80</td><td>http</td><td className="num">1.2K</td><td className="num">48.6K</td><td className="ok">est</td></tr>*/}
            {/*<tr><td>172.30.0.10</td><td>172.30.0.1:53</td><td>dns</td><td className="num">86</td><td className="num">214</td><td>closed</td></tr>*/}
          </tbody>
        </table>
      </section>

      <section className="pane" id="dns" aria-label="DNS log">
        <div className="pane-head"><h2>DNS</h2><span>queries</span></div>
        <table id="dns-table">
          <thead><tr><th scope="col">Time</th><th scope="col">Host</th><th scope="col">Query</th><th scope="col">Result</th></tr></thead>
            <tbody>
              {dnsData.map((d) => (
                <tr key={d.id}>
                  <td>{new Date(d.ts).toLocaleTimeString('en-GB')}</td>
                  <td>{d.src_ip}</td>
                  <td className="trunc" title={`${d.rrname}`}>{d.rrname}</td>
                  <td>{d.rcode}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </section>

      <section className="pane" id="http" aria-label="HTTP log">
        <div className="pane-head"><h2>HTTP</h2><span>requests</span></div>
        <table id="http-table">
          <thead><tr><th scope="col">Time</th><th scope="col">Method</th><th scope="col">Host</th><th scope="col">Path</th><th scope="col" className="num">Status</th></tr></thead>
            <tbody>
              {httpData.map((h) => (
                <tr key={h.id}>
                  <td>{new Date(h.ts).toLocaleTimeString('en-GB')}</td>
                  <td>{h.method}</td>
                  <td className="trunc" title={`${h.hostname}`}>{h.hostname}</td>
                  <td className="trunc" title={`${h.url}`}>{h.url}</td>
                  <td className="num">{h.status}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </section>
    </div>
    </>
  )
}
