import { Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import AnimalPage from './pages/AnimalPage'
import CatalogPage from './pages/CatalogPage'
import MyApplicationsPage from './pages/MyApplicationsPage'
import NotFoundPage from './pages/NotFoundPage'
import StaffPage from './pages/StaffPage'

function App() {
  return (
    <>
      <Header />
      <main className="page">
        <Routes>
          <Route path="/" element={<CatalogPage />} />
          <Route path="/animals/:id" element={<AnimalPage />} />
          <Route path="/my" element={<MyApplicationsPage />} />
          <Route path="/admin" element={<StaffPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </>
  )
}

export default App
