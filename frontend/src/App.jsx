import { Routes, Route } from 'react-router-dom'
import LandingPage from './pages/landingPage'
import CollectionsPage from './pages/CollectionsPage'
import AboutUsPage from './pages/aboutUs'
import ContactUsPage from './pages/contact'
import CartPage from './pages/cart' 
import MainLayout from './layout/mainLayout'
function App() {

  return (

    
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/collections" element={<CollectionsPage />} />
            <Route path="/aboutUs" element={<AboutUsPage />} />
            <Route path="/contact" element={<ContactUsPage />} />
            <Route path="/cart" element={<CartPage />} />
          </Route>
        </Routes>

  )
}

export default App


