import logo from "../assets/logo.svg"

function Logo(){
return <>
  <div className="overflow-hidden flex items-center">
  <img src={logo} alt="Logo" className="w-16 h-16 object-contain" />

  </div>
        <div className="flex items-center gap-0 leading-none font-semibold md:text-xl">
<p>Dreaming Palette</p>
          </div>
</>
}

export default Logo