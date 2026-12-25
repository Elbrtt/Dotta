
export default function Facets() {
  return (
    <>
<aside className="pane" id="facets" aria-label="Facets">
        <div className="pane-head"><h2>Facets</h2><span>last hour</span></div>
        <div className="facet">
          <h3>Severity</h3>
          <ul>
            <li><a href="#alerts"><span><span className="swatch sev-1"></span>1</span><span className="count">7</span></a></li>
            <li><a href="#alerts" aria-current="true"><span><span className="swatch sev-2"></span>2</span><span className="count">53</span></a></li>
            <li><a href="#alerts"><span><span className="swatch sev-3"></span>3</span><span className="count">68</span></a></li>
          </ul>
        </div>
        <div className="facet">
          <h3>Protocol</h3>
          <ul>
            <li><a href="#alerts"><span>tcp</span><span className="count">84</span></a></li>
            <li><a href="#alerts"><span>udp</span><span className="count">31</span></a></li>
            <li><a href="#alerts"><span>icmp</span><span className="count">13</span></a></li>
          </ul>
        </div>
        <div className="facet">
          <h3>Source host</h3>
          <ul>
            <li><a href="#alerts"><span>172.30.0.10</span><span className="count">121</span></a></li>
            <li><a href="#alerts"><span>172.30.0.12</span><span className="count">7</span></a></li>
          </ul>
        </div>
        <div className="facet">
          <h3>Category</h3>
          <ul>
            <li><a href="#alerts"><span>Scan</span><span className="count">63</span></a></li>
            <li><a href="#alerts"><span>Policy</span><span className="count">38</span></a></li>
            <li><a href="#alerts"><span>DNS</span><span className="count">27</span></a></li>
          </ul>
        </div>
      </aside>
    </>
  )
}
