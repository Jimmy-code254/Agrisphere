import { motion } from "motion/react";
import { ArrowRight, Leaf, Shield, Globe, Sprout, BarChart3, Bot, CloudSun, Bug } from "lucide-react";
import { Button } from "@/src/components/ui/Button";
import { Link } from "react-router-dom";
import { useSettings } from "../contexts/SettingsContext";

export default function LandingPage() {
  const { t } = useSettings();

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-950 text-white min-h-[90vh] flex items-center pt-16">
        {/* Abstract Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-950 to-slate-950 opacity-90" />
          <motion.div 
            className="absolute top-1/4 right-1/4 w-96 h-96 bg-emerald-500/20 rounded-full blur-[120px]"
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div 
            className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-[120px]"
            animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="max-w-2xl"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-sm font-medium mb-6 border border-emerald-500/20">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                {t("landing.badge" as any)}
              </div>
              <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
                {t("landing.title1" as any)} <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">{t("landing.title2" as any)}</span>
              </h1>
              <p className="text-lg text-slate-300 mb-8 leading-relaxed max-w-xl">
                {t("landing.subtitle" as any)}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-full h-14 px-8 text-lg group shadow-[0_0_40px_-10px_rgba(16,185,129,0.5)] transition-all hover:shadow-[0_0_60px_-10px_rgba(16,185,129,0.7)]" asChild>
                  <Link to="/signup">
                    {t("landing.ctaMain" as any)}
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-full border-slate-700 bg-white/5 text-white hover:bg-white/10 hover:text-white backdrop-blur-sm" asChild>
                  <Link to="/login">{t("landing.ctaSecondary" as any)}</Link>
                </Button>
              </div>
              
              <div className="mt-12 flex items-center gap-8 text-sm text-slate-400 font-medium">
                <div className="flex flex-col gap-1">
                  <span className="text-3xl font-bold text-white">2.5M+</span>
                  <span>{t("landing.statFarmers" as any)}</span>
                </div>
                <div className="w-px h-12 bg-slate-800"></div>
                <div className="flex flex-col gap-1">
                  <span className="text-3xl font-bold text-white">40+</span>
                  <span>{t("landing.statCountries" as any)}</span>
                </div>
                <div className="w-px h-12 bg-slate-800"></div>
                <div className="flex flex-col gap-1">
                  <span className="text-3xl font-bold text-white">$1.2B</span>
                  <span>{t("landing.statVolume" as any)}</span>
                </div>
              </div>
            </motion.div>

            {/* Visual/3D Placeholder */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="aspect-[4/3] rounded-2xl bg-gradient-to-tr from-slate-900 to-slate-800 border border-slate-700/50 shadow-2xl overflow-hidden relative">
                {/* Simulated Dashboard/3D view */}
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=2940&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay opacity-60"></div>
                
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-slate-900 to-transparent"></div>
                
                {/* Floating UI Elements */}
                <motion.div 
                  className="absolute top-6 right-6 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-xl shadow-xl flex items-center gap-4"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                  <div className="h-10 w-10 rounded-full bg-emerald-500 flex items-center justify-center">
                    <CloudSun className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-300 font-medium tracking-wider uppercase">{t("landing.weatherLabel" as any)}</p>
                    <p className="text-lg font-bold text-white">{t("landing.weatherValue" as any)}</p>
                  </div>
                </motion.div>

                <motion.div 
                  className="absolute bottom-10 left-6 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-xl shadow-xl flex items-center gap-4"
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                >
                  <div className="h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center">
                    <Bot className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-300 font-medium tracking-wider uppercase">{t("landing.aiLabel" as any)}</p>
                    <p className="text-lg font-bold text-emerald-400">{t("landing.aiValue" as any)}</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 mb-4">
              {t("landing.featuresTitle" as any)}
            </h2>
            <p className="text-lg text-slate-600">
              {t("landing.featuresDesc" as any)}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Sprout, title: t("landing.featFarmMgmt" as any), desc: t("landing.featFarmMgmtDesc" as any) },
              { icon: Bot, title: t("landing.featAi" as any), desc: t("landing.featAiDesc" as any) },
              { icon: Bug, title: t("landing.featDisease" as any), desc: t("landing.featDiseaseDesc" as any) },
              { icon: CloudSun, title: t("landing.featWeather" as any), desc: t("landing.featWeatherDesc" as any) },
              { icon: BarChart3, title: t("landing.featMarket" as any), desc: t("landing.featMarketDesc" as any) },
              { icon: Globe, title: t("landing.featGlobal" as any), desc: t("landing.featGlobalDesc" as any) },
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow group"
              >
                <div className="h-12 w-12 bg-emerald-50 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-emerald-100 transition-all">
                  <feature.icon className="h-6 w-6 text-emerald-600" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
