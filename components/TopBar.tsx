"use client";

import { useEffect, useRef, useState } from "react";
import { FileText, Upload, HelpCircle, LogOut, User, Users, ChevronDown } from "lucide-react";

interface TopBarProps {
  onAddTemplate: () => void;
  onHelp: () => void;
  onHome: () => void;
  username?: string;
  isAdmin?: boolean;
  onLogout?: () => void;
  onProfileClick?: () => void;
  onManageUsers?: () => void;
}

export default function TopBar({ onAddTemplate, onHelp, onHome, username, isAdmin, onLogout, onProfileClick, onManageUsers }: TopBarProps) {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isUserMenuOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setIsUserMenuOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsUserMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isUserMenuOpen]);

  return (
    <div
      className="fixed top-0 left-0 right-0 bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg z-50"
      style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 9999 }}
    >
      <div className="px-6 py-4 flex items-center justify-between">
        <button
          onClick={onHome}
          className="flex items-center gap-3 hover:opacity-90 transition-opacity"
        >
          <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
            <FileText className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">Šablony dokumentů</h1>
        </button>

        <div className="flex items-center gap-3">
          <button
            onClick={onAddTemplate}
            className="bg-white text-blue-600 px-5 py-2.5 rounded-lg font-medium hover:bg-blue-50 transition-all hover:shadow-lg flex items-center gap-2 shadow-md"
          >
            <Upload className="w-5 h-5" />
            <span>Přidat šablonu</span>
          </button>

          <button
            onClick={onHelp}
            className="bg-blue-800/50 px-4 py-2.5 rounded-lg font-medium hover:bg-blue-800 transition-all flex items-center gap-2 backdrop-blur-sm"
            title="Nápověda"
          >
            <HelpCircle className="w-5 h-5" />
            <span className="hidden sm:inline">Nápověda</span>
          </button>

          {isAdmin && onManageUsers && (
            <button
              onClick={onManageUsers}
              className="bg-blue-800/50 px-4 py-2.5 rounded-lg font-medium hover:bg-blue-800 transition-all flex items-center gap-2 backdrop-blur-sm"
              title="Správa uživatelů"
            >
              <Users className="w-5 h-5" />
              <span className="hidden sm:inline">Uživatelé</span>
            </button>
          )}

          {username && (
            <div className="relative" ref={userMenuRef}>
              <button
                onClick={() => setIsUserMenuOpen((open) => !open)}
                className="bg-blue-800/50 hover:bg-blue-800 px-4 py-2.5 rounded-lg flex items-center gap-2 backdrop-blur-sm transition-all"
                title="Účet"
                aria-haspopup="menu"
                aria-expanded={isUserMenuOpen}
              >
                <User className="w-5 h-5" />
                <span className="hidden sm:inline font-medium">{username}</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${isUserMenuOpen ? "rotate-180" : ""}`} />
              </button>

              {isUserMenuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-56 bg-white text-gray-700 rounded-lg shadow-xl border border-gray-200 py-1 overflow-hidden"
                >
                  <div className="px-4 py-2 border-b border-gray-100 sm:hidden">
                    <p className="font-medium text-gray-900 truncate">{username}</p>
                  </div>

                  {onProfileClick && (
                    <button
                      role="menuitem"
                      onClick={() => {
                        setIsUserMenuOpen(false);
                        onProfileClick();
                      }}
                      className="w-full px-4 py-2.5 flex items-center gap-3 hover:bg-gray-50 transition-colors text-left"
                    >
                      <User className="w-4 h-4 text-gray-500" />
                      <span>Můj profil</span>
                    </button>
                  )}

                  {onLogout && (
                    <button
                      role="menuitem"
                      onClick={() => {
                        setIsUserMenuOpen(false);
                        onLogout();
                      }}
                      className="w-full px-4 py-2.5 flex items-center gap-3 hover:bg-red-50 text-red-600 transition-colors text-left"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Odhlásit se</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
