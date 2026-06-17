import { Routes, Route } from 'react-router-dom'
import Navbar         from './components/Navbar'
import Home           from './pages/Home'
import Browse         from './pages/Browse'
import ItemDetail     from './pages/ItemDetail'
import Cart           from './pages/Cart'
import Checkout       from './pages/Checkout'
import OrderSuccess   from './pages/OrderSuccess'
import Account        from './pages/Account'
import Login          from './pages/Login'
import About          from './pages/About'
import FAQ            from './pages/FAQ'
import Contact        from './pages/Contact'
import DamagePolicy   from './pages/DamagePolicy'
import RequestProduct from './pages/RequestProduct'
import Membership     from './pages/Membership'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <Routes>
        <Route path="/"              element={<Home />} />
        <Route path="/browse"        element={<Browse />} />
        <Route path="/item/:id"      element={<ItemDetail />} />
        <Route path="/cart"          element={<Cart />} />
        <Route path="/checkout"      element={<Checkout />} />
        <Route path="/order-success" element={<OrderSuccess />} />
        <Route path="/account"       element={<Account />} />
        <Route path="/login"         element={<Login />} />
        <Route path="/about"         element={<About />} />
        <Route path="/faq"           element={<FAQ />} />
        <Route path="/contact"       element={<Contact />} />
        <Route path="/damage-policy" element={<DamagePolicy />} />
        <Route path="/request"       element={<RequestProduct />} />
        <Route path="/membership"    element={<Membership />} />
      </Routes>
    </div>
  )
}
