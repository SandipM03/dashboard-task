"use client";

import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";

export default function Dashboard({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <>
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div
        className={`main-content ${sidebarOpen ? "sidebar-expanded" : "sidebar-collapsed"}`}
      >
        <Header
          onMenuToggle={() => setSidebarOpen((p) => !p)}
          sidebarOpen={sidebarOpen}
        />
        <main style={{ padding: "28px" }}>{children}</main>
      </div>
    </>
  );
}
