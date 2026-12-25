import { useEffect } from 'react'
import type { CSSProperties } from 'react'
import { Link } from 'react-router'

export default function Overview() {
  useEffect(() => {
    document.body.className = 'page-overview'
    document.title = 'nids-basic / overview'
  }, [])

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
        <h1>One host is behind most of today's alerts</h1>
        <p>The gateway sensor watched 172.30.0.0/24 for the last 24 hours. Everything else on the network looks normal.</p>
        <dl className="kv" id="sensor-summary">
          <div><dt>engine</dt><dd className="ok">suricata 7.0</dd></div>
          <div><dt>interface</dt><dd>eth0</dd></div>
          <div><dt>rules</dt><dd>42,118</dd></div>
          <div><dt>uptime</dt><dd>6d 3h</dd></div>
        </dl>
      </div>
    </div>

    {/* ===== Findings: the conclusions ===== */}
    <section id="findings">
      <div className="section-head">
        <h2>What the sensor found</h2>
        <span className="muted">last 24 hours</span>
      </div>
      <ul className="findings" id="findings-list">
        <li>
          <span className="sev sev-1">1</span>
          <div>
            <strong>7 port scans reached 203.0.113.24</strong>
            <p>All came from 172.30.0.10 (ubuntu-sim) using Nmap SYN scan, the latest at 14:52.</p>
          </div>
          <Link to="/monitor#alerts">Open in Monitor</Link>
        </li>
        <li>
          <span className="sev sev-2">2</span>
          <div>
            <strong>121 of 128 alerts come from one host</strong>
            <p>172.30.0.10 produced 95% of all alerts. 172.30.0.12 produced the other 7.</p>
          </div>
          <Link to="/monitor#hosts">See hosts</Link>
        </li>
        <li>
          <span className="sev sev-2">2</span>
          <div>
            <strong>DNS lookups to a .top domain failed</strong>
            <p>Two queries to example-cdn.top returned NXDOMAIN, which is worth a closer look.</p>
          </div>
          <Link to="/monitor#dns">See DNS log</Link>
        </li>
        <li>
          <span className="sev sev-3">3</span>
          <div>
            <strong>The sensor is healthy</strong>
            <p>Packet drops are 0.02% and eve.json is writing normally.</p>
          </div>
          <Link to="/monitor#sensor">See sensor</Link>
        </li>
      </ul>
    </section>

    {/* ===== Key numbers ===== */}
    <section id="overview">
      <div className="section-head">
        <h2>Key numbers</h2>
      </div>
      <dl className="stats" id="stats">
        <div className="stat"><dt>Alerts</dt><dd data-stat="alerts">128</dd></div>
        <div className="stat"><dt>Severity 1</dt><dd data-stat="sev1" style={{ color: 'var(--sev1)' }}>7</dd></div>
        <div className="stat"><dt>Packets per second</dt><dd data-stat="pps">1,840</dd></div>
        <div className="stat"><dt>Dropped</dt><dd data-stat="drop">0.02% <small>of packets</small></dd></div>
      </dl>
    </section>

    {/* ===== Trend and signatures ===== */}
    <section id="trends">
      <div className="grid-2">
        <div className="panel" id="alert-trend">
          <h3>Alerts per hour</h3>
          <div className="bars" role="img" aria-label="Alerts per hour over 24 hours, peaking around 14:00">
            <i style={{ '--h': '12%' } as CSSProperties}></i><i style={{ '--h': '8%' } as CSSProperties}></i><i style={{ '--h': '10%' } as CSSProperties}></i><i style={{ '--h': '6%' } as CSSProperties}></i>
            <i style={{ '--h': '9%' } as CSSProperties}></i><i style={{ '--h': '14%' } as CSSProperties}></i><i style={{ '--h': '18%' } as CSSProperties}></i><i style={{ '--h': '30%' } as CSSProperties}></i>
            <i style={{ '--h': '34%' } as CSSProperties}></i><i style={{ '--h': '28%' } as CSSProperties}></i><i style={{ '--h': '40%' } as CSSProperties}></i><i style={{ '--h': '36%' } as CSSProperties}></i>
            <i style={{ '--h': '52%' } as CSSProperties}></i><i style={{ '--h': '60%' } as CSSProperties}></i><i className="hot" style={{ '--h': '96%' } as CSSProperties}></i><i style={{ '--h': '58%' } as CSSProperties}></i>
            <i style={{ '--h': '44%' } as CSSProperties}></i><i style={{ '--h': '38%' } as CSSProperties}></i><i style={{ '--h': '31%' } as CSSProperties}></i><i style={{ '--h': '26%' } as CSSProperties}></i>
            <i style={{ '--h': '22%' } as CSSProperties}></i><i style={{ '--h': '20%' } as CSSProperties}></i><i className="hot" style={{ '--h': '48%' } as CSSProperties}></i><i style={{ '--h': '24%' } as CSSProperties}></i>
          </div>
          <div className="bars-axis"><span>-24h</span><span>-12h</span><span>now</span></div>
        </div>
        <div className="panel" id="top-signatures">
          <h3>Top signatures</h3>
          <ol className="rank">
            <li><span>ET SCAN Nmap SYN scan</span><span>46</span><span className="meter"><b style={{ '--w': '100%' } as CSSProperties}></b></span></li>
            <li><span>ET DNS Query to .top domain</span><span>31</span><span className="meter"><b style={{ '--w': '67%' } as CSSProperties}></b></span></li>
            <li><span>ET POLICY Unusual user-agent</span><span>22</span><span className="meter"><b style={{ '--w': '48%' } as CSSProperties}></b></span></li>
            <li><span>GPL ICMP Echo sweep</span><span>17</span><span className="meter"><b style={{ '--w': '37%' } as CSSProperties}></b></span></li>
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
            <li><span>172.30.0.10 ubuntu-sim</span><span>121</span><span className="meter"><b style={{ '--w': '100%' } as CSSProperties}></b></span></li>
            <li><span>172.30.0.12 ubuntu-sim-2</span><span>7</span><span className="meter"><b style={{ '--w': '6%' } as CSSProperties}></b></span></li>
            <li><span>172.30.0.1 gateway</span><span>0</span><span className="meter"><b style={{ '--w': '0%' } as CSSProperties}></b></span></li>
          </ol>
        </div>
        <div className="panel" id="protocol-mix">
          <h3>Traffic by protocol</h3>
          <ol className="rank">
            <li><span>tcp</span><span>66%</span><span className="meter"><b style={{ '--w': '66%' } as CSSProperties}></b></span></li>
            <li><span>udp</span><span>24%</span><span className="meter"><b style={{ '--w': '24%' } as CSSProperties}></b></span></li>
            <li><span>icmp</span><span>10%</span><span className="meter"><b style={{ '--w': '10%' } as CSSProperties}></b></span></li>
          </ol>
        </div>
        <div className="panel" id="severity-mix">
          <h3>Alerts by severity</h3>
          <ol className="rank">
            <li><span className="sev-1">severity 1</span><span>7</span><span className="meter"><b style={{ '--w': '10%' } as CSSProperties}></b></span></li>
            <li><span className="sev-2">severity 2</span><span>53</span><span className="meter"><b style={{ '--w': '78%' } as CSSProperties}></b></span></li>
            <li><span className="sev-3">severity 3</span><span>68</span><span className="meter"><b style={{ '--w': '100%' } as CSSProperties}></b></span></li>
          </ol>
        </div>
      </div>
      <Link className="cta" to="/monitor">Open Monitor to triage alerts</Link>
    </section>
  </main>

  <footer>
    <div className="container">nids-basic prototype, static layout only. Placeholder data uses documentation address ranges.</div>
  </footer>
    </>
  )
}
