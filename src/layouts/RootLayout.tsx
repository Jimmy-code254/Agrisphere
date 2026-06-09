import { Outlet, Link } from "react-router-dom";
import { Leaf, Menu } from "lucide-react";
import { Button } from "@/src/components/ui/Button";
import { useTranslation } from "../hooks/useTranslation";
import { LanguageSwitcher } from "../components/LanguageSwitcher";

export default function RootLayout() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-emerald-600 p-1.5 rounded-lg">
              <Leaf className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-emerald-950">AgriSphere<span className="text-emerald-600">.ai</span></span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <Link to="/solutions" className="hover:text-emerald-600 transition-colors">{t("nav.solutions" as any)}</Link>
            <Link to="/about" className="hover:text-emerald-600 transition-colors">{t("nav.about" as any)}</Link>
            <Link to="/investors" className="hover:text-emerald-600 transition-colors">{t("nav.investors" as any)}</Link>
            <Link to="/pricing" className="hover:text-emerald-600 transition-colors">{t("nav.pricing" as any)}</Link>
          </nav>
          <div className="flex items-center gap-4">
            <LanguageSwitcher />
            <Link to="/login" className="hidden md:block text-sm font-medium text-slate-600 hover:text-emerald-600">{t("nav.login" as any)}</Link>
            <Button asChild>
              <Link to="/dashboard">{t("nav.goDashboard" as any)}</Link>
            </Button>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t border-slate-200 bg-white py-12">
        <div className="container mx-auto px-4 md:px-6 text-center text-sm text-slate-500">
          <p>{t("footer.copyright" as any)}</p>
          <p className="mt-2">{t("footer.desc" as any)}</p>
        </div>
      </footer>
    </div>
  );
}
