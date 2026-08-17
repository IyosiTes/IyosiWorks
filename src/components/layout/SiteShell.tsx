import type{ ReactNode } from "react";
import Header from "../navigation/Header";
import SystemBar from "../system/SystemBar";
import Footer from "./Footer";


interface SiteShellProps {
  children: ReactNode;
}

function SiteShell({ children }: SiteShellProps) {
  return (
    <div className="site-shell">
      <Header />
      <SystemBar />
       
      <main className="site-main">
        {children}
      </main>
      <Footer />
    </div>
  );
}

export default SiteShell;