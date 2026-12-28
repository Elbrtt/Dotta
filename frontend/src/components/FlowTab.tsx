import type { Alert, Flow } from "../models"
import { useApi } from "../useApi"
import { formatBytes } from "../utils"

export default function FlowTab({ flowId }: { flowId: Alert["flow_id"] }) {

  const flowData = useApi<Flow[]>(`/api/flows?flow_id=${flowId}`) ?? []
  if (flowData.length === 0) return <p className="muted">Flow not loaded</p>

  return <>
    {flowData.map((f) => (
      <dl className="kv" key={f.id}>
        <dt>state</dt><dd>{f.state}</dd>
        <dt>app proto</dt><dd>{f.app_proto ?? 'none'}</dd>
        <dt>bytes out</dt><dd>{formatBytes(f.bytes_out)}</dd>
        <dt>bytes in</dt><dd>{formatBytes(f.bytes_in)}</dd>
      </dl>
    )) }
  </>
}
