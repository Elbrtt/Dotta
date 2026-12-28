import type { Alert } from "../models"
import { useApi } from "../useApi"

export default function RelatedTab({ flowId, currentId }: { flowId: Alert["flow_id"], currentId: Alert["id"] }) {

  const alertData = useApi<Alert[]>(`/api/alerts?flow_id=${flowId}`) ?? []
  const relatedAlerts = alertData.filter(a => a.id !== currentId)

  if(relatedAlerts.length === 0) return <p className="muted">No related alerts in this flow</p>

  return <>
    <table>
      <thead>
        <tr><th>Time</th><th>Sev</th><th>Signature</th></tr>
      </thead>
      <tbody>
        {relatedAlerts.map(ra => (
          <tr key={ra.id}>
            <td>{new Date(ra.ts).toLocaleTimeString('en-GB')}</td>
            <td><span className={`sev sev-${ra.severity}`}>{ra.severity}</span></td>
            <td className="trunc" title={ra.signature}>{ra.signature}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </>
}
