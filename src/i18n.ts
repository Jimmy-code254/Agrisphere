interface Translations {
  [key: string]: {
    en: string;
    sw: string;
    fr: string;
  };
}

export const translations: Translations = {
  // Navigation
  "Overview": { en: "Overview", sw: "Muhtasari", fr: "Aperçu" },
  "Farm Management": { en: "Farm Management", sw: "Usimamizi wa Shamba", fr: "Gestion de Ferme" },
  "Livestock": { en: "Livestock", sw: "Mifugo", fr: "Bétail" },
  "Interactive Map": { en: "Interactive Map", sw: "Ramani ya Kuingiliana", fr: "Carte Interactive" },
  "AI Agronomist": { en: "AI Agronomist", sw: "Mtaalamu wa AI", fr: "Agronome IA" },
  "Disease Detection": { en: "Disease Detection", sw: "Kugundua Magonjwa", fr: "Détection des Maladies" },
  "Weather Center": { en: "Weather Center", sw: "Kituo cha Hali ya Hewa", fr: "Centre Météo" },
  "Drone Operations": { en: "Drone Operations", sw: "Operesheni za Droni", fr: "Opérations de Drones" },
  "Marketplace": { en: "Marketplace", sw: "Soko", fr: "Place de Marché" },
  "Supply Chain": { en: "Supply Chain", sw: "Mnyororo wa Ugavi", fr: "Chaîne d'Approvisionnement" },
  "Mpesa Finance": { en: "Mpesa Finance", sw: "Fedha ya Mpesa", fr: "Finances Mpesa" },
  "Analytics": { en: "Analytics", sw: "Takwimu", fr: "Analytique" },
  "Community": { en: "Community", sw: "Jumuiya", fr: "Communauté" },
  "Education": { en: "Education", sw: "Elimu", fr: "Éducation" },
  "Research": { en: "Research", sw: "Utafiti", fr: "Recherche" },
  "Settings": { en: "Settings", sw: "Mipangilio", fr: "Paramètres" },
  "Log out": { en: "Log out", sw: "Toka", fr: "Se déconnecter" },
  
  // Dashboard Metrics
  "Total Yield": { en: "Total Yield", sw: "Jumla ya Mavuno", fr: "Rendement Total" },
  "Soil Moisture": { en: "Soil Moisture", sw: "Unyevu wa Udongo", fr: "Humidité du Sol" },
  "Health Alerts": { en: "Health Alerts", sw: "Tahadhari za Afya", fr: "Alertes Santé" },
  "Revenue (Est)": { en: "Revenue (Est)", sw: "Mapato (Makadirio)", fr: "Revenus (Est)" },

  // General Actions
  "Dashboard": { en: "Dashboard", sw: "Dashibodi", fr: "Tableau de Bord" },
  "Add New Field": { en: "Add New Field", sw: "Ongeza Shamba Jipya", fr: "Ajouter un Nouveau Champ" },
  "Send Money": { en: "Send Money", sw: "Tuma Pesa", fr: "Envoyer de l'argent" },
  "from last season": { en: "from last season", sw: "Tangu msimu uliopita", fr: "depuis la saison dernière" },
  "Optimal range": { en: "Optimal range", sw: "Kiwango kamili", fr: "Plage optimale" },
  "Actions": { en: "Actions", sw: "Vitendo", fr: "Actions" },
  "Field B requires nitrogen": { en: "Field B requires nitrogen", sw: "Shamba B linahitaji naitrojeni", fr: "Le champ B nécessite de l'azote" },
  "vs market avg": { en: "vs market avg", sw: "kulinganisha na soko", fr: "par rapport à la moyenne du marché" }
};

export function t(key: string, lang: 'en' | 'sw' | 'fr'): string {
  return translations[key]?.[lang] || key;
}
