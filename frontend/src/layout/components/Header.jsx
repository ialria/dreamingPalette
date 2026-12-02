import {Link} from 'react-router-dom'
import { Menu,ShoppingBag} from '../../components/icons'
import Logo from '../../components/Logo'
import { navLinks } from '../../constants/sidebarElements'
function Header({ isMenuOpen, setIsMenuOpen, menuButtonRef }) {
  return <header className='fixed top-0  left-0 z-50 px-4 py-2 md:px-8 w-full bg-background/75 backdrop-blur-md header-glass'>

    <div className='flex items-center justify-between'>

    
      <div className="flex ">
        <>
        <button ref={menuButtonRef} onClick={
            ()=>{
                setIsMenuOpen(prev=>!prev)}} className="md:hidden" aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}  aria-expanded={isMenuOpen} aria-controls="mobile-navigation"><Menu /></button>

</>
<Link to="/" className="flex items-center">
<Logo />

</Link>

      </div>
    <nav className="px-4 py-2 hidden md:block ">
   <div className='flex items-center gap-4'>
  {navLinks.map((element)=>(
 <Link   key={element.id} to={element.path} aria-label={element.name} className='relative px-3 py-2 font-medium text-text-primary
               nav-link' >{element.name}</Link>
      )

      )}
     
 
      <Link to="/cart" aria-label="Shopping cart"><ShoppingBag /></Link>
   </div>
    

    </nav>
    </div>
    
  </header>
}

export default Header