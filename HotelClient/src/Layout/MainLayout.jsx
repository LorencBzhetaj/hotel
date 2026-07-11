import { memo } from "react";
import Navigation from "./Navigation";
import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import PageTransition from "../Shared/PageTransition";
import ScrollToTop from "../Shared/ScrollToTop";
import WhatsApp from "../Shared/WhatsApp";

const MemoNavigation = memo(Navigation);
const MemoFooter     = memo(Footer);
const MemoWhatsApp   = memo(WhatsApp);

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />
      <MemoNavigation />
      <main className="flex-1 w-full">
        <PageTransition>
          <Outlet />
        </PageTransition>
      </main>
      <MemoFooter />
      <MemoWhatsApp />
    </div>
  );
}
