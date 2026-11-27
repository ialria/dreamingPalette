import { Outlet } from "react-router-dom";
import Header from "./components/header";

function MainLayout() {
  return (
    <div className="min-h-screen bg-brand text-text-primary">

      <Header /> 

      <main className="pt-20 md:pt-0 ">
        <Outlet />
      </main>

      <footer className="bottom-0 fixed">
        <p>Footer section</p>
      </footer>

    </div>
  );
}

export default MainLayout;