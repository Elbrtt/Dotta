import { useApi } from "../useApi"

export default function RuleTab({ sid }: { sid: number }) {

  const rule = useApi<{ sid: number;  rule: string}>(`/api/rules/${sid}`)

  if (rule?.sid !== sid) return <p className="muted"> rule not found</p>

  return <pre>sid :{rule.rule}</pre>
}
