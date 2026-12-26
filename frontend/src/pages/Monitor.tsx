import { useEffect, useState } from 'react'
import { useLocation } from 'react-router'
import Facets from '../components/Facets'
import AlertsTable from '../components/AlertsTable'
import AlertDetail from '../components/AlertDetail'
import StatusStrip from '../components/StatusStrip'
import LogDock from '../components/LogDock'
import SystemDock from '../components/SystemDock'

export default function Monitor() {
  const { hash } = useLocation()
  const [selectedId, setSelectedId] = useState<number | null>(null)

  useEffect(() => {
    document.body.className = 'page-monitor'
    document.title = 'nids-basic / monitor'
    if (hash) document.querySelector(hash)?.scrollIntoView()
  }, [hash])

  return (
    <>
      <StatusStrip />
      <main id="top" className="container">
        <div className="workspace" id="alerts">
          <Facets />
          <AlertsTable selectedId={selectedId} onSelect={setSelectedId}/>
          <AlertDetail alertId={selectedId}/>
        </div>
        <LogDock />
        <SystemDock />
      </main>
    </>
  )
}
