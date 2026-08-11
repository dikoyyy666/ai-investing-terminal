"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menuItems = [
  {
    name: "Dashboard",
    icon: "▦",
    href: "/",
  },
  {
    name: "Markets",
    icon: "◈",
    href: "/markets",
  },
  {
    name: "AI Stocks",
    icon: "✦",
    href: "/ai-stocks",
  },
  {
    name: "Watchlist",
    icon: "★",
    href: "/watchlist",
  },
  {
    name: "Portfolio",
    icon: "◫",
    href: "/portfolio",
  },
  {
    name: "Macro",
    icon: "◎",
    href: "/macro",
  },
  {
    name: "Earnings",
    icon: "▣",
    href: "/earnings",
  },
  {
    name: "News",
    icon: "◉",
    href: "/news",
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname.startsWith(href);
  };

  const marketsActive =
    pathname.startsWith("/markets");

  const semiconductorActive =
    pathname === "/markets/semiconductors";

  return (
    <aside className="flex min-h-screen w-64 flex-col border-r border-slate-800 bg-slate-950">

      {/* LOGO */}
      <div className="border-b border-slate-800 p-6">
        <Link
          href="/"
          className="flex items-center gap-3"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 font-bold text-white">
            AI
          </div>

          <div>
            <h1 className="font-bold text-white">
              Investing
            </h1>

            <p className="text-xs text-slate-500">
              Terminal
            </p>
          </div>
        </Link>
      </div>

      {/* MAIN NAV */}
      <nav className="flex-1 space-y-2 p-4">

        {menuItems.map((item) => {
          const active =
            isActive(item.href);

          return (
            <div key={item.name}>

              <Link
                href={item.href}
                className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left text-sm transition ${
                  active
                    ? "bg-blue-600 text-white"
                    : "text-slate-400 hover:bg-slate-900 hover:text-white"
                }`}
              >
                <span className="w-5 text-center">
                  {item.icon}
                </span>

                <span>
                  {item.name}
                </span>
              </Link>

              {/* MARKETS SUBMENU */}
              {item.name === "Markets" &&
                marketsActive && (
                  <div className="ml-5 mt-2 space-y-1 border-l border-slate-800 pl-4">

                    <Link
                      href="/markets/semiconductors"
                      className={`block rounded-lg px-3 py-2 text-sm transition ${
                        semiconductorActive
                          ? "bg-slate-800 text-white"
                          : "text-slate-500 hover:bg-slate-900 hover:text-white"
                      }`}
                    >
                      Semiconductors
                    </Link>

                  </div>
                )}

            </div>
          );
        })}

      </nav>

      {/* SETTINGS */}
      <div className="border-t border-slate-800 p-4">

        <Link
          href="/settings"
          className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm transition ${
            pathname.startsWith(
              "/settings"
            )
              ? "bg-blue-600 text-white"
              : "text-slate-400 hover:bg-slate-900 hover:text-white"
          }`}
        >
          <span>
            ⚙
          </span>

          <span>
            Settings
          </span>
        </Link>

      </div>

    </aside>
  );
}