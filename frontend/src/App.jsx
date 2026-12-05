import { Routes, Route } from 'react-router-dom'
import LandingPage from './pages/landingPage'
import CollectionsPage from './pages/CollectionsPage'
import AboutUsPage from './pages/aboutUs'
import ContactUsPage from './pages/contact'
import CartPage from './pages/cart' 
import MainLayout from './layout/mainLayout'
import FAQsPage from './pages/FAQsPage'
import AllPaintingsPage from './pages/AllPaintingsPage'
import ShippingPage from './pages/ShippingPage'
import ReturnsPage from './pages/ReturnsPage'
import NewArrivalsPage from './pages/NewArrivalsPage'
import OriginalPaintingsPage from './pages/OriginalPaintingsPage'
import PrintsPage from './pages/PrintsPage'
function App() {

  return (

    
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/collections" element={<CollectionsPage />} />
            <Route path="/aboutUs" element={<AboutUsPage />} />
            <Route path="/contact" element={<ContactUsPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/faqs" element={<FAQsPage />} />
            <Route path="/returns" element={<ReturnsPage />} />
            <Route path="/shipping" element={<ShippingPage />} />
             <Route path="/all-paintings" element={<AllPaintingsPage />} />
            <Route path="/new-arrivals" element={<NewArrivalsPage />} />
<Route path="/original-paintings" element={<OriginalPaintingsPage />} />
<Route path="/prints" element={<PrintsPage />} />
          </Route>
        </Routes>

  )
}

export default App


