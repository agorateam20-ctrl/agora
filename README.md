# AGORA — Portfolio du collectif

*Des talents. Des idées. Des solutions. Le digital, ensemble.*

## 🚀 À propos

**AGORA** est un collectif créatif et technologique qui conçoit et développe des solutions numériques modernes, innovantes et accessibles.

À travers le design, le développement web et la création de produits digitaux, AGORA accompagne les idées de leur conception jusqu'à leur réalisation.

Ce portfolio présente notre identité, nos expertises, notre vision et les projets que nous développons.

## 🎯 Notre vision

Faire du numérique un véritable levier de création, d'innovation et de transformation.

Nous croyons en la collaboration, la créativité et la technologie pour concevoir des expériences digitales utiles, esthétiques et performantes.

## ✨ Contenu du portfolio

Le site présente plusieurs sections :

1. **Accueil (Hero)** — Présentation du collectif et de son identité.
2. **À propos** — Découverte d'AGORA, de son histoire et de son approche.
3. **Expertises** — Présentation de nos compétences et domaines d'intervention.
4. **Compétences** — Nos savoir-faire techniques et créatifs.
5. **Statistiques** — Quelques chiffres clés du collectif.
6. **Objectifs** — Notre vision, nos ambitions et nos perspectives.
7. **Réalisations** — Présentation de nos projets numériques.
8. **Documents** — Présentation de nos supports et ressources.
9. **Contact** — Un espace pour échanger et envisager des collaborations.

## 💻 Nos réalisations

Découvrez quelques-unes de nos solutions numériques :

### AGORA Cards

Une solution numérique développée par AGORA.

🔗 [Découvrir AGORA Cards](https://agora-cards.vercel.app/)

### Agora Factures

Une application web développée par AGORA.

🔗 [Découvrir Agora Factures](https://agorafactu.vercel.app/)

## 🛠️ Technologies utilisées

Le portfolio est développé avec :

- **React 18** — Construction de l'interface utilisateur.
- **TypeScript** — Typage et fiabilité du code.
- **Vite 5** — Outil de développement et de build rapide.
- **Tailwind CSS 3** — Mise en forme et design responsive.
- **Framer Motion** — Animations et transitions fluides.
- **Lucide React** — Bibliothèque d'icônes.

## ⚙️ Installation et utilisation

### Prérequis

- Node.js
- npm

### 1. Cloner le dépôt

```bash
git clone https://github.com/agorateam20-ctrl/agora-portfolio.git
```

### 2. Accéder au projet

```bash
cd agora-portfolio
```

### 3. Installer les dépendances

```bash
npm install
```

### 4. Lancer le serveur de développement

```bash
npm run dev
```

Le projet sera accessible à l'adresse locale indiquée dans le terminal, généralement :

```text
http://localhost:5173/
```

### 5. Générer la version de production

```bash
npm run build
```

Les fichiers de production sont générés dans le dossier `dist/`.

### 6. Prévisualiser la version de production

```bash
npm run preview
```

## 📝 Personnaliser le contenu

Tout le contenu modifiable est centralisé dans :

`src/data/site.ts`

| Élément | Où le modifier |
|---|---|
| Accroche, signature, informations du collectif | `site` |
| Liens de navigation | `navLinks` |
| Domaines d'expertise | `domains` |
| Compétences par domaine | `skills` |
| Réalisations | `projects` |
| Documents | `documents` |
| Valeurs et objectifs | `values`, `processSteps`, `goals` |
| E-mail, formulaire, WhatsApp et réseaux sociaux | `contact` |

### Activer l'envoi du formulaire de contact

Le formulaire n'affiche jamais de faux message d'envoi. Tant qu'aucun service n'est configuré, il affiche un message d'information.

Pour l'activer :

1. Créer un formulaire sur [Formspree](https://formspree.io).
2. Renseigner son endpoint dans `src/data/site.ts`, dans la propriété `formEndpoint` de la configuration `contact`.

Sans service externe, renseigner simplement l'adresse e-mail permet d'ouvrir le client de messagerie du visiteur avec le message prérempli.

### Ajouter le bouton WhatsApp

Renseigner le numéro au format international dans `contact.whatsapp`.

Le bouton flottant apparaît automatiquement.

### Ajouter les réseaux sociaux

Compléter la propriété `contact.socials` dans `src/data/site.ts`.

## 🎨 Identité visuelle

Le portfolio adopte une identité visuelle moderne, avec un univers sombre et des couleurs dynamiques.

Le logo AGORA est recréé en SVG dans `src/components/Logo.tsx` et sert également de favicon via `public/logo.svg`.

La palette de couleurs est définie dans `tailwind.config.js`.

| Couleur | Code hexadécimal | Utilisation |
|---|---|---|
| Ink | `#06060E` | Arrière-plans |
| Navy | `#1E3A6B` | Bleu marine profond |
| Blue | `#4E9FD1` | Développement |
| Teal | `#2E9B7C` | Design |
| Amber | `#F2A93B` | Communication |
| Purple | `#8B7BB8` | Audiovisuel |
| Indigo | `#3F31A0` | Accents du logotype |

## 📁 Structure du projet

```text
src/
├── data/
│   └── site.ts
├── lib/
│   └── themes.ts
├── components/
│   ├── Intro.tsx
│   ├── Logo.tsx
│   ├── ui/
│   │   ├── Counter.tsx
│   │   ├── Modal.tsx
│   │   ├── Reveal.tsx
│   │   └── SectionHeading.tsx
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── WhatsAppFloat.tsx
│   └── sections/
│       ├── Hero.tsx
│       ├── About.tsx
│       ├── Expertise.tsx
│       ├── Skills.tsx
│       ├── Projects.tsx
│       ├── Documents.tsx
│       ├── Stats.tsx
│       ├── Goals.tsx
│       └── Contact.tsx
├── App.tsx
├── index.css
├── main.tsx
└── vite-env.d.ts
```

## ☁️ Déploiement

Le projet peut être déployé avec GitHub et Vercel.

1. Publier le dépôt sur GitHub.
2. Se connecter à [Vercel](https://vercel.com).
3. Sélectionner **Add New Project**.
4. Importer le dépôt `agora-portfolio`.
5. Vérifier les paramètres de build :

| Paramètre | Valeur |
|---|---|
| Framework | Vite |
| Build command | `npm run build` |
| Output directory | `dist` |

Vercel détecte normalement automatiquement la configuration Vite.

## 📬 Contact

Pour toute demande d'information, de collaboration ou de partenariat :

- **Collectif :** AGORA
- **E-mail :** agora.team20@gmail.com
- **Localisation :** Bénin

## 🌐 Liens officiels

- **Portfolio :** https://agora-portfolio.vercel.app/
- **AGORA Cards :** https://agora-cards.vercel.app/
- **Agora Factures :** https://agorafactu.vercel.app/

## 📄 Licence

© 2026 AGORA — Tous droits réservés.

Ce projet est développé dans le cadre des activités du collectif AGORA.

---

**Conçu avec créativité, développé avec passion.**

**AGORA — Les idées prennent forme.**