import React from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const link = ({ isActive }) =>
    `px-3 py-2 rounded-lg font-medium transition ${isActive
      ? "bg-gradient-to-r from-violet-500 to-violet-400 text-white shadow-md"
      : "text-green-400 hover:text-green-200 hover:bg-green-600/10"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-black/90 backdrop-blur border-b border-violet-600/30 shadow-lg">
      <div className="container flex items-center justify-between py-3">
        <div className="flex items-center gap-3 md:flex-col gap-0">
          <div className="flex items-center gap-3">
            <img src="/BlockchainLogo.png" alt="Blockchain Logo" className="h-10 w-10" />
            <span className="text-2xl font-bold text-violet-400">Blockchain Application</span>
          </div>
          <div className="hidden md:block text-sm text-green-300/80">
            Secure • Transparent • Immutable
          </div>
        </div>
        <nav className="flex items-center gap-2">
          <NavLink to="/dashboard" className={link}>Dashboard</NavLink>
          <NavLink to="/transactions" className={link}>Transactions</NavLink>
          <NavLink to="/blocks" className={link}>Blocks</NavLink>
        </nav>
      </div>
    </header>
  );
}
