// =========================================================
// CONFIGURATION : le seul fichier à modifier pour démarrer
// =========================================================
window.CONFIG = {
  // Supabase > Project Settings > API. Laisse vide pour le mode démo (données d'exemple, rien n'est enregistré).
  SUPABASE_URL: "https://idjegtnouynguebjnrma.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_UIH3Oac1rgptOl8ErhnYUQ_30G2geBr",   // clé "anon public" uniquement. JAMAIS la clé service_role.

  shopName: "Abou Market",
  currency: "MRU",
  bankilyNumber: "36 87 01 73",     // numéro Bankily du vendeur
  whatsapp: "22236870173",           // format international, sans + ni espaces
  codEnabled: true                   // true = le client peut aussi choisir "paiement à la livraison"
};

// Options d'affichage (facultatives)
window.CONFIG.announcement = "";    // texte du bandeau en haut (FR). Vide = texte par défaut
window.CONFIG.announcementAr = "";  // même texte en arabe
window.CONFIG.logoUrl = "";         // lien d'une image de logo. Vide = nom de la boutique
window.CONFIG.heroImage = "";       // lien d'une grande image pour la bannière d'accueil
