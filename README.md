# Sunny Studio — site vitrine

Site one-page de **Sunny Studio** (création de contenu & community management, Côte d'Azur).
HTML / CSS / JS vanilla, sans framework. En ligne via GitHub Pages :

👉 **https://chanetzemilie-bit.github.io**

## Structure

```
/
├── index.html          → le contenu du site
├── css/style.css       → tout le design
├── js/main.js          → animations (parallaxe, révélations, menu, formulaire)
├── assets/images/      → tes photos et visuels
└── README.md
```

## Images à ajouter (facultatif, le site tourne déjà sans)

Dépose tes fichiers dans `assets/images/` :

| Fichier               | Sert à…                                             |
|-----------------------|------------------------------------------------------|
| `portrait.jpg`        | Ta photo dans la section « À propos »               |
| `hero-camera.png`     | Boîtier (PNG détouré, fond transparent)             |
| `hero-lens.png`       | Objectif                                             |
| `hero-flash.png`      | Flash                                                |
| `hero-mic.png`        | Micro                                                |
| `share.jpg`           | Image d'aperçu quand on partage le lien (1200×630)  |

En attendant, le hero utilise des silhouettes dessinées et la section « À propos »
affiche tes initiales. Rien n'est cassé si les fichiers manquent.

### Pour utiliser ta vraie photo de portrait
Dans `index.html`, section « À PROPOS », remplace le bloc `<div class="about__portrait">…</div>`
par : `<img src="assets/images/portrait.jpg" alt="Portrait d'Emilie Chanetz" />`

## Mettre le site à jour
Après chaque modification, les changements se publient en envoyant les fichiers sur GitHub.
Claude peut le faire pour toi ; la mise en ligne prend 1 à 2 minutes.
