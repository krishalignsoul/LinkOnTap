"use client";

import { useState } from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";

export interface CrmShellProps {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}

export default function CrmShell({
  title,
  subtitle,
  children,
}: CrmShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-svh bg-paper text-navy">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          title={title}
          subtitle={subtitle}
          onOpenSidebar={() => setSidebarOpen(true)}
        />
        <main className="mx-auto w-full max-w-[1280px] flex-1 space-y-6 p-5 sm:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
