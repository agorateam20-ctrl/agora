# Guide de Personnalisation du Portfolio

Ce guide vous aidera à personnaliser facilement le portfolio pour vos besoins.

## 📝 Informations Personnelles

### 1. Mettre à jour vos informations

Éditez le fichier `src/data/content.ts` pour modifier :

```typescript
export const personalInfo = {
  fullName: 'Votre Nom Complet',
  title: 'Votre Titre Professionnel',
  email: 'votre.email@example.com',
  phone: '+XXX XX XX XX XX XX',
  location: 'Votre Ville, Pays',
  whatsapp: 'VOTRE_NUMERO_WHATSAPP',
  linkedin: 'https://linkedin.com/in/votre-profil',
};
```

## 🖼️ Images

### Photo de Profil

Remplacez `/public/profile.jpg` par votre photo professionnelle :
- Format : JPG ou PNG
- Dimensions recommandées : 800x800 pixels (carré)
- Poids : < 500 KB
- Style : Photo professionnelle, fond neutre

### Image de Cabinet

Remplacez `/public/legal-office.jpg` si nécessaire

## 📄 Documents

### Ajouter vos documents PDF

1. Placez vos fichiers PDF dans le dossier `/public/`
2. Nommez-les de manière cohérente :
   - `CV_Votre_Nom.pdf`
   - `Lettre_Motivation_Votre_Nom.pdf`
   - `Diplome_Licence_Votre_Nom.pdf`

3. Mettez à jour les références dans `src/components/Documents.tsx`

## 💬 Numéro WhatsApp

### Configuration du bouton WhatsApp

Dans `src/components/WhatsAppButton.tsx`, ligne 4 :

```typescript
const phoneNumber = 'VOTRE_NUMERO'; // Format: 229XXXXXXXXXX (sans +)
```

**Important** : Le format doit être le code pays suivi du numéro sans espaces
- Exemple pour le Bénin : `229XXXXXXXXXX`
- Exemple pour la France : `33XXXXXXXXX`

## 🎨 Couleurs

### Modifier le thème de couleurs

Les couleurs principales sont définies avec Tailwind CSS. Pour changer :

#### Couleur primaire (Bleu)
Cherchez `blue-600` et remplacez par :
- `green-600` pour du vert
- `purple-600` pour du violet
- `red-600` pour du rouge
- etc.

#### Couleur de fond
Dans les sections, modifiez :
- `bg-white` → `bg-gray-50` pour un gris clair
- `bg-slate-900` → `bg-gray-900` pour varier les gris

### Exemple de modification

Dans `src/components/Hero.tsx` :
```typescript
// Avant
className="bg-blue-600 hover:bg-blue-700"

// Après (pour du vert)
className="bg-green-600 hover:bg-green-700"
```

## 📚 Contenu des Sections

### Modifier la section "À Propos"

Éditez `src/components/About.tsx`, lignes 40-60

### Modifier la section "Formation"

Éditez `src/components/Education.tsx`, tableau `education`

### Modifier la section "Compétences"

Éditez `src/components/Skills.tsx`, tableaux `skillCategories` et `practicalSkills`

### Modifier la section "Portfolio"

Éditez `src/components/Portfolio.tsx`, tableau `projects`

Exemple d'ajout de projet :
```typescript
{
  id: 7,
  title: 'Votre Nouveau Projet',
  category: 'Catégorie',
  description: 'Description détaillée...',
  icon: <FaFileAlt size={40} />,
  color: 'from-blue-600 to-cyan-600',
  tags: ['Tag1', 'Tag2', 'Tag3'],
  date: 'Mois Année',
}
```

### Modifier les Témoignages

Éditez `src/components/Testimonials.tsx`, tableau `testimonials`

## 🔗 Liens Sociaux

### Ajouter LinkedIn, Twitter, etc.

Dans `src/components/Hero.tsx` et `src/components/Footer.tsx` :

```typescript
<a
  href="https://twitter.com/votre-compte"
  target="_blank"
  rel="noopener noreferrer"
  className="..."
>
  <FaTwitter size={24} />
</a>
```

## 📧 Formulaire de Contact

### Configuration de l'envoi d'emails

Le formulaire actuel affiche une alerte. Pour l'intégrer avec un service :

1. **EmailJS** (Recommandé)
   - Créez un compte sur emailjs.com
   - Installez : `npm install @emailjs/browser`
   - Configurez dans `src/components/Contact.tsx`

2. **Formspree**
   - Créez un compte sur formspree.io
   - Utilisez leur endpoint dans le formulaire

## 🌐 Déploiement

### Netlify

1. Créez un compte sur netlify.com
2. Connectez votre repository GitHub
3. Build command : `npm run build`
4. Publish directory : `dist`

### Vercel

1. Créez un compte sur vercel.com
2. Importez votre projet
3. Déploiement automatique !

### GitHub Pages

```bash
npm run build
# Uploadez le contenu de dist/ sur votre branche gh-pages
```

## ⚙️ Configuration Avancée

### Ajouter Google Analytics

Dans `index.html`, avant `</head>` :

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Ajouter un Favicon

1. Créez votre favicon (16x16, 32x32, 64x64)
2. Placez-le dans `/public/favicon.ico`
3. Dans `index.html` :

```html
<link rel="icon" type="image/x-icon" href="/favicon.ico">
```

## 🐛 Débogage

### Problèmes courants

**Build échoue**
```bash
rm -rf node_modules
npm install
npm run build
```

**Images ne s'affichent pas**
- Vérifiez que les images sont dans `/public/`
- Utilisez des chemins absolus : `/image.jpg` pas `./image.jpg`

**WhatsApp ne fonctionne pas**
- Vérifiez le format du numéro (sans +, sans espaces)
- Testez le lien : `https://wa.me/VOTRE_NUMERO`

## 💡 Conseils

1. **Testez localement** : `npm run dev` avant de build
2. **Optimisez les images** : Utilisez TinyPNG ou Squoosh
3. **Gardez le contenu à jour** : Mettez à jour régulièrement vos projets
4. **Sauvegardez** : Utilisez Git pour versionner vos modifications

## 📞 Support

Pour toute question sur la personnalisation :
- Consultez la documentation React : https://react.dev
- Documentation Tailwind : https://tailwindcss.com
- Documentation Framer Motion : https://www.framer.com/motion

---

**Bon développement ! 🚀**
