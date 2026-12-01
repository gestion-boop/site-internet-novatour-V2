# Refonte vitrine NovaTour — v1 (branche `refonte-vitrine-novatour-v1`)

## Ce qui a été fait
- **Menu** : verre dépoli (flou + transparence), hauteur réduite au défilement, barre de progression conservée, bouton permanent « Accéder à la plateforme » (version courte « Plateforme » sur mobile), menu mobile plein écran (cibles 52 px, apparition échelonnée, safe-area iPhone).
- **Accueil** : parallaxe légère (désactivée si « réduire les animations »), bouton « Accéder à la plateforme », « Vous êtes un professionnel ? » conservé, puces *100 % gratuit · Immersion 360° · Aucun téléchargement depuis une boutique d'applications*.
- **Comment ça marche** : 3 cartes sur une ligne (écran ≥ 761 px), cartes compactes empilées sur téléphone ; apparitions gauche / droite / bas avec relief 3D au survol.
- **La plateforme** (nouvelle) : smartphone + tablette avec de vraies captures (accueil NovaTour, visites Jonquières et Le Cosy), 4 temps animés (découverte, navigation 360°, informations, coordonnées/réservation), bouton d'accès.
- **Dernières découvertes** : grille auto-adaptée (auto-fit), cartes de même hauteur, zoom léger, données dynamiques conservées (`/api/latest-places`).
- **Démonstration 360°** (nouvelle) : photo classique ↔ vraie visite (Ariya), lecteur chargé à la demande, plein écran avec zoom avant.
- **Locations saisonnières** : logos Airbnb / Booking / Expedia / Abritel en pastilles lisibles ; « Réservez en toute confiance ».
- **Ils nous font confiance** : bandeaux horizontaux par segment (défilement alterné, pause au survol), relief au survol, logos cliquables vers les fiches, « Tourismes » → « Tourisme ».
- **NovaTour dans votre poche** : smartphone animé, QR code (vérifié : pointe vers https://app.novatour.fr), consignes iOS / Android / ordinateur détectées automatiquement, bouton d'accès.
- **Espace professionnels** : NovaVisio réalise + NovaTour diffuse ; boutons « Découvrir nos offres » / « Être rappelé » conservés. Aucun tarif ni condition modifiés.
- **Technique** : images lourdes converties en WebP (captures, fonds de secours), dimensions et `loading=lazy` / `decoding=async`, préchargement de l'image d'accueil, `theme-color`, `og:locale`, vidéo d'accueil en `preload=metadata`.

## Limites connues (à valider)
- Les données dynamiques (`api.novatour.fr`) n'ont pas pu être testées depuis l'environnement de développement (réseau bloqué) : elles doivent être vérifiées sur l'aperçu.
- La démonstration 360° s'appuie sur le lien public de la visite « Ariya » ; à vérifier sur l'aperçu (chargement du lecteur).
- Le survol (relief) n'existe pas sur écran tactile : prévu, remplacé par l'effet au toucher.

## Checklist de validation
### iPhone (Safari)
- [ ] Menu : flou, bouton « Plateforme », ouverture/fermeture, liens
- [ ] Accueil : vidéo/poster, 3 puces lisibles, deux boutons
- [ ] 3 étapes compactes, sans espace vide
- [ ] Section plateforme : téléphone animé, 4 étapes cliquables
- [ ] Démo 360° : « Lancer la visite », glisser pour tourner, plein écran
- [ ] Dernières découvertes : cartes alignées, liens vers les fiches
- [ ] Locations : 4 logos lisibles
- [ ] Bandeaux partenaires : défilement fluide, tap sur un logo
- [ ] Poche : consignes iOS affichées par défaut, QR ouvre NovaTour
### iPad
- [ ] Étapes sur une ligne, cartes « découvertes » 2 colonnes sans carte isolée
- [ ] Tablette + téléphone visibles, démo 360° plein écran
### Ordinateur
- [ ] Menu compact au défilement, barre de progression
- [ ] Survol : relief des cartes et des logos, pause des bandeaux
- [ ] Consignes « Ordinateur » + QR
### Transversal
- [ ] Aucune barre de défilement horizontale
- [ ] « Réduire les animations » activé : pas de mouvement gênant, contenu visible
- [ ] Android (Chrome) : consignes Android, menu ⋮
