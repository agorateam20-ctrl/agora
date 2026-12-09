# 👨‍💻 Guide du Développeur

## 🎨 Palette de Couleurs

Utilisez toujours ces codes couleurs pour maintenir la cohérence :

```tsx
// Arrière-plans
bg-[#0D0D0D]    // Noir profond (fond principal)
bg-[#2C2C2C]    // Gris anthracite (cartes)

// Texte
text-[#F8F8F8]  // Blanc cassé (texte principal)
text-[#D4AF37]  // Or (titres, accents)
text-gray-300   // Gris clair (texte secondaire)
text-gray-400   // Gris moyen (metadata)

// Bordures
border-[#D4AF37]      // Or plein
border-[#D4AF37]/20   // Or 20% opacité
border-[#D4AF37]/30   // Or 30% opacité
border-[#D4AF37]/50   // Or 50% opacité

// Dégradés
from-[#D4AF37] to-yellow-600  // Dégradé or standard
from-amber-600 to-yellow-700  // Dégradé ambre
```

## 🧩 Structure des Composants

### Anatomie d'un Composant

```tsx
import { motion } from 'framer-motion';
import { FaIcon } from 'react-icons/fa';

const MonComposant = () => {
  return (
    <section id="mon-id" className="py-20 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header de section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-[#D4AF37] mb-4">
            Mon Titre
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#D4AF37] to-yellow-600 mx-auto mb-4"></div>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Description
          </p>
        </motion.div>

        {/* Contenu */}
        {/* ... */}
        
      </div>
    </section>
  );
};

export default MonComposant;
```

## 🎬 Animations Framer Motion

### Fade In (Standard)
```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
>
  {/* Contenu */}
</motion.div>
```

### Slide from Left
```tsx
<motion.div
  initial={{ opacity: 0, x: -50 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
>
  {/* Contenu */}
</motion.div>
```

### Scale Animation
```tsx
<motion.div
  initial={{ opacity: 0, scale: 0.9 }}
  whileInView={{ opacity: 1, scale: 1 }}
  viewport={{ once: true }}
  transition={{ delay: 0.1 }}
>
  {/* Contenu */}
</motion.div>
```

### Stagger Children
```tsx
// Parent
<div className="grid md:grid-cols-3 gap-8">
  {items.map((item, index) => (
    <motion.div
      key={index}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}  // Délai progressif
    >
      {/* Contenu */}
    </motion.div>
  ))}
</div>
```

## 🎯 Patterns Communs

### Bouton Primaire
```tsx
<button className="bg-gradient-to-r from-[#D4AF37] to-yellow-600 text-[#0D0D0D] px-8 py-4 rounded-lg font-bold hover:from-yellow-600 hover:to-[#D4AF37] transition-all transform hover:scale-105 shadow-xl">
  Texte du Bouton
</button>
```

### Bouton Secondaire
```tsx
<button className="border-2 border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0D0D0D] px-8 py-4 rounded-lg font-bold transition-all">
  Texte du Bouton
</button>
```

### Carte Interactive
```tsx
<div className="bg-[#2C2C2C] rounded-lg border border-[#D4AF37]/20 hover:border-[#D4AF37] p-6 transition-all transform hover:-translate-y-2 group">
  {/* Contenu */}
</div>
```

### Header de Carte
```tsx
<div className="bg-gradient-to-r from-[#D4AF37] to-yellow-600 text-[#0D0D0D] p-6 rounded-t-lg">
  {/* Contenu */}
</div>
```

### Barre de Progression
```tsx
<div className="w-full bg-[#0D0D0D] rounded-full h-2">
  <motion.div
    initial={{ width: 0 }}
    whileInView={{ width: `${percentage}%` }}
    viewport={{ once: true }}
    transition={{ duration: 1, delay: 0.5 }}
    className="bg-gradient-to-r from-[#D4AF37] to-yellow-600 h-2 rounded-full"
  />
</div>
```

