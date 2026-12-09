# 🎨 Palette de Couleurs - Luxe & Autorité

## Couleurs Principales

### Noir Profond
- **Hex:** `#0D0D0D`
- **Usage:** Fond principal, arrière-plans
- **Tailwind:** `bg-[#0D0D0D]`

### Gris Anthracite
- **Hex:** `#2C2C2C`
- **Usage:** Cartes, sections secondaires, éléments interactifs
- **Tailwind:** `bg-[#2C2C2C]`

### Or (Accent Principal)
- **Hex:** `#D4AF37`
- **Usage:** Titres, boutons primaires, accents, liens actifs
- **Tailwind:** `text-[#D4AF37]`, `bg-[#D4AF37]`, `border-[#D4AF37]`

### Blanc Cassé
- **Hex:** `#F8F8F8`
- **Usage:** Texte principal, contenu
- **Tailwind:** `text-[#F8F8F8]`

## Couleurs Secondaires

### Jaune Or (Dégradés)
- **Hex:** `#EAB308` (yellow-600)
- **Usage:** Dégradés avec l'or
- **Exemple:** `bg-gradient-to-r from-[#D4AF37] to-yellow-600`

### Gris Clair
- **Hex:** `#9CA3AF` (gray-400)
- **Usage:** Texte secondaire, placeholders
- **Tailwind:** `text-gray-400`

### Gris Moyen
- **Hex:** `#6B7280` (gray-500)
- **Usage:** Texte désactivé, bordures subtiles
- **Tailwind:** `text-gray-500`

## Exemples d'Utilisation

### Boutons Primaires
```tsx
className="bg-gradient-to-r from-[#D4AF37] to-yellow-600 text-[#0D0D0D] hover:from-yellow-600 hover:to-[#D4AF37]"
```

### Boutons Secondaires
```tsx
className="border-2 border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0D0D0D]"
```

### Cartes
```tsx
className="bg-[#2C2C2C] border border-[#D4AF37]/20 hover:border-[#D4AF37]"
```

### Titres
```tsx
className="text-[#D4AF37] font-bold"
```

### Sections
```tsx
// Section sombre
className="bg-[#0D0D0D] text-[#F8F8F8]"

// Section claire
className="bg-[#2C2C2C] text-[#F8F8F8]"
```

## Dégradés Recommandés

### Or Principal
```css
background: linear-gradient(to right, #D4AF37, #EAB308);
```

### Or vers Ambre
```css
background: linear-gradient(to right, #D4AF37, #F59E0B);
```

### Or Vertical
```css
background: linear-gradient(to bottom, #D4AF37, #B8941F);
```

## États Interactifs

### Hover sur Or
- Normal: `#D4AF37`
- Hover: `#E5C158` (plus clair)

### Active
- Active: `#B8941F` (plus foncé)

### Focus
```css
focus:ring-2 focus:ring-[#D4AF37]
```

## Opacités

### Bordures Subtiles
- `border-[#D4AF37]/20` - Très subtil
- `border-[#D4AF37]/30` - Subtil
- `border-[#D4AF37]/50` - Moyen
- `border-[#D4AF37]` - Pleine intensité

### Arrière-plans
- `bg-[#D4AF37]/5` - Très léger
- `bg-[#D4AF37]/10` - Léger
- `bg-[#D4AF37]/20` - Moyen
- `bg-[#D4AF37]` - Plein

## Scrollbar Personnalisée

```css
::-webkit-scrollbar {
  width: 12px;
}

::-webkit-scrollbar-track {
  background: #0D0D0D;
  border-left: 1px solid #D4AF37;
}

::-webkit-scrollbar-thumb {
  background: linear-gradient(to bottom, #D4AF37, #B8941F);
  border-radius: 6px;
}

::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(to bottom, #E5C158, #D4AF37);
}
```

## Sélection de Texte

```css
::selection {
  background-color: #D4AF37;
  color: #0D0D0D;
}
```

## Hiérarchie des Couleurs

1. **Or (#D4AF37)** - Éléments les plus importants (CTA, titres principaux)
2. **Blanc cassé (#F8F8F8)** - Texte principal, contenu
3. **Gris anthracite (#2C2C2C)** - Conteneurs, cartes
4. **Noir profond (#0D0D0D)** - Arrière-plans
5. **Gris clair** - Texte secondaire, metadata

## Contraste et Accessibilité

- ✅ Or sur Noir : Excellent contraste
- ✅ Blanc cassé sur Noir : Excellent contraste
- ✅ Or sur Gris anthracite : Bon contraste
- ✅ Blanc cassé sur Gris anthracite : Bon contraste
- ⚠️ Éviter : Or sur Blanc cassé (contraste insuffisant)
- ⚠️ Éviter : Gris clair sur Gris anthracite (faible contraste)

## Thème Émotionnel

Cette palette évoque :
- 🏆 **Prestige** - L'or symbolise l'excellence
- 💼 **Professionnalisme** - Le noir profond inspire sérieux et autorité
- ⚖️ **Confiance** - Les tons sobres rassurent
- 💎 **Luxe** - L'ensemble crée une impression haut de gamme
- 🎯 **Modernité** - Le minimalisme élégant est contemporain

---

**Note:** Cette palette a été conçue spécifiquement pour le portfolio juridique de Régis Nelson ZANNOU, reflétant l'excellence et l'autorité dans le domaine du droit des affaires.
