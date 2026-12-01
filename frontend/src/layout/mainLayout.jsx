import { Outlet } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./Footer";
import { useState } from "react";
import Overlay from "./components/Overlay";
import SideBar from "./components/SideBar";
function MainLayout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <div className="min-h-screen bg-brand text-text-primary">

     <Header
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
      />

      <Overlay
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
      />

      <SideBar
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
      />

      <main className="pt-20 md:pt-0 ">
        <Outlet />
      </main>
<Footer />

    </div>
  );
}

export default MainLayout;