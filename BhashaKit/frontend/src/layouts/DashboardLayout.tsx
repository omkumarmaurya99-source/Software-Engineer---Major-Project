import React, { useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  ShoppingBag,
  Languages,
  FileCheck2,
  GitFork,
  CalendarRange,
  Calculator,
  FlaskConical,
  ShieldAlert,
  BookOpenCheck,
  Menu,
  X,
  Globe2,
  Sparkles,
} from 'lucide-react';
import { useBhashaKit } from '../context/BhashaKitContext';

const NAV_GROUPS = [
  {
    label: 'Executive & Live Demo',
    items: [
      { to: '/', label: 'Project Dashboard', icon: LayoutDashboard },
      { to: '/storefront', label: '8-Language Shopping App', icon: ShoppingBag },
      { to: '/studio', label: 'Translation Studio', icon: Languages },
    ],
  },
  {
    label: 'Software Engineering',
    items: [
      { to: '/requirements', label: 'Requirements (SRS)', icon: FileCheck2 },
      { to: '/uml', label: 'UML Architecture', icon: GitFork },
      { to: '/testing', label: 'Testing Laboratory', icon: FlaskConical },
    ],
  },
  {
    label: 'Project Management',
    items: [
      { to: '/project-plan', label: 'Project Plan & CPM', icon: CalendarRange },
      { to: '/estimation', label: 'Effort Calculator', icon: Calculator },
      { to: '/risks', label: 'Risk & RMMM', icon: ShieldAlert },
      { to: '/docs', label: 'Documentation & Viva', icon: BookOpenCheck },
    ],
  },
];

export const DashboardLayout: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isStorefront = location.pathname.startsWith('/storefront');
  const { cart } = useBhashaKit();
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen flex bg-slate-950 text-slate-100">
      {/* Mobile Sidebar Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Dark Navy Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 flex flex-col bg-[#080d1a] border-r border-slate-800/80 transition-transform duration-200 lg:static lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-5 py-5 border-b border-slate-800/80">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-500/25">
              <Globe2 className="h-5 w-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-base font-bold tracking-tight text-white">BhashaKit</span>
                <span className="rounded-full bg-blue-500/15 px-2 py-0.5 text-[10px] font-semibold text-blue-300 border border-blue-500/30">
                  CS-148
                </span>
              </div>
              <p className="text-[11px] text-slate-400">8-Language Localization Suite</p>
            </div>
          </div>
          <button
            onClick={() => setMobileOpen(false)}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden"
            aria-label="Close navigation menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
          {NAV_GROUPS.map((group) => (
            <div key={group.label}>
              <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                {group.label}
              </p>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === '/'}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `group flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                          isActive
                            ? 'bg-gradient-to-r from-blue-600/25 to-indigo-600/20 text-white border border-blue-500/40 shadow-sm'
                            : 'text-slate-400 hover:bg-slate-900 hover:text-slate-100 border border-transparent'
                        }`
                      }
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="h-4 w-4 shrink-0" />
                        <span>{item.label}</span>
                      </span>
                      {item.to === '/storefront' && cartCount > 0 && (
                        <span className="rounded-full bg-blue-500 px-2 py-0.5 text-[10px] font-bold text-white">
                          {cartCount}
                        </span>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800/80">
          <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-indigo-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Case Study 148 Baseline</span>
            </div>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
              2 → 8 Languages • 14,000 UI Strings • 20,000 Top SKUs • 2-Week Release Cycle
            </p>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Utility Header */}
        <header
          className={`sticky top-0 z-30 flex items-center justify-between px-4 sm:px-6 py-3 border-b backdrop-blur-md transition-colors ${
            isStorefront
              ? 'bg-white/90 border-slate-200 text-slate-900'
              : 'bg-slate-950/85 border-slate-800/80 text-slate-100'
          }`}
        >
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              className={`rounded-lg p-2 lg:hidden ${
                isStorefront ? 'hover:bg-slate-100 text-slate-700' : 'hover:bg-slate-800 text-slate-300'
              }`}
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-blue-500">
                  {isStorefront ? 'Light Storefront Experience' : 'SEPM Localization Console'}
                </span>
              </div>
              <p className={`text-xs ${isStorefront ? 'text-slate-500' : 'text-slate-400'}`}>
                B.Tech CSE Sem III • Software Engineering & Project Management Case Study 148
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span
              className={`hidden sm:inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
                isStorefront
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30'
              }`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Checkout Parity Gate: ≤5% vs Hindi
            </span>
          </div>
        </header>

        {/* Page Body: switches seamlessly between Dark Executive Theme and Light E-Commerce Theme */}
        <main
          className={`flex-1 min-w-0 ${
            isStorefront ? 'bg-slate-50 text-slate-900' : 'bg-slate-950 text-slate-100'
          }`}
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 py-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};
