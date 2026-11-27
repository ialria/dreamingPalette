import { Routes, Route } from 'react-router-dom'
import LandingPage from './pages/landingPage'
import CategoriesPage from './pages/categories'
import AboutUsPage from './pages/aboutUs'
import ContactUsPage from './pages/contact'
import CartPage from './pages/cart' 
import MainLayout from './layout/mainLayout'
function App() {

  return (

    
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/categories" element={<CategoriesPage />} />
            <Route path="/aboutUs" element={<AboutUsPage />} />
            <Route path="/contact" element={<ContactUsPage />} />
            <Route path="/cart" element={<CartPage />} />
          </Route>
        </Routes>

  )
}

export default App


