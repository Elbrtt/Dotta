import { useEffect } from "react"
import { useState } from "react"
import type { Alert } from "../models"
import { useApi } from "../useApi"
import {endpoint} from "../utils"

type Props = {
  selectedId: number | null,
  onSelect: (id: number) => void
}

export default function AlertsTable({selectedId,onSelect}:Props) {

  const alerts = useApi<Alert[]>("/api/alerts") ?? []

  return (
    <>
<section className="pane" aria-label="Alerts">
        <div className="pane-head"><h2>Alerts</h2><span>{alerts.length}, newest first</span></div>
        <form className="filterbar" id="alert-filters" onSubmit={(e) => e.preventDefault()}>
          <select aria-label="Time range"><option>Last hour</option><option>Last 24 hours</option><option>Last 7 days</option></select>
          <input type="text" placeholder="ip" aria-label="IP address" size="14" />
          <input type="text" placeholder="sid" aria-label="Signature id" size="9" />
        </form>
        <table id="alerts-table">
          <thead>
            <tr>
              <th scope="col">Time</th><th scope="col">Sev</th><th scope="col">Signature</th>
              <th scope="col" className="hide-sm">Source</th><th scope="col">Destination</th><th scope="col" className="hide-sm">Proto</th>
            </tr>
          </thead>
          <tbody>
            {alerts.map((a) => (
              <tr key={a.id} onClick={() => onSelect(a.id)} aria-selected={a.id == selectedId}>
                <td>{new Date(a.ts).toLocaleTimeString('en-GB')}</td>
                <td><span className={`sev sev-${a.severity}`}>{a.severity}</span></td>
                <td className="trunc" title={a.signature}>{a.signature}</td>
                <td className="hide-sm">{endpoint(a.src_ip,a.src_port)}</td>
                <td>{endpoint(a.dest_ip,a.dest_port)}</td>
                <td className="hide-sm">{a.proto.toLowerCase()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  )
}
