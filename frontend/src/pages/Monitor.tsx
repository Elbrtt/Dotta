import { useEffect, useState } from 'react'
import { useLocation } from 'react-router'
import Facets from '../components/Facets'
import AlertsTable from '../components/AlertsTable'
import AlertDetail from '../components/AlertDetail'
import StatusStrip from '../components/StatusStrip'
import LogDock from '../components/LogDock'
import SystemDock from '../components/SystemDock'
import type { AlertFilters } from '../models'

export default function Monitor() {
  const { hash } = useLocation()
  const [selectedId, setSelectedId] = useState<number | null>(null)

  const [filters, setFilters] = useState<AlertFilters>({ severity: null, src_ip: '', sid: '', proto: '' , category: ''})

  useEffect(() => {
    document.body.className = 'page-monitor'
    document.title = 'Dotta / monitor'
    if (hash) document.querySelector(hash)?.scrollIntoView()
  }, [hash])

  return (
    <>
      <StatusStrip />
      <main id="top" className="container">
        <div className="workspace" id="alerts">
          <Facets filters={filters} onFilterChange={setFilters}/>
          <AlertsTable selectedId={selectedId} onSelect={setSelectedId} filters={filters} onFilterChange={setFilters} />
          <AlertDetail alertId={selectedId}/>
        </div>
        <LogDock />
        <SystemDock />
      </main>
    </>
  )
}
