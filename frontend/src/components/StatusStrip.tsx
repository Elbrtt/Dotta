import type { Stats, Summary } from "../models"
import { useApi } from "../useApi"
import { isSensorRunning } from "../utils";

export default function StatusStrip() {

  const statsData = useApi<Stats>('/api/stats/latest');
  const summaryData = useApi<Summary>('/api/summary');
  const drop = statsData && statsData.packets > 0 ? `${((statsData.drops / statsData.packets) * 100).toFixed(2)}%` : '-';
  const isRunning = isSensorRunning(statsData);

  return (
    <>
<div className="strip" id="sensor-summary" role="status">
    <div className="container">
      <span><span className="label">alerts</span> <b data-stat="alerts">{summaryData?.total_alerts ?? '-'}</b></span>
        <span><span className="label">sev 1</span> <b data-stat="sev1" style={{ color: 'var(--sev1)' }}>{
            summaryData?.severity.find(s => s.severity === 1)?.total ?? 0
        }</b></span>
      <span><span className="label">pps</span> <b data-stat="pps">{ statsData?.pps ?? '-'}</b></span>
          <span><span className="label">drop</span> <b data-stat="drop">{drop}</b></span>
          <span><span className="label">rules</span> <b>{ statsData?.rules_loaded ?? '-'}</b></span>
          <span><span className="label">engine</span> <b className="ok">suricata 7.0 {isRunning ? 'running' : 'not connected'}</b></span>
      <pre aria-hidden="true">{` .-----.
 | (o) |  watching 172.30.0.0/24
  '---'`}</pre>
    </div>
  </div>
    </>
  )
}
