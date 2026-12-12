# Boutique : guide d'installation

Site vitrine + commandes. HTML/CSS/JS purs, base de données Supabase, hébergement gratuit sur Cloudflare Pages.

## Contenu du dossier
- `public/index.html` : la boutique (catalogue, panier, commande)
- `public/admin.html` : l'espace vendeur (produits, commandes). Adresse : `votre-site/admin.html`
- `public/config.js` : le SEUL fichier à modifier (clés Supabase, nom, numéros)
- `public/style.css` : le style
- `sql/schema.sql` : à coller dans Supabase

## 1. Voir le site en mode démo (sans rien configurer)
Double-clique sur `public/index.html`. Les produits sont des exemples et aucune commande n'est enregistrée.

## 2. Créer le projet Supabase
1. supabase.com, créer un compte puis **New project** (région proche : Europe).
2. **Authentication > Providers > Email** : désactive **Allow new users to sign up** (important, sinon n'importe qui peut créer un compte).
3. **Authentication > Users > Add user** : email + mot de passe fort de ton pote, coche **Auto confirm user**.
4. Ouvre `sql/schema.sql`, remplace `EMAIL_DE_TON_POTE` par cet email exact, puis colle tout le script dans **SQL Editor** et clique **Run**.
5. Colle ensuite `sql/02_avis_stock.sql` dans **SQL Editor** et clique **Run** (avis clients + gestion du stock). Ce script peut être relancé sans risque.
6. **Project Settings > API** : copie le **Project URL** et la clé **anon public**.
   Ne mets jamais la clé `service_role` dans le site.

## 3. Configurer
Ouvre `public/config.js` et renseigne :
- `SUPABASE_URL` et `SUPABASE_ANON_KEY`
- `shopName`, `bankilyNumber`, `whatsapp` (format `22200000000`, sans `+`)
- `codEnabled` : `true` pour proposer aussi le paiement à la livraison

## 4. Tester en local
Dans le dossier `public`, lance `python3 -m http.server 8000` (ou l'extension Live Server de VS Code), puis ouvre `http://localhost:8000/admin.html`.
1. Connecte-toi avec le compte admin.
2. Ajoute 2 produits avec photo.
3. Ouvre `http://localhost:8000`, passe une commande.
4. Dans l'admin, onglet Commandes, vérifie qu'elle apparaît et change son statut.

## 5. Mettre en ligne (Cloudflare Pages, gratuit)
1. Crée un dépôt GitHub et envoie-y le dossier `public` (ou tout le projet).
2. Cloudflare > Workers & Pages > Create > Pages > Connect to Git, choisis le dépôt.
3. Build command : vide. Build output directory : `public`. Deploy.
4. Tu obtiens une adresse `xxx.pages.dev` en HTTPS. Un nom de domaine perso peut s'ajouter plus tard.
5. Chaque modification poussée sur GitHub redéploie le site.

## Stock et avis : comment ça marche
- **Stock** : dans l'espace vendeur, champ « Quantité en stock ». Vide = illimité. À 0, le produit affiche « Épuisé » et ne peut plus être commandé. Sous 5, les clients voient « Plus que N en stock ».
- Le stock baisse automatiquement à chaque commande. Si deux clients veulent le dernier article en même temps, seul le premier passe ; l'autre voit son panier ajusté.
- Commande passée en **Annulée** (ou commande **Nouvelle** supprimée) : les articles reviennent en stock tout seuls.
- Boutons − / + dans la liste des produits pour ajuster vite après un arrivage.
- **Avis** : sur la fiche d'un produit, tout visiteur peut mettre une note (1 à 5 étoiles), son prénom et un commentaire. L'avis est publié directement. Le vendeur peut répondre ou supprimer un avis dans l'onglet **Avis**.
- Chaque produit a son lien partageable (`votre-site/#p-12`), qui ouvre directement sa fiche.

## Sécurité : à retenir
- Les clients ne peuvent QUE lire les produits actifs et créer une commande via `create_order()`. Le total est recalculé par la base.
- Seuls les emails de la table `admins` peuvent lire les commandes et gérer les produits.
- Garde le mot de passe admin secret. Pour changer d'admin : modifie la table `admins` dans Supabase.

## Limites
- Aucune vérification automatique du paiement Bankily : vérifier dans l'appli avant de passer la commande en « payée ».
- Pas de notification automatique : consulter l'onglet Commandes (bouton Actualiser).
- Plan gratuit Supabase : vérifier les règles de mise en pause en cas d'inactivité.
- Penser aux mentions légales et aux conditions de vente / retour.
