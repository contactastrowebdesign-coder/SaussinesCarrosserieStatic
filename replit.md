# Carrosserie Saussines - Site Vitrine Premium

## Overview
Site vitrine statique premium pour un garage de carrosserie situé à Saussines, près de Montpellier. Design sombre et élégant inspiré du template "Excellence Automobile" avec accents rouges subtils.

## Project Architecture

### Structure des fichiers
```
/
├── index.html              # Page principale du site
├── assets/
│   ├── css/
│   │   └── style.css      # Styles CSS (thème sombre premium)
│   ├── js/
│   │   └── main.js        # Scripts JavaScript (navigation, animations)
│   └── img/
│       └── garage-hero.png # Image de fond hero (garage luxe)
└── replit.md              # Documentation du projet
```

### Technologies utilisées
- HTML5 pur (sémantique)
- CSS3 pur (variables CSS, Flexbox, Grid, animations)
- JavaScript Vanilla (ES6+)
- Google Fonts (Playfair Display, Inter)

### Design & Palette
- **Thème**: Sombre / Premium / Luxe
- **Couleurs principales**:
  - Fond principal: #0a0a0a (noir profond)
  - Fond secondaire: #111111
  - Fond tertiaire: #1a1a1a
  - Bordures: #222222
  - Accent rouge: #c41e3a (crimson subtil)
- **Typographies**:
  - Titres: Playfair Display (serif élégant)
  - Corps: Inter (sans-serif moderne)

## Sections du site
1. **Hero** - "Excellence Automobile" avec image garage en fond, badge, CTA
2. **Expertise** - 3 cartes (Carrosserie & Peinture, Mécanique, Entretien)
3. **Expert Agréé Assurances** - Logos assurances + citation
4. **Tarifs Transparents** - Tableau de prix clair
5. **Technologie** - Équipements + statistiques (+20 ans, 2000+, 98%)
6. **Excellence** - 4 cards (Proximité, Prix, Garantie, Rapidité)
7. **Contact** - Horaires + coordonnées + formulaire
8. **Footer** - Logo + liens + réseaux sociaux

## Fonctionnalités JavaScript
- Navigation burger responsive pour mobile
- Scroll fluide vers les sections (ancres)
- Animations au scroll (IntersectionObserver)
- Effet header sombre au défilement avec accent rouge
- Validation du formulaire de contact (côté client)
- Messages de feedback thème sombre

## Notes pour le développement futur
- Le formulaire de contact est préparé pour un futur backend (action="#")
- Remplacer le numéro de téléphone fictif (04 67 00 00 00)
- Intégrer un service de formulaire (Formspree, Netlify Forms, etc.)
- Ajouter d'autres images dans assets/img/ (atelier, équipe, réalisations)
- Ajouter une carte Google Maps dans la section contact

## Lancement du site
Le site est servi via Python HTTP Server sur le port 5000.
