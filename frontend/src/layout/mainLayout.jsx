import { Outlet } from "react-router-dom";
import Header from "./components/header";
import Footer from "./Footer";

function MainLayout() {
  return (
    <div className="min-h-screen bg-brand text-text-primary">

      <Header /> 

      <main className="pt-20 md:pt-0 ">
        <Outlet />
      </main>
<Footer />

    </div>
  );
}

export default MainLayout;