
export default function SystemDock() {
  return (
    <>
{/* ===== Dock 2: hosts, sensor, rulesets ===== */}
    <div className="dock">
      <section className="pane" id="hosts" aria-label="Hosts">
        <div className="pane-head"><h2>Hosts</h2><span>172.30.0.0/24</span></div>
        <table id="hosts-table">
          <thead><tr><th scope="col">Address</th><th scope="col">Name</th><th scope="col" className="num">Alerts</th><th scope="col">Last seen</th></tr></thead>
          <tbody>
            <tr><td>172.30.0.1</td><td>gateway</td><td className="num">0</td><td>now</td></tr>
            <tr><td>172.30.0.10</td><td>ubuntu-sim</td><td className="num">121</td><td>now</td></tr>
            <tr><td>172.30.0.12</td><td>ubuntu-sim-2</td><td className="num">7</td><td>9 min ago</td></tr>
          </tbody>
        </table>
      </section>

      <section className="pane" id="sensor" aria-label="Sensor">
        <div className="pane-head"><h2>Sensor</h2><span>health</span></div>
        <dl className="kv">
          <dt>status</dt><dd className="ok">running</dd>
          <dt>uptime</dt><dd>6 days 3 hours</dd>
          <dt>capture</dt><dd>af-packet on eth0</dd>
          <dt>eve.json</dt><dd>writing, 18 MB today</dd>
        </dl>
      </section>

      <section className="pane" id="rulesets" aria-label="Rulesets">
        <div className="pane-head"><h2>Rulesets</h2><span>hits 24h</span></div>
        <table id="rules-table">
          <thead><tr><th scope="col">Ruleset</th><th scope="col">State</th><th scope="col" className="num">Hits</th></tr></thead>
          <tbody>
            <tr><td>emerging-scan</td><td className="ok">enabled</td><td className="num">63</td></tr>
            <tr><td>emerging-policy</td><td className="ok">enabled</td><td className="num">38</td></tr>
            <tr><td>emerging-dns</td><td className="ok">enabled</td><td className="num">27</td></tr>
            <tr><td>emerging-games</td><td className="muted">disabled</td><td className="num">0</td></tr>
          </tbody>
        </table>
      </section>
    </div>
    </>
  )
}
