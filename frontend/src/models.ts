export interface Alert {
  id: number;
  ts: string;
  flow_id: number | null;
  src_ip: string;
  src_port: number | null;
  dest_ip: string;
  dest_port: number | null;
  proto: string;
  app_proto: string | null;
  sid: number;
  signature: string;
  category: string;
  severity: number;
  action: string;
}

export interface AlertFull extends Alert {
  raw: Record<string, unknown>; // json object has multiple value types
}

export interface Flow {
  id: number;
  ts: string;
  flow_id: number;
  src_ip: string;
  src_port: number | null;
  dest_ip: string;
  dest_port: number | null;
  proto: string;
  app_proto: string | null;
  bytes_out: number;
  bytes_in: number;
  state: string;
}

export interface Dns {
  id: number;
  ts: string;
  flow_id: number;
  src_ip: string;
  rrname: string;
  rrtype: string;
  rcode: string;
  answers: unknown[];
}

export interface Http {
  id: number;
  ts: string;
  flow_id: number;
  src_ip: string;
  hostname: string;
  url: string;
  method: string;
  status: number;
  user_agent: string;
}

export interface Stats {
  id: number;
  ts: string;
  uptime: number;
  packets: number;
  drops: number;
  rules_loaded: number;
  pps: number | null;
}

interface Severity {
  severity: number;
  total: number;
}

interface Top_signatures {
  signature: string;
  total: number;
}

interface Top_hosts {
  src_ip: string;
  total: number;
}

interface Categories {
  category: string;
  total: number;
}

interface Alerts_protocols{
  proto: string;
  total: number;
}

interface Traffic_protocols {
  proto: string;
  total: number;
}

interface Alerts_per_hour{
  hour: string;
  total: number;
}

export interface Summary {
  total_alerts: number;
  severity: Severity[];
  top_signatures: Top_signatures[];
  top_hosts: Top_hosts[];
  categories: Categories[];
  alert_protocols: Alerts_protocols[];
  traffic_protocols: Traffic_protocols[];
  alerts_per_hour: Alerts_per_hour[];
}

export interface Rule {
  sid: number;
  signature: string;
  severity: number;
  total: number;
  last_seen: string;
}

export interface Finding {
  severity: number;
  title: string;
  detail: string;
  link: string;
  linkText: string;
}

export interface AlertFilters {
  severity: number | null;
  src_ip: string;
  sid: string;
  proto: string;
  category: string;
}
