# 🏆 Sous-Ligues du Gabon — FEGAFOOT

> Système de digitalisation et de gestion des sous-ligues de football du Gabon

![Version](https://img.shields.io/badge/version-1.0.0-green)
![React](https://img.shields.io/badge/React-18-blue)
![Tailwind](https://img.shields.io/badge/TailwindCSS-3-cyan)
![License](https://img.shields.io/badge/license-MIT-orange)

---

## 📋 Description

Plateforme web complète de gestion des sous-ligues de football du Gabon, développée pour la **FEGAFOOT (Fédération Gabonaise de Football)**. Elle permet la digitalisation des licences biométriques, la gestion des compétitions et le suivi des statistiques en temps réel.

---

## ✨ Fonctionnalités

### 👤 Joueurs & Licences Biométriques
- Création et modification de profils complets
- Génération automatique du numéro de licence (`GAB-U17-2024-0001`)
- Calcul automatique de l'âge depuis la date de naissance
- Upload de photo du joueur
- **Licence imprimable** format carte ID avec QR Code (recto/verso)
- Logo FEGAFOOT intégré sur chaque licence

### 🏟️ Gestion des Équipes
- Ajout/modification/suppression d'équipes
- Couleurs de maillot personnalisables
- Staff technique (entraîneur principal, adjoint)
- Gestion des statuts (Actif / Suspendu / Disqualifié)

### ⚽ Matchs & Compétitions
- Programmation des matchs par journée
- Validation des résultats avec :
  - Buteurs (minute + type : normal/penalty/CSC)
  - Passeurs décisifs
  - Cartons jaunes et rouges
- Catégories : **U13 | U15 | U17 | U20 | D3**

### 🏅 Classements Automatiques
- Calcul automatique après chaque match validé
- Critères : Points → Différence de buts → Buts marqués
- Tableau complet : MJ | G | N | P | BP | BC | Diff | Pts

### 🚨 Gestion des Suspensions
- Suspension automatique sur carton rouge
- Suspension automatique sur 2 cartons jaunes consécutifs
- Liste publique des joueurs suspendus du week-end
- Indicateur visuel 🚫 sur les profils concernés

### 📊 Statistiques & Tops
- Top Buteurs (par catégorie)
- Top Passeurs
- Tableau de bord avec vue globale par catégorie

---

## 🛠️ Technologies

| Technologie | Usage |
|---|---|
| **React 18** | Interface utilisateur |
| **Vite** | Build tool & Dev server |
| **TailwindCSS 3** | Styles & Design |
| **SVG** | Génération du QR Code |

---

## 🚀 Installation & Démarrage

### Prérequis
- Node.js >= 18
- npm >= 9

### Installation

```bash
# Cloner le repository
git clone https://github.com/VOTRE-NOM/sous-ligues-gabon.git

# Entrer dans le dossier
cd sous-ligues-gabon

# Installer les dépendances
npm install

# Lancer en développement
npm run dev
```

Ouvrez **http://localhost:5173** dans votre navigateur.

### Build pour production

```bash
npm run build
npm run preview
```

---

## 📁 Structure du Projet

```
sous-ligues-gabon/
├── src/
│   ├── App.jsx          # Application principale (composants + logique)
│   ├── main.jsx         # Point d'entrée React
│   └── index.css        # Styles globaux + Tailwind
├── index.html           # Template HTML
├── package.json         # Dépendances
├── vite.config.js       # Configuration Vite
├── tailwind.config.js   # Configuration Tailwind
├── postcss.config.js    # Configuration PostCSS
├── .gitignore
└── README.md
```

---

## 🗄️ Base de Données

Actuellement l'application utilise un **état React local** (données en mémoire).

### Migration vers Supabase (PostgreSQL Cloud) prévue :
- [ ] Créer projet sur [supabase.com](https://supabase.com)
- [ ] Exécuter le script SQL de création des tables
- [ ] Configurer les variables d'environnement
- [ ] Connecter l'application via `@supabase/supabase-js`

Variables d'environnement à créer dans `.env` :
```env
VITE_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## 🎨 Identité Visuelle

- **Logo** : FEGAFOOT (Fédération Gabonaise de Football)
- **Couleurs officielles** :
  - Vert Gabon : `#006B3F`
  - Jaune Gabon : `#FCD116`
  - Bleu Gabon : `#003DA5`
- **Thème** : Sombre professionnel

---

## 🌐 Déploiement

### Vercel (recommandé — gratuit)
1. Connectez-vous sur [vercel.com](https://vercel.com)
2. Importez ce repository GitHub
3. Cliquez **Deploy**
4. Votre app est en ligne ! ✅

---

## 📄 Licence

MIT © FEGAFOOT — Fédération Gabonaise de Football

---

*Développé avec ❤️ pour le football gabonais 🇬🇦*
