import type { Stats } from "./models";

export const endpoint = (ip: string, port: number | null): string =>
  port ? `${ip}:${port}` : ip;

export const formatBytes = (num: number) =>
  num >= 1000 ? `${(num / 1000).toFixed(1)}K` : `${num}`

export const formatUptime = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = Math.floor(seconds % 60);

  return `${hours}h ${minutes}m ${remainingSeconds}s`;
}

export const HOST_NAMES: Record<string, string> = {
  '172.30.0.2': 'suricata',
  '172.30.0.10': 'ubuntu-sim',
}

export const isSensorRunning = (statsData: Stats | null) =>
  statsData !== null && Date.now() - new Date(statsData.ts).getTime() < 60_000
