import { Link,NavLink } from "react-router-dom";
import {navLinks} from "../../constants/sidebarElements";
import {X} from "../../components/icons"
import logo from "../../assets/logo.svg"

function SideBar({isMenuOpen, setIsMenuOpen}) {
if(!isMenuOpen) return null;

  return (
    <aside className="bg-button-text z-50 fixed top-0 left-0 h-full w-64 p-4 flex flex-col transition-transform duration-300 md:hidden text-primary">
        <div className="flex items-center gap-4">
               <button
            onClick={() => setIsMenuOpen(false)}
            aria-label="Close navigation menu"
          >
            <X size={23} strokeWidth={1.5} />
          </button>  
             <Link to="/" onClick={()=>setIsMenuOpen(false)} >
   dreamingPalette</Link>
    
 
        </div>
        <div className="mt-6">

           <ul className="flex flex-col gap-1">
      {navLinks.map((element, index) => (
        <li key={element.id}>
          <NavLink to={element.path} end={element.path === "/"}  tabIndex={isMenuOpen ? 0 : -1} onClick={() => setIsMenuOpen(false)} className={({isActive})=>`p-2 block ${isActive ? "bg-text-secondary/50 rounded-lg" : ""}`}>
            {({ isActive }) => (
                  <>
                    <span>{element.name}</span>
                  </>
                )}
          </NavLink>
        </li>
      ))}
    </ul>
        </div>

{/* Sidebar Footer */}
<div className="mt-auto -mb-4 -mx-4 py-2 px-2 border-t border-text-secondary text-text-secondary flex item-center">
  <div className="w-12 h-12 overflow-hidden">
<img src={logo} alt="Logo" className="w-12 h-12 object-contain opacity-50 " />
  </div>
  <div>
  <p className="font-semibold">Dreaming Palette</p>
  <p className="text-xs">Discover your creative side.</p>
  </div>
</div>

    </aside>
    
  );
}

export default SideBar;