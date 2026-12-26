export interface Alert {
  id: number,
  ts: string
  flow_id: number | null,
  src_ip: string,
  src_port: number | null,
  dest_ip: string,
  dest_port: number | null,
  proto: string,
  app_proto: string | null,
  sid: number,
  signature: string,
  category: string,
  severity: number,
  action: string
}

export interface AlertFull extends Alert{
  raw: Record<string,unknown> //json object has multiple value types
}

export interface Flow{
  id: number
  ts: string
  flow_id: number
  src_ip: string
  src_port: number | null
  dest_ip: string
  dest_port: number | null
  proto: string
  app_proto: string | null
  bytes_out: number
  bytes_in: number
  state: string
}
export interface Dns{
  id: number
  ts: string
  flow_id: number
  src_ip: string
  rrname: string
  rrtype: string
  rcode: string
  answers: unknown[]
}

export interface Http {
  id: number
  ts: string
  flow_id: number
  src_ip: string
  hostname: string
  url: string
  method: string
  status: number
  user_agent: string
}
