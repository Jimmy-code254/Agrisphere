import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { 
  LayoutDashboard, 
  Sprout, 
  Bot, 
  Bug, 
  CloudSun, 
  ShoppingCart, 
  Activity, 
  Settings, 
  LogOut,
  Map as MapIcon,
  Plane,
  Truck,
  Wallet,
  Users,
  BookOpen,
  FileText,
  Egg,
  Moon,
  Sun,
  Globe
} from "lucide-react";
import { cn } from "@/src/lib/utils";
import { useSettings } from "../contexts/SettingsContext";
import { useAuth } from "../contexts/AuthContext";
import { useTranslation } from "../hooks/useTranslation";

import { LanguageSwitcher } from "../components/LanguageSwitcher";
import { NotificationBell } from "../components/NotificationBell";
import { TranslationKey } from "../locales/translations";

interface SidebarLink {
  name: string;
  tKey: TranslationKey;
  href: string;
  icon: any;
}

const sidebarLinks: SidebarLink[] = [
  { name: "Overview", tKey: "nav.dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Farm Management", tKey: "nav.farm", href: "/dashboard/farm", icon: Sprout },
  { name: "Livestock", tKey: "nav.livestock", href: "/dashboard/livestock", icon: Egg },
  { name: "Interactive Map", tKey: "dashboard.farmMap", href: "/dashboard/map", icon: MapIcon },
  { name: "AI Agronomist", tKey: "nav.ai", href: "/dashboard/ai", icon: Bot },
  { name: "Disease Detection", tKey: "dashboard.diseaseWarning", href: "/dashboard/disease", icon: Bug },
  { name: "Weather Center", tKey: "nav.weather", href: "/dashboard/weather", icon: CloudSun },
  { name: "Drone Operations", tKey: "drone.title", href: "/dashboard/drone", icon: Plane },
  { name: "Marketplace", tKey: "nav.marketplace", href: "/dashboard/marketplace", icon: ShoppingCart },
  { name: "Supply Chain", tKey: "nav.supply", href: "/dashboard/supply", icon: Truck },
  { name: "Mpesa Finance", tKey: "nav.finance", href: "/dashboard/finance", icon: Wallet },
  { name: "Analytics", tKey: "nav.analytics", href: "/dashboard/analytics", icon: Activity },
  { name: "Community", tKey: "nav.community", href: "/dashboard/community", icon: Users },
  { name: "Education", tKey: "nav.education", href: "/dashboard/education", icon: BookOpen },
  { name: "Research", tKey: "nav.research", href: "/dashboard/research", icon: FileText },
];

export default function DashboardLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { theme, setTheme } = useSettings();
  const { t } = useTranslation();
  const { user, isAuthenticated, logout } = useAuth();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated) {
    return null; // Or a loading spinner
  }

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 overflow-hidden font-sans transition-colors duration-200">
      {/* Sidebar */}
      <aside className="w-64 border-r border-slate-200 dark:border-slate-800 bg-slate-900 border-none flex flex-col shrink-0 text-slate-300">
        <div className="h-16 flex items-center px-6 border-b border-white/10 shrink-0">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-emerald-500 p-1.5 rounded-lg">
              <Sprout className="h-5 w-5 text-slate-900" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">AgriSphere<span className="text-emerald-500">.ai</span></span>
          </Link>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {sidebarLinks.map((link) => {
            const Icon = link.icon;
            const isActive = location.pathname === link.href;
            return (
              <Link
                key={link.name}
                to={link.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                  isActive 
                    ? "bg-emerald-600/20 text-emerald-400" 
                    : "hover:bg-slate-800 hover:text-white"
                )}
              >
                <Icon className={cn("h-5 w-5", isActive ? "text-emerald-400" : "text-slate-400")} />
                {t(link.tKey)}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800 space-y-1 shrink-0">
          <Link
            to="/dashboard/settings"
            className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium hover:bg-slate-800 hover:text-white transition-colors"
          >
            <Settings className="h-5 w-5 text-slate-400" />
            {t("nav.settings")}
          </Link>
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium hover:bg-red-500/10 hover:text-red-400 text-slate-400 transition-colors">
            <LogOut className="h-5 w-5 text-slate-400" />
            Log out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-16 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-between px-8 shrink-0 transition-colors duration-200">
          <h1 className="text-xl font-semibold text-slate-800 dark:text-slate-100 tracking-tight">
            {t(sidebarLinks.find(l => l.href === location.pathname)?.tKey || "nav.dashboard")}
          </h1>
          <div className="flex items-center gap-4 text-slate-600 dark:text-slate-300">
            {/* Controls */}
            <div className="flex items-center gap-1 border-r border-slate-200 dark:border-slate-700 pr-4 mr-1">
              <button 
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="h-9 w-9 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center transition-colors"
                title="Toggle Dark Mode"
              >
                {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>
              
              <LanguageSwitcher />
              <NotificationBell />
            </div>
            
            <div className="flex items-center gap-3 cursor-pointer">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-slate-900 dark:text-slate-50">{user?.name || "Guest"}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 capitalize">{user?.role || "Visitor"}</p>
              </div>
              <div className="h-10 w-10 rounded-full bg-emerald-100 dark:bg-emerald-900 flex items-center justify-center border-2 border-white dark:border-slate-800 shadow-sm overflow-hidden text-emerald-700 dark:text-emerald-300 font-bold">
                {user?.name ? user.name.charAt(0) : "G"}
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 md:p-8 bg-slate-50/50 dark:bg-slate-950/50 transition-colors duration-200">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
