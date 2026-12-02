function Overlay({isMenuOpen, setIsMenuOpen}) {
return <div onClick={() => setIsMenuOpen(false)} aria-hidden="true" className={`md:hidden fixed inset-0 z-[60] bg-black/60 transition-opacity duration-300 ${
        isMenuOpen
          ? "opacity-100 pointer-events-auto"
          : "opacity-0 pointer-events-none"
      }`}></div>

}

export default Overlay