import { ReactNode } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

type MainLayoutProps = {
  children: ReactNode;
};

export default function MainLayout({
  children,
}: MainLayoutProps) {
  return (
    <div className="flex min-h-screen bg-[#020617] text-white">

      <Sidebar />

      <div className="min-w-0 flex-1">

        <Navbar />

        <main className="p-6 lg:p-8">
          {children}
        </main>

      </div>

    </div>
  );
}