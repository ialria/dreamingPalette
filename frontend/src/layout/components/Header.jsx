import {Link} from 'react-router-dom'
import { Menu,ShoppingBag} from '../../components/icons'
import Logo from '../../components/Logo'
import { navLinks } from '../../constants/sidebarElements'
import {useCart} from '../../context/CartContext.jsx'


function Header({ isMenuOpen, setIsMenuOpen, menuButtonRef }) {
const { cartCount } = useCart();

  return <header className='fixed top-0  left-0 z-50 px-4 py-2 md:px-8 w-full bg-background/75 backdrop-blur-md header-glass'>

    <div className='flex items-center justify-between'>

    
      <div className="flex items-center gap-3">
      
        <button ref={menuButtonRef} onClick={
            ()=>{
                setIsMenuOpen(prev=>!prev)}} className="md:hidden" aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}  aria-expanded={isMenuOpen} aria-controls="mobile-navigation"><Menu /></button>

<Link to="/" className="flex items-center">
<Logo />

</Link>

      </div>
<div className="flex items-center gap-4">
      <nav className="px-4 py-2 hidden md:block ">
   <div className='flex items-center gap-4'>
  {navLinks.map((element)=>(
 <Link   key={element.id} to={element.path} aria-label={element.name} className='relative px-3 py-2 font-medium text-text-primary
               nav-link' >{element.name}</Link>
      )

      )}
     
 
 
   </div>
    

    </nav>
        <div className="relative">
  <Link to="/cart" aria-label={`Shopping cart, ${cartCount} items`}>
    <ShoppingBag size={24} />

    {cartCount > 0 && (
      <span className="absolute -top-2 -right-2
        bg-accent-highlight text-brand
        rounded-full min-w-5 h-5 px-1
        flex items-center justify-center text-xs font-semibold">
        {cartCount}
      </span>
    )}
  </Link>
</div>
</div>
    </div>
    
  </header>
}

export default Header