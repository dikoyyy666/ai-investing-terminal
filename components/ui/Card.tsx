import { ReactNode } from "react";

export default function Card({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-xl bg-slate-800 p-6 shadow-lg">
      {children}
    </div>
  );
}