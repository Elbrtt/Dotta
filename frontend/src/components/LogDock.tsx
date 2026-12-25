
export default function LogDock() {
  return (
    <>
<div className="dock">
      <section className="pane" id="flows" aria-label="Flows">
        <div className="pane-head"><h2>Flows</h2><span>active and recent</span></div>
        <table id="flows-table">
          <thead><tr><th scope="col">Source</th><th scope="col">Destination</th><th scope="col">App</th><th scope="col" className="num">Out</th><th scope="col" className="num">In</th><th scope="col">State</th></tr></thead>
          <tbody>
            <tr><td>172.30.0.10</td><td>93.184.216.34:80</td><td>http</td><td className="num">1.2K</td><td className="num">48.6K</td><td className="ok">est</td></tr>
            <tr><td>172.30.0.10</td><td>172.30.0.1:53</td><td>dns</td><td className="num">86</td><td className="num">214</td><td>closed</td></tr>
            <tr><td>172.30.0.12</td><td>198.51.100.77:443</td><td>tls</td><td className="num">3.9K</td><td className="num">2.1K</td><td>closed</td></tr>
            <tr><td>172.30.0.10</td><td>203.0.113.24:22</td><td>ssh</td><td className="num">320</td><td className="num">0</td><td>new</td></tr>
          </tbody>
        </table>
      </section>

      <section className="pane" id="dns" aria-label="DNS log">
        <div className="pane-head"><h2>DNS</h2><span>queries</span></div>
        <table id="dns-table">
          <thead><tr><th scope="col">Time</th><th scope="col">Host</th><th scope="col">Query</th><th scope="col">Result</th></tr></thead>
          <tbody>
            <tr><td>14:49:15</td><td>.10</td><td className="trunc" title="update.example-cdn.top">update.example-cdn.top</td><td>NXDOMAIN</td></tr>
            <tr><td>14:48:02</td><td>.10</td><td className="trunc" title="sync.example-cdn.top">sync.example-cdn.top</td><td>NXDOMAIN</td></tr>
            <tr><td>14:44:10</td><td>.10</td><td className="trunc" title="example.com">example.com</td><td className="trunc" title="93.184.216.34">93.184.216.34</td></tr>
            <tr><td>14:40:55</td><td>.12</td><td className="trunc" title="example.org">example.org</td><td>NOERROR</td></tr>
          </tbody>
        </table>
      </section>

      <section className="pane" id="http" aria-label="HTTP log">
        <div className="pane-head"><h2>HTTP</h2><span>requests</span></div>
        <table id="http-table">
          <thead><tr><th scope="col">Time</th><th scope="col">Method</th><th scope="col">Host</th><th scope="col">Path</th><th scope="col" className="num">Status</th></tr></thead>
          <tbody>
            <tr><td>14:51:42</td><td>GET</td><td className="trunc" title="example.com">example.com</td><td className="trunc" title="/">/</td><td className="num">200</td></tr>
            <tr><td>14:50:31</td><td>GET</td><td className="trunc" title="example.com">example.com</td><td className="trunc" title="/index.html">/index.html</td><td className="num">200</td></tr>
            <tr><td>14:38:20</td><td>HEAD</td><td className="trunc" title="203.0.113.24">203.0.113.24</td><td className="trunc" title="/">/</td><td className="num">404</td></tr>
          </tbody>
        </table>
      </section>
    </div>
    </>
  )
}
