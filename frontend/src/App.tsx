import { BrowserRouter, Route, Routes } from 'react-router'
import Topbar from './components/Topbar'
import Monitor from './pages/Monitor'
import Overview from './pages/Overview'

export default function App() {
  return (
    <BrowserRouter>
      <Topbar />
      <Routes>
        <Route path="/" element={<Overview />} />
        <Route path="/monitor" element={<Monitor />} />
      </Routes>
    </BrowserRouter>
  )
}
