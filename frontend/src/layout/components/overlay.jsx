function Overlay({isMenuOpen, setIsMenuOpen}) {
    if(!isMenuOpen) return null;
return <div onClick={() => setIsMenuOpen(false)} aria-hidden="true" className="md:hidden fixed bg-black/60 inset-0 z-40 transition-opacity duration-300"></div>

}

export default Overlay