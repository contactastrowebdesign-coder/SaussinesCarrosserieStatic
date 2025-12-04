# Carrosserie Saussines - Site Vitrine

## Overview
Site vitrine statique pour un garage de carrosserie situé à Saussines, près de Montpellier. Le site présente les services du garage (réparation carrosserie, peinture auto, rénovation optiques/jantes) et permet aux clients de contacter le garage via un formulaire ou par téléphone.

## Project Architecture

### Structure des fichiers
```
/
├── index.html              # Page principale du site
├── assets/
│   ├── css/
│   │   └── style.css      # Tous les styles CSS (mobile-first, responsive)
│   ├── js/
│   │   └── main.js        # Scripts JavaScript (navigation, animations)
│   └── img/               # Dossier pour les images (à remplir)
└── replit.md              # Documentation du projet
```

### Technologies utilisées
- HTML5 pur (sémantique)
- CSS3 pur (variables CSS, Flexbox, Grid, animations)
- JavaScript Vanilla (ES6+)
- Google Fonts (Montserrat, Open Sans)

### Contraintes techniques respectées
- Aucun framework ni bundler
- Pas de Node.js requis
- Arborescence stricte conforme aux spécifications
- Design responsive mobile-first
- Palette sobre type garage (bleu foncé #1a365d, gris, accent orange #f6ad55)

## Sections du site
1. **Hero** - Accroche "Carrosserie à Saussines" avec CTA Appeler et Demander un devis
2. **Services** - 6 cartes présentant les services (réparation, peinture, retouches, optiques, jantes, devis)
3. **Pourquoi nous choisir** - 6 arguments de réassurance
4. **Témoignages** - 3 avis clients fictifs
5. **Contact** - Formulaire + coordonnées/horaires + téléphone cliquable
6. **Footer** - Liens rapides + rappel téléphone

## Fonctionnalités JavaScript
- Navigation burger responsive pour mobile
- Scroll fluide vers les sections (ancres)
- Animations au scroll (IntersectionObserver)
- Effet header au défilement
- Validation du formulaire de contact (côté client uniquement)

## Notes pour le développement futur
- Le formulaire de contact est préparé pour un futur backend (action="#")
- Ajouter les vraies images dans assets/img/
- Remplacer le numéro de téléphone fictif (04 67 00 00 00)
- Intégrer un service de formulaire (Formspree, Netlify Forms, etc.)
- Ajouter une carte Google Maps dans la section contact

## Lancement du site
Le site est servi via Python HTTP Server sur le port 5000.
