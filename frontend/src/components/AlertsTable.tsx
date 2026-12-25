
export default function AlertsTable() {
  return (
    <>
<section className="pane" aria-label="Alerts">
        <div className="pane-head"><h2>Alerts</h2><span>128 events, newest first</span></div>
        <form className="filterbar" id="alert-filters" onSubmit={(e) => e.preventDefault()}>
          <select aria-label="Time range"><option>Last hour</option><option>Last 24 hours</option><option>Last 7 days</option></select>
          <input type="text" placeholder="ip" aria-label="IP address" size="14" />
          <input type="text" placeholder="sid" aria-label="Signature id" size="9" />
        </form>
        <table id="alerts-table">
          <thead>
            <tr>
              <th scope="col">Time</th><th scope="col">Sev</th><th scope="col">Signature</th>
              <th scope="col" className="hide-sm">Source</th><th scope="col">Destination</th><th scope="col" className="hide-sm">Proto</th>
            </tr>
          </thead>
          <tbody>
            <tr data-flow-id="1710040191"><td>14:52:08</td><td><span className="sev sev-1">1</span></td><td className="trunc" title="ET SCAN Nmap SYN scan">ET SCAN Nmap SYN scan</td><td className="hide-sm">172.30.0.10:51344</td><td>203.0.113.24:22</td><td className="hide-sm">tcp</td></tr>
            <tr data-flow-id="1710040177" aria-selected="true"><td>14:51:42</td><td><span className="sev sev-2">2</span></td><td className="trunc" title="ET POLICY Unusual user-agent">ET POLICY Unusual user-agent</td><td className="hide-sm">172.30.0.10:44872</td><td>93.184.216.34:80</td><td className="hide-sm">tcp</td></tr>
            <tr data-flow-id="1710040140"><td>14:50:31</td><td><span className="sev sev-2">2</span></td><td className="trunc" title="ET POLICY Unusual user-agent">ET POLICY Unusual user-agent</td><td className="hide-sm">172.30.0.10:44870</td><td>93.184.216.34:80</td><td className="hide-sm">tcp</td></tr>
            <tr data-flow-id="1710040102"><td>14:49:15</td><td><span className="sev sev-2">2</span></td><td className="trunc" title="ET DNS Query to .top domain">ET DNS Query to .top domain</td><td className="hide-sm">172.30.0.10:38120</td><td>172.30.0.1:53</td><td className="hide-sm">udp</td></tr>
            <tr data-flow-id="1710040061"><td>14:48:02</td><td><span className="sev sev-2">2</span></td><td className="trunc" title="ET DNS Query to .top domain">ET DNS Query to .top domain</td><td className="hide-sm">172.30.0.10:38118</td><td>172.30.0.1:53</td><td className="hide-sm">udp</td></tr>
            <tr data-flow-id="1710039988"><td>14:46:03</td><td><span className="sev sev-3">3</span></td><td className="trunc" title="GPL ICMP Echo sweep">GPL ICMP Echo sweep</td><td className="hide-sm">172.30.0.10</td><td>198.51.100.0/24</td><td className="hide-sm">icmp</td></tr>
            <tr data-flow-id="1710039921"><td>14:44:40</td><td><span className="sev sev-3">3</span></td><td className="trunc" title="GPL ICMP Echo sweep">GPL ICMP Echo sweep</td><td className="hide-sm">172.30.0.10</td><td>198.51.100.0/24</td><td className="hide-sm">icmp</td></tr>
            <tr data-flow-id="1710039870"><td>14:41:57</td><td><span className="sev sev-3">3</span></td><td className="trunc" title="SURICATA TLS invalid handshake">SURICATA TLS invalid handshake</td><td className="hide-sm">172.30.0.12:40218</td><td>198.51.100.77:443</td><td className="hide-sm">tcp</td></tr>
            <tr data-flow-id="1710039811"><td>14:38:20</td><td><span className="sev sev-1">1</span></td><td className="trunc" title="ET SCAN Nmap SYN scan">ET SCAN Nmap SYN scan</td><td className="hide-sm">172.30.0.10:51102</td><td>203.0.113.24:80</td><td className="hide-sm">tcp</td></tr>
            <tr data-flow-id="1710039744"><td>14:36:11</td><td><span className="sev sev-3">3</span></td><td className="trunc" title="GPL ICMP Echo sweep">GPL ICMP Echo sweep</td><td className="hide-sm">172.30.0.10</td><td>198.51.100.0/24</td><td className="hide-sm">icmp</td></tr>
          </tbody>
        </table>
      </section>
    </>
  )
}
