import {Link, NavLink, Route, Routes,} from 'react-router-dom'
import { Menu,ShoppingCart} from '../../components/icons'
import {useState} from "react"
import SideBar from './sideBar'
import Overlay from "../components/overlay"
import Logo from '../../components/Logo'
import { navLinks } from '../../constants/sidebarElements'
function Header() {
const [isMenuOpen, setIsMenuOpen]=useState(false)
  return <header className='fixed top-0  left-0 z-50 px-4 py-2 md:px-8 w-full bg-background/75 backdrop-blur-md header-glass'>

    <div className='flex items-center justify-between'>

    
      <div className="flex ">
        <>
        <button onClick={
            ()=>{
                setIsMenuOpen(prev=>!prev)}} className="md:hidden" aria-label="Open Navigation Menu"><Menu /></button>
<Overlay isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
<SideBar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
</>
<Link to="/" className="flex items-center">
<Logo />

</Link>

      </div>
    <nav className="px-4 py-2 hidden md:block ">
   <div className='flex items-center gap-4'>
  {navLinks.map((element, index)=>(
 <Link to={element.path} aria-label={element.name} className='relative px-3 py-2 font-medium text-text-primary
               nav-link' >{element.name}</Link>
      )

      )}
     
 
      <Link to="/cart" aria-label="Shopping cart"><ShoppingCart /></Link>
   </div>
    

    </nav>
    </div>
    
  </header>
}

export default Header