# 🚀 Démarrage Rapide - Portfolio Juridique

## Installation en 3 étapes

### 1️⃣ Installer les dépendances

```bash
npm install
```

### 2️⃣ Lancer le serveur de développement

```bash
npm run dev
```

Le site sera accessible sur `http://localhost:5173`

### 3️⃣ Build pour la production

```bash
npm run build
```

Le site optimisé sera dans le dossier `dist/`

## ✅ Checklist de Personnalisation

Avant de déployer, personnalisez ces éléments :

- [ ] Photo de profil → `/public/profile.jpg`
- [ ] Informations personnelles → `src/data/content.ts`
- [ ] Numéro WhatsApp → `src/components/WhatsAppButton.tsx`
- [ ] Email → Plusieurs fichiers (cherchez `regis.zannou@univ-parakou.bj`)
- [ ] Documents PDF → Ajoutez vos vrais documents dans `/public/`
- [ ] Projets Portfolio → `src/components/Portfolio.tsx`
- [ ] Témoignages → `src/components/Testimonials.tsx`
- [ ] Liens sociaux (LinkedIn) → `src/components/Hero.tsx` et `Footer.tsx`

## 🎨 Personnalisation Rapide des Couleurs

Pour changer rapidement la couleur principale du bleu au vert :

```bash
# Dans tous les fichiers
Cherchez : blue-600
Remplacez par : green-600

Cherchez : blue-700
Remplacez par : green-700

Cherchez : blue-900
Remplacez par : green-900
```

## 📱 Test Responsive

Testez sur différents écrans :
- Mobile : 375px
- Tablette : 768px
- Desktop : 1280px

Dans Chrome DevTools : F12 → Toggle Device Toolbar

## 🌐 Déploiement Simple

### Option 1 : Netlify (Recommandé)

1. Créez un compte sur [netlify.com](https://netlify.com)
2. Glissez-déposez le dossier `dist/` sur Netlify
3. C'est en ligne ! 🎉

### Option 2 : Vercel

1. Installez Vercel CLI : `npm i -g vercel`
2. Lancez : `vercel`
3. Suivez les instructions

### Option 3 : GitHub Pages

1. Build : `npm run build`
2. Uploadez `dist/` sur votre repository
3. Activez GitHub Pages dans Settings

## 🆘 Aide Rapide

### Le site ne démarre pas ?
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Les images ne s'affichent pas ?
Vérifiez qu'elles sont dans `/public/` et utilisez `/image.jpg` (avec le slash initial)

### Le WhatsApp ne fonctionne pas ?
Format du numéro : `229XXXXXXXXXX` (code pays + numéro, sans +, sans espaces)

## 📚 Documentation Complète

Pour plus de détails, consultez :
- `README.md` - Documentation complète
- `CUSTOMIZATION_GUIDE.md` - Guide de personnalisation détaillé

## 🎯 Prochaines Étapes

1. ✅ Installez et testez localement
2. ✅ Personnalisez vos informations
3. ✅ Ajoutez vos vrais documents
4. ✅ Testez sur mobile
5. ✅ Déployez en ligne
6. ✅ Partagez votre portfolio !

---

**Besoin d'aide ?** Consultez les fichiers README et CUSTOMIZATION_GUIDE

**Bonne chance avec votre portfolio ! 💼⚖️**
