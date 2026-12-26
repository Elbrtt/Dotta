export const endpoint = (ip: string, port: number | null): string =>
  port ? `${ip}:${port}` : ip;

export const formatBytes = (num: number) =>
  num >= 1000 ? `${(num/1000).toFixed(1)}K`: `${num}`
