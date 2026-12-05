import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import { useState, useRef, useLayoutEffect } from "react";
import Overlay from "./components/Overlay";
import SideBar from "./components/SideBar";
import Header from "./components/Header";

function MainLayout() {
  const menuButtonRef = useRef(null);
  const drawerRef = useRef(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const wasMenuOpen = useRef(false);

  useLayoutEffect(() => {
    // Drawer is closed
    if (!isMenuOpen) {
      // Restore focus only if it was previously open
      if (wasMenuOpen.current) {
        menuButtonRef.current?.focus();
      }

      wasMenuOpen.current = false;
      return;
    }

    wasMenuOpen.current = true;

    const drawer = drawerRef.current;

    if (!drawer) return;

    // Find all currently focusable elements inside the drawer
    const getFocusableElements = () => {
      const selector = `
        a[href],
        button:not([disabled]),
        textarea:not([disabled]),
        input:not([disabled]),
        select:not([disabled]),
        [tabindex]:not([tabindex="-1"])
      `;

      return Array.from(drawer.querySelectorAll(selector)).filter(
        (element) =>
          !element.disabled &&
          element.getAttribute("aria-hidden") !== "true" &&
          element.getClientRects().length > 0,
      );
    };

    // Move focus inside the drawer when it opens
    const focusableElements = getFocusableElements();

    if (focusableElements.length > 0) {
      focusableElements[0].focus();
    } else {
      drawer.focus();
    }

    // Handle keyboard interactions
    const handleKeyDown = (event) => {
      // Close drawer using Escape
      if (event.key === "Escape") {
        event.preventDefault();
        setIsMenuOpen(false);
        return;
      }

      if (event.key !== "Tab") return;

      const elements = getFocusableElements();

      if (elements.length === 0) {
        event.preventDefault();
        drawer.focus();
        return;
      }

      const firstElement = elements[0];
      const lastElement = elements[elements.length - 1];

      const activeElement = document.activeElement;

      // Shift + Tab: move from first to last
      if (
        event.shiftKey &&
        (activeElement === firstElement || !drawer.contains(activeElement))
      ) {
        event.preventDefault();
        lastElement.focus();
      }

      // Tab: move from last to first
      else if (
        !event.shiftKey &&
        (activeElement === lastElement || !drawer.contains(activeElement))
      ) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    // Extra protection against focus escaping programmatically
    const handleFocusIn = (event) => {
      if (!drawer.contains(event.target)) {
        const elements = getFocusableElements();

        if (elements.length > 0) {
          elements[0].focus();
        } else {
          drawer.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown, true);
    document.addEventListener("focusin", handleFocusIn);

    // Cleanup when drawer closes or component unmounts
    return () => {
      document.removeEventListener("keydown", handleKeyDown, true);
      document.removeEventListener("focusin", handleFocusIn);
    };
  }, [isMenuOpen]);

  return (
    <div className="min-h-screen text-text-primary">
      <div inert={isMenuOpen}>
        <Header
          isMenuOpen={isMenuOpen}
          setIsMenuOpen={setIsMenuOpen}
          menuButtonRef={menuButtonRef}
        />

        <main className=" ">
          <Outlet />
        </main>
        <Footer />
      </div>

      <Overlay isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      <SideBar
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        drawerRef={drawerRef}
      />
    </div>

    // <div className="min-h-screen bg-red-500 p-10">
    //   <h1 className="text-4xl text-white">
    //     TEST MAIN LAYOUT
    //   </h1>
    // </div>
  );
}

export default MainLayout;
