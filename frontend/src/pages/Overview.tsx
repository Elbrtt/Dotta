import { useEffect } from 'react'
import type { CSSProperties } from 'react'
import { Link } from 'react-router'
import { useApi } from '../useApi'
import type { Summary, Stats, Rule, Dns, Finding} from '../models'
import { formatUptime, HOST_NAMES, isSensorRunning } from '../utils'

export default function Overview() {
  useEffect(() => {
    document.body.className = 'page-overview'
    document.title = 'Dotta / overview'
  }, [])

  const summaryData = useApi<Summary>('/api/summary');
  const statsData = useApi<Stats>('/api/stats/latest');
  const rulesData = useApi<Rule[]>('/api/rules') ?? [];
  const dnsData = useApi<Dns[]>('/api/dns?limit=500') ?? [];
  const findings: Finding[] = [];

  const drop = statsData && statsData.packets > 0 ? `${((statsData.drops / statsData.packets) * 100).toFixed(2)}%` : '-';
  const isRunning = isSensorRunning(statsData);
  const signatures = summaryData?.top_signatures ?? [];
  const maxSignatures = Math.max(...signatures.map((i) => i.total), 1);

  const hosts = summaryData?.top_hosts ?? [];
  const maxHosts = Math.max(...hosts.map((i) => i.total), 1);

  const total = summaryData?.total_alerts ?? 0;
  const topHost = hosts[0] //all time host in Array
  const share = topHost && total > 0 ? Math.round((topHost.total / total) * 100) : 0;

  let headline = 'Loading sensor data...';

  if (summaryData) {
    if (total === 0) {
      headline = 'No alerts recorded yet';
    }
    else if (share > 50) {
      headline = `${topHost.src_ip} is behind ${share}% of alerts`;
    }
    else {
      headline = `${total} alerts spread across ${hosts.length} hosts`;
    }
  }


  const worst = [...rulesData].sort((a, b) => a.severity - b.severity)[0]
  if (worst) {
    findings.push({
      severity: worst.severity,
      title:`${worst.signature} fired ${worst.total} times`,
      detail:`Latest at ${new Date (worst.last_seen).toLocaleTimeString('en-GB')}`,
      link:'/monitor#alerts',
      linkText:'Open in monitor',
    })
  }

  if (topHost && share > 50){
    findings.push({
      severity: 2,
      title: `${topHost.total} of ${total} alerts come from one host`,
      detail: `Source host: ${topHost.src_ip}`,
      link: '/monitor#hosts',
      linkText:'See in Hosts',
    })
  }

  const failedDns = dnsData.filter(d => d.rcode !== 'NOERROR')

  if (failedDns.length > 0) {
    findings.push({
      severity: 2,
      title: `${failedDns.length} DNS lookups failed`,
      detail: `Most recent failed dns: ${failedDns[0].rrname ?? '-'}`,
      link: '/monitor#dns',
      linkText:'Look DNS log',
    })
  }

  if (statsData) {
    const dropRate = statsData.packets > 0 ? statsData.drops / statsData.packets : 0;
    const healthy = isRunning && dropRate < 0.01;

    findings.push({
      severity: healthy ? 3 : 1,
      title: !isRunning
        ? 'No Recent Data from the sensor'
        : healthy ? 'The sensor is healthy' : 'The sensor is dropping packets',
      detail: isRunning
        ? `Packet drops ${drop}, uptime ${formatUptime(statsData.uptime)}`
        : `Last Updatea at ${new Date(statsData.ts).toLocaleTimeString('en-GB')}.`,
      link: '/monitor#sensor',
      linkText:'Check in sensor',
    })
  }

  const severity = summaryData?.severity ?? [];
  const maxSeverity = Math.max(...severity.map(i => i.total), 1);

  const protocols = summaryData?.traffic_protocols ?? []
  const totalProtocols = protocols.reduce((sum, p) => sum + p.total, 0)

  const alertsPerHour = summaryData?.alerts_per_hour ?? []
  const hours = Array.from({ length: 24 }, (_, i) => {
    const date = new Date(Date.now() - (23 - i) * 3_600_000)
    const key = date.toISOString().slice(0, 13)

    const found = alertsPerHour.find((a) => a.hour === key)
    return {key,total:found?.total ?? 0}
  })
  const maxHour =  Math.max(...hours.map((i) => i.total),1)


  return (
    <>
<main className="container" id="top">
    {/* ===== Banner with the day's headline ===== */}
    <div className="banner">
      <pre aria-hidden="true">{`    .-----------------.
    [] .-----------. []
    []  [!]  REC  o  []
    []  -----------  []
    []   ▒    █      []
    []   █▓  ██  ▄░  []
    []  ░▒▓█████▓▒░  []
    []  -----------  []
    |-----------------|
     ^##._|_|_|_|_.##^
        '#======#'`}</pre>
      <div>
            <h1>{headline}</h1>
        <p>The gateway sensor watches 172.30.0.0/24 and has recorded {total} alerts so far.</p>
        <dl className="kv" id="sensor-summary">
          <div><dt>engine</dt><dd className="ok">suricata 7.0</dd></div>
          <div><dt>interface</dt><dd>eth0</dd></div>
          <div><dt>rules</dt><dd>{statsData?.rules_loaded ?? '-'}</dd></div>
          <div><dt>uptime</dt><dd>{statsData ? formatUptime(statsData?.uptime): '-'}</dd></div>
        </dl>
      </div>
    </div>

    {/* ===== Findings: the conclusions ===== */}
    <section id="findings">
      <div className="section-head">
        <h2>What the sensor found</h2>
        <span className="muted">all time</span>
      </div>
      <ul className="findings" id="findings-list">
        {findings.map((f) => (
          <li key={f.title}>
            <span className={`sev sev-${f.severity}`}>{f.severity}</span>
            <div>
              <strong>{f.title}</strong>
              <p>{f.detail}</p>
            </div>
            <Link to={f.link}>{f.linkText}</Link>
          </li>
        ))}
      </ul>
    </section>

    {/* ===== Key numbers ===== */}
    <section id="overview">
      <div className="section-head">
        <h2>Key numbers</h2>
      </div>
      <dl className="stats" id="stats">
        <div className="stat"><dt>Alerts</dt><dd data-stat="alerts">{summaryData?.total_alerts ?? '-'}</dd></div>
            <div className="stat">
              <dt>Severity 1</dt>
              <dd data-stat="sev1" style={{ color: 'var(--sev1)' }}>{summaryData?.severity.find(s => s.severity === 1)?.total ?? 0}</dd>
            </div>
            <div className="stat"><dt>Packets per second</dt><dd data-stat="pps">{ statsData?.pps ?? '-'}</dd></div>
        <div className="stat"><dt>Dropped</dt><dd data-stat="drop">{drop}<small> of packets</small></dd></div>
      </dl>
    </section>

    {/* ===== Trend and signatures ===== */}
    <section id="trends">
      <div className="grid-2">
        <div className="panel" id="alert-trend">
          <h3>Alerts per hour</h3>
              <div className="bars" role="img" aria-label="Alerts per hour over 24 hours, peaking around 14:00">
                {hours.map((h) => (
                  <i
                    key={h.key}
                    className={h.total === maxHour ? 'hot' : ''}
                    title={`${h.total} alerts`}
                    style={{'--h': `${h.total/maxHour * 100}%`} as CSSProperties}
                  ></i>
                ))}
            {/*<i style={{ '--h': '9%' } as CSSProperties}></i><i style={{ '--h': '14%' } as CSSProperties}></i><i style={{ '--h': '18%' } as CSSProperties}></i><i style={{ '--h': '30%' } as CSSProperties}></i>
            <i style={{ '--h': '34%' } as CSSProperties}></i><i style={{ '--h': '28%' } as CSSProperties}></i><i style={{ '--h': '40%' } as CSSProperties}></i><i style={{ '--h': '36%' } as CSSProperties}></i>
            <i style={{ '--h': '52%' } as CSSProperties}></i><i style={{ '--h': '60%' } as CSSProperties}></i><i className="hot" style={{ '--h': '96%' } as CSSProperties}></i><i style={{ '--h': '58%' } as CSSProperties}></i>
            <i style={{ '--h': '44%' } as CSSProperties}></i><i style={{ '--h': '38%' } as CSSProperties}></i><i style={{ '--h': '31%' } as CSSProperties}></i><i style={{ '--h': '26%' } as CSSProperties}></i>
            <i style={{ '--h': '22%' } as CSSProperties}></i><i style={{ '--h': '20%' } as CSSProperties}></i><i className="hot" style={{ '--h': '48%' } as CSSProperties}></i><i style={{ '--h': '24%' } as CSSProperties}></i>*/}
          </div>
          <div className="bars-axis"><span>-24h</span><span>-12h</span><span>now</span></div>
        </div>
        <div className="panel" id="top-signatures">
          <h3>Top signatures</h3>
              <ol className="rank">
                {signatures.map((ts) => (
                  <li key={ts.signature}><span>{ts.signature}</span><span>{ts.total}</span><span className="meter"><b style={{ '--w': `${ ts.total/maxSignatures * 100}%` } as CSSProperties}></b></span></li>
                ))}
          </ol>
        </div>
      </div>
    </section>

    {/* ===== Who and what ===== */}
    <section id="breakdown">
      <div className="grid-3">
        <div className="panel" id="top-hosts">
          <h3>Busiest hosts</h3>
              <ol className="rank">
                {hosts.map((h) => (
                  <li key={h.src_ip}><span>{`${h.src_ip} ${HOST_NAMES[h.src_ip] ?? '-'}`}</span><span>{h.total}</span><span className="meter"><b style={{ '--w': `${h.total/maxHosts * 100}%` } as CSSProperties}></b></span></li>
                ))}
          </ol>
        </div>
        <div className="panel" id="protocol-mix">
          <h3>Traffic by protocol</h3>
              <ol className="rank">
                {protocols.map((m) => (
                  <li key={m.proto}><span>{m.proto}</span><span>{`${(m.total/totalProtocols * 100).toFixed(1)}%`}</span><span className="meter"><b style={{ '--w':`${m.total/totalProtocols * 100}%` } as CSSProperties}></b></span></li>
                ))}
            {/*<li><span>tcp</span><span>66%</span><span className="meter"><b style={{ '--w': '66%' } as CSSProperties}></b></span></li>*/}
            {/*<li><span>udp</span><span>24%</span><span className="meter"><b style={{ '--w': '24%' } as CSSProperties}></b></span></li>*/}
          </ol>
        </div>
        <div className="panel" id="severity-mix">
          <h3>Alerts by severity</h3>
              <ol className="rank">
                {summaryData?.severity.map((s) => (
                  <li key={s.severity}>
                    <span className={`sev-${s.severity}`}>severity {s.severity}</span><span>{s.total}</span><span className="meter"><b style={{ '--w': `${s.total / maxSeverity * 100}%` } as CSSProperties}></b></span>
                  </li>
                ))}
          </ol>
        </div>
      </div>
      <Link className="cta" to="/monitor">Open Monitor to triage alerts</Link>
    </section>
  </main>

  <footer>
    <div className="container">Dotta: Network Intrusion Detection System.</div>
  </footer>
    </>
  )
}
