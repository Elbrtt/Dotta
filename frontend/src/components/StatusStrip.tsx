
export default function StatusStrip() {
  return (
    <>
<div className="strip" id="sensor-summary" role="status">
    <div className="container">
      <span><span className="label">alerts 24h</span> <b data-stat="alerts">128</b></span>
      <span><span className="label">sev 1</span> <b data-stat="sev1" style={{ color: 'var(--sev1)' }}>7</b></span>
      <span><span className="label">pps</span> <b data-stat="pps">1,840</b></span>
      <span><span className="label">drop</span> <b data-stat="drop">0.02%</b></span>
      <span><span className="label">rules</span> <b>42,118</b></span>
      <span><span className="label">engine</span> <b className="ok">suricata 7.0 running</b></span>
      <pre aria-hidden="true">{` .-----.
 | (o) |  watching 172.30.0.0/24
  '---'`}</pre>
    </div>
  </div>
    </>
  )
}
