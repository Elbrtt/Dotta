
export default function AlertDetail() {
  return (
    <>
<aside className="pane detail" id="alert-detail" aria-label="Selected alert">
        <div className="pane-head"><h2>Selected alert</h2><span>flow 1710040177</span></div>
        <div className="tabs" role="tablist">
          <a href="#alert-detail" role="tab" aria-current="true">Event</a>
          <a href="#alert-detail" role="tab">Rule</a>
          <a href="#alert-detail" role="tab">Flow</a>
          <a href="#alert-detail" role="tab">Related</a>
        </div>
        <div className="detail-body">
          <h3>ET POLICY Unusual user-agent</h3>
          <p className="sub">sid 2013504, severity 2, action allowed</p>
          <dl className="kv">
            <dt>time</dt><dd>2026-12-15 14:51:42</dd>
            <dt>source</dt><dd>172.30.0.10:44872</dd>
            <dt>destination</dt><dd>93.184.216.34:80</dd>
            <dt>app proto</dt><dd>http</dd>
            <dt>category</dt><dd>Potentially Bad Traffic</dd>
          </dl>
<pre>
<span className="j-k">"event_type"</span>: <span className="j-s">"alert"</span>,{'\n'}
<span className="j-k">"proto"</span>: <span className="j-s">"TCP"</span>,{'\n'}
<span className="j-k">"http"</span>: {'{'}{'\n'}
{'  '}<span className="j-k">"hostname"</span>: <span className="j-s">"example.com"</span>,{'\n'}
{'  '}<span className="j-k">"http_user_agent"</span>: <span className="j-s">"curl-sim/0.1"</span>,{'\n'}
{'  '}<span className="j-k">"status"</span>: <span className="j-n">200</span>{'\n'}
{'}'}
</pre>
<pre>
alert http $HOME_NET any -&gt; $EXTERNAL_NET any (msg:"ET POLICY Unusual user-agent"; sid:2013504;)
</pre>
        </div>
      </aside>
    </>
  )
}