## 📱 Responsive Design

### Breakpoints Tailwind
```tsx
// Mobile first
className="text-sm md:text-base lg:text-lg"

// Grid responsive
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"

// Padding responsive
className="px-4 sm:px-6 lg:px-8"

// Hidden sur mobile
className="hidden md:block"

// Visible sur mobile uniquement
className="block md:hidden"
```

## 🔧 Utilitaires

### Smooth Scroll vers Section
```tsx
const scrollToSection = (id: string) => {
  const element = document.querySelector(id);
  element?.scrollIntoView({ behavior: 'smooth' });
};

// Utilisation
<button onClick={() => scrollToSection('#contact')}>
  Contactez-moi
</button>
```

### Téléchargement de Fichier
```tsx
const downloadFile = (fileName: string) => {
  const link = document.createElement('a');
  link.href = `/${fileName}`;
  link.download = fileName;
  link.click();
};
```

## 🎨 Classes Personnalisées

### Effet Glow Or
```css
.gold-glow {
  box-shadow: 0 0 20px rgba(212, 175, 55, 0.3);
}

.gold-glow:hover {
  box-shadow: 0 0 30px rgba(212, 175, 55, 0.5);
}
```

Utilisation :
```tsx
<div className="gold-glow">
  {/* Contenu */}
</div>
```

## 📦 Ajout d'un Nouveau Composant

1. **Créer le fichier** dans `src/components/`
```bash
src/components/MonNouveauComposant.tsx
```

2. **Structure de base**
```tsx
import { motion } from 'framer-motion';

const MonNouveauComposant = () => {
  return (
    <section id="mon-composant" className="py-20 bg-[#0D0D0D]">
      {/* Contenu */}
    </section>
  );
};

export default MonNouveauComposant;
```

3. **Importer dans App.tsx**
```tsx
import MonNouveauComposant from './components/MonNouveauComposant';

// Dans le JSX
<MonNouveauComposant />
```

4. **Ajouter au menu** (si nécessaire)
```tsx
// Dans Navbar.tsx
const navLinks = [
  // ...autres liens
  { name: 'Mon Composant', href: '#mon-composant' },
];
```

## 🐛 Débogage

### Vérifier le build
```bash
npm run build
```

### Problèmes courants

**Animations ne fonctionnent pas :**
- Vérifier que `framer-motion` est importé
- Utiliser `viewport={{ once: true }}`

**Couleurs incorrectes :**
- Utiliser `bg-[#0D0D0D]` avec crochets pour les codes hex custom
- Vérifier les opacités avec `/20`, `/30`, etc.

**Scroll ne fonctionne pas :**
- Vérifier que l'ID de la section correspond
- Utiliser `#` devant l'ID

## 📝 Conventions de Code

### Nommage
- Composants : PascalCase (`MonComposant`)
- Fichiers : PascalCase (`MonComposant.tsx`)
- Variables : camelCase (`maVariable`)
- Constantes : UPPER_CASE (`MA_CONSTANTE`)

### Organisation
```
src/
├── components/      # Tous les composants React
├── data/           # Données statiques, configurations
├── utils/          # Fonctions utilitaires
├── App.tsx         # Composant principal
├── main.tsx        # Point d'entrée
└── index.css       # Styles globaux
```

## 🚀 Performance

### Optimisations appliquées
- ✅ Lazy loading des images
- ✅ Animations `once: true` pour éviter re-renders
- ✅ Utilisation de `transform` pour animations GPU
- ✅ Dégradés en CSS (pas d'images)

### Best Practices
- Éviter les re-renders inutiles
- Utiliser `React.memo()` si nécessaire
- Optimiser les images (< 500KB)
- Minifier le CSS et JS (fait par Vite)

---

**Note :** Ce guide est un document vivant. Mettez-le à jour lors de l'ajout de nouveaux patterns ou conventions.
