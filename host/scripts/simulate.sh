#!/bin/bash

SUSPICIOUS_UA="${SUSPICIOUS_UA:-nids-lab-tool/1.0}"
TOP_DOMAIN="${TOP_DOMAIN:-lab-test.top}"

MAX_HOURS="${MAX_HOURS:-2}"
PID_FILE=/tmp/simulate.pid
SITES=(example.com example.org example.net)

if [ -f "$PID_FILE" ] && kill -0 "$(cat "$PID_FILE")" 2>/dev/null; then
  echo "simulate.sh running" >&2
  exit 1
fi
echo $$ > "$PID_FILE"
trap 'rm -f "$PID_FILE"' EXIT
trap 'exit 0' INT TERM

between() { echo $(( $1 + RANDOM % ($2 - $1 + 1) )); }
pick_url() {
  local schemes=(http https)
  echo "${schemes[RANDOM % 2]}://${SITES[RANDOM % ${#SITES[@]}]}/"
}
log() { echo "$(date -u +%T) $*"; }

next_http=0
next_ua=$(between 15 30)
next_ping=$(between 5 15)
next_dns=$(between 20 40)
end=$(( MAX_HOURS * 3600 ))

while (( SECONDS < end )); do
  if (( SECONDS >= next_http )); then
    url=$(pick_url); log "GET $url"
    curl -s -m 10 -o /dev/null "$url" || log "failed: $url"
    next_http=$(( SECONDS + $(between 10 25) ))
  fi
  if [ -n "$SUSPICIOUS_UA" ] && (( SECONDS >= next_ua )); then
    log "GET user-agent test"
    curl -s -m 10 -o /dev/null -A "$SUSPICIOUS_UA" "http://example.com/" || log "failed: user-agent"
    next_ua=$(( SECONDS + $(between 60 120) ))
  fi
  if (( SECONDS >= next_ping )); then
    log "ping 1.1.1.1"
    ping -c 2 -W 3 1.1.1.1 > /dev/null || log "fail: ping"
    next_ping=$(( SECONDS + $(between 30 60) ))
  fi
  if [ -n "$TOP_DOMAIN" ] && (( SECONDS >= next_dns )); then
    log "DNS $TOP_DOMAIN"
    if command -v dig > /dev/null; then
      dig +time=3 +tries=1 @1.1.1.1 "$TOP_DOMAIN" > /dev/null
    else
      getent hosts "$TOP_DOMAIN" > /dev/null
    fi
    next_dns=$(( SECONDS + $(between 60 120) ))
  fi
  sleep 2
done
log "done after $MAX_HOURS hours"
