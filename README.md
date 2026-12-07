# Concave Gallery

<!-- bloc-github:debut -->
> 📦 **Dépôt GitHub de la collection « De_Folie_De_Pascal »** — fichiers texte uniquement ; les médias restent sur le site.

- 🌐 **Site en ligne** : <https://filedn.eu/llN3kr5vmyEBPIWCwFj3O6h/De_Folie_De_Pascal/index.html>
- 💾 **En local** : copiez le dossier complet (avec les médias) et double-cliquez sur `index.html`.

## 📁 Contenu du dossier

| Dossier | Contenu (premier niveau) |
|---|---|
| racine | HTML : 31 · images : 2 · code : 2 · textes : 1 · sous-dossiers (non versionnés) : 19 |
| `3D_Carrousel_2/` | HTML : 1 · sous-dossiers (non versionnés) : 1 |
| `Circular_Animation_Gallery/` | HTML : 1 · sous-dossiers (non versionnés) : 1 |
| `Circular_Gallery/` | HTML : 1 · sous-dossiers (non versionnés) : 1 |
| `Direction_Modern_CSS/` | vide |
| `Explode/` | HTML : 1 · sous-dossiers (non versionnés) : 1 |
| `Faux_3D_SVG/` | HTML : 1 · sous-dossiers (non versionnés) : 1 |
| `Flow_Gallerie/` | HTML : 1 · sous-dossiers (non versionnés) : 1 |
| `Hologram_Effect/` | HTML : 1 · sous-dossiers (non versionnés) : 1 |
| `images/` | images : 24 |
| `Infinite_Drift_8_Bande/` | HTML : 1 · sous-dossiers (non versionnés) : 1 |
| `Infinite_Drift_8_Bande_Suite/` | HTML : 1 · sous-dossiers (non versionnés) : 1 |
| `Infinite_Parallax_Gallery/` | HTML : 1 · sous-dossiers (non versionnés) : 2 |
| `Menu_Pure_Css/` | HTML : 1 · sous-dossiers (non versionnés) : 1 |
| `Morph_Gallery/` | HTML : 1 · sous-dossiers (non versionnés) : 1 |
| `musique/` | audio : 7 |
| `Orbs/` | HTML : 1 · sous-dossiers (non versionnés) : 1 |
| `Proximity_Orbit/` | HTML : 1 · sous-dossiers (non versionnés) : 1 |
| `site_assets/` | images : 2 · code : 6 · sous-dossiers (non versionnés) : 1 |
| `Vertical_Auto_Slider_Up_3D/` | HTML : 1 · sous-dossiers (non versionnés) : 1 |

## 🚫 Ce que ce dépôt GitHub contient (et ne contient pas)

- Seuls les **fichiers texte** (HTML, CSS, JS, JSON, Markdown, TXT, scripts) de la racine et des sous-dossiers directs sont versionnés, 10 Mo maximum par fichier.
- **Ne sont pas versionnés** : images, audio, vidéos, polices, curseurs, PDF et ebooks, archives, exécutables, ainsi que tous les sous-dossiers de 2e niveau et plus.
- Un clone du dépôt ne contient donc pas les médias : la consultation complète se fait en ligne ou avec une copie locale du dossier.
<!-- bloc-github:fin -->


Site local cree dans le dossier :

```text
Folie_De_Pascal\
```

Ce dossier contient une collection de pages HTML animees et une page d'accueil principale qui sert de galerie.

Le site est prevu pour fonctionner directement en local avec un navigateur, sans serveur web obligatoire.

## Demarrage

Ouvrir ce fichier dans le navigateur :

```text
index.html   (a la racine du dossier)
```

La page d'accueil affiche les miniatures animees des pages HTML disponibles. Chaque carte ouvre la page correspondante.

## Fonctionnalites principales

- Page d'accueil principale : `index.html`
- Galerie responsive avec miniatures sous forme de cartes
- Apercu anime de chaque page avec `iframe`
- Filtres automatiques : `Tout`, `Animations`, `Galeries`, `3D`, `Texte`
- Bouton musique avec lecture aleatoire depuis le dossier `musique`
- Bouton `Accueil` ajoute sur chaque page secondaire
- Menu social integre
- Transitions et effets au survol
- Fichiers globaux copies en local dans `site_assets`
- Documentation locale : `README_LOCAL.txt` et `README.md`

## Structure importante

```text
Concave_Gallery/
  index.html
  site-local.css
  site-local.js
  README.md
  README_LOCAL.txt
  site_assets/
  musique/
  images/
  Circular_Animation_Gallery/
  Circular_Gallery/
  Explode/
  Faux_3D_SVG/
  Flow_Gallerie/
  Hologram_Effect/
  Infinite_Drift_8_Bande/
  Infinite_Drift_8_Bande_Suite/
  Infinite_Parallax_Gallery/
  Menu_Pure_Css/
  Morph_Gallery/
  Orbs/
  Proximity_Orbit/
  Vertical_Auto_Slider_Up_3D/
```

## Fichiers crees pour le site

### `index.html`

Page d'accueil principale du site.

Elle contient :

- le titre du site ;
- les filtres de navigation ;
- le bouton musique ;
- les cartes vers les pages HTML ;
- les apercus miniatures animes ;
- le menu social ;
- les liens vers les styles et scripts locaux.

### `site-local.css`

Feuille de style locale ajoutee pour l'interface commune.

Elle gere :

- l'apparence de la page d'accueil ;
- la grille responsive ;
- les cartes ;
- les animations d'apparition ;
- le bouton `Accueil` ;
- le menu social ;
- le mode apercu utilise dans les miniatures.

### `site-local.js`

Script local ajoute pour les comportements communs.

Il gere :

- les filtres de la galerie ;
- le bouton musique ;
- la lecture aleatoire des MP3 ;
- la tentative d'autoplay ;
- le mode `preview=1` pour masquer les controles communs dans les miniatures ;
- une transition simple lors des changements de page.

### `site_assets/`

Dossier de dependances locales.

Il contient les copies locales des fichiers demandes dans le prompt :

```text
site_assets/favicondepascal.png
site_assets/favicondepascal.ico
site_assets/style.css
site_assets/script.js
site_assets/menu.js
site_assets/basedusite.css
site_assets/couleurs.js
```

Il contient aussi des dependances localisees qui evitaient des appels externes :

```text
site_assets/three-r128.min.js
site_assets/fontawesome-6.4.0/all.min.css
site_assets/fontawesome-6.4.0/webfonts/
```

## Musique

Le dossier `musique` contient 7 fichiers MP3 :

```text
Musique00.mp3
Musique01.mp3
Musique02.mp3
Musique03.mp3
Musique04.mp3
Musique05.mp3
Musique06.mp3
```

La page d'accueil tente de lancer une musique aleatoire automatiquement.

Important : les navigateurs bloquent souvent la lecture automatique avec son. Si la musique ne demarre pas seule, cliquer sur le bouton `Musique`.

Quand une piste se termine, une autre piste est choisie aleatoirement.

## Pages listees dans l'accueil

L'accueil liste 35 pages secondaires :

```text
5 Bands with Opposite Scroll.html
Anchor_Nom_Transitions_CSS.html
ASCII_Radial_Wave_Text_Effect.html
Circular_Animation_Gallery\Circular_Animation_Gallery.html
Circular_Gallery\Circular_Gallery.html
Concave Gallery.html
Concave.html
Couche_Soleil.html
Dark_City_Ambience.html
Direction_Modern_CSS.html
Explode\index.html
Faux_3D_SVG\index.html
Flow_Gallerie\index.html
Hologram_Effect\index.html
Hyper_Scroll.html
Infinite_Drift_8_Bande\Infinite_Drift_8_Bande.html
Infinite_Drift_8_Bande_Suite\index.html
Infinite_Parallax_Gallery\index.html
Kinetic_Sandbox.html
Launch_CTA_Followers.html
Letterfield.html
Liquid_Glass_Pro_Max_Plus.html
Menu_Pure_Css\index.html
Morph_Gallery\Morph_Gallery.html
Orbs\index.html
Pizza.html
Projection_Custom.html
Proximity_Orbit\index.html
Ruban.html
Scramble_Texte_Playground.html
Shape_Wave.html
Submerge.html
Unboxing.html
Vertical_Auto_Slider_Up_3D\index.html
Water_Droplets.html
```

Le fichier `index.html` racine n'est pas compte comme page secondaire, car il sert d'accueil.

## Bouton Accueil

Chaque page secondaire contient un bouton `Accueil`.

Ce bouton renvoie vers :

```text
index.html
```

Pour les pages dans des sous-dossiers, le lien est adapte automatiquement, par exemple :

```text
../index.html
```

## Menu social

Le menu social a ete ajoute dans les pages avec les liens suivants :

```text
Pinterest
Flickr
Tumblr
X
YouTube
```

Ces liens restent externes, car ils pointent vers les reseaux sociaux.

## Code global integre

Les pages contiennent un bloc commun dans le `head` :

- canonical ;
- favicon PNG ;
- favicon ICO ;
- CSS local ;
- JS local ;
- menu local ;
- base CSS locale ;
- script de couleurs ;
- `site-local.css` ;
- `site-local.js`.

Les pages contiennent aussi un bloc commun dans le `body` :

- menu social ;
- `header` ;
- bouton `Accueil`.

Les blocs sont marques dans le code par :

```html
<!-- Site Pascal local links -->
<!-- /Site Pascal local links -->

<!-- Site Pascal shared menu -->
<!-- /Site Pascal shared menu -->
```

Ces marqueurs permettent de retrouver facilement les ajouts.

## Fonctionnement local

Les fichiers suivants ont ete copies en local pour eviter les dependances externes quand c'etait possible :

- fichiers du site Pascal depuis `filedn.eu` ;
- Three.js pour `5 Bands with Opposite Scroll.html` ;
- Font Awesome pour `Concave Gallery.html`.

Les liens sociaux et le lien canonical restent externes volontairement.

## Verification effectuee

Controle effectue dans le navigateur :

- `index.html` charge correctement ;
- 35 cartes sont detectees ;
- le bouton musique est present ;
- le menu social est present ;
- ouverture d'une page secondaire testee ;
- bouton `Accueil` detecte sur la page secondaire ;
- retour vers `index.html` fonctionne ;
- aucune erreur console detectee sur les pages testees.

Pages testees dans le navigateur :

```text
index.html
Water_Droplets.html
5 Bands with Opposite Scroll.html
Infinite_Parallax_Gallery\index.html
```

## Conseils pour ajouter une nouvelle page

Pour ajouter une nouvelle animation :

1. Copier la page HTML dans le dossier.
2. Copier ses images et fichiers utiles dans un dossier local.
3. Eviter les liens vers CDN quand une copie locale est possible.
4. Ajouter le bouton `Accueil` et les blocs communs si besoin.
5. Ajouter une carte correspondante dans `index.html`.
6. Tester la page directement dans le navigateur.
7. Tester le retour vers l'accueil.

## Conseils pour les exports CodePen

Quand un export contient un dossier du type :

```text
Nom_De_La_Page_files
```

Verifier :

- s'il contient les vrais fichiers utiles a l'animation ;
- s'il contient seulement l'interface CodePen ;
- si des images sont appelees depuis Internet ;
- si des bibliotheques externes peuvent etre copiees localement ;
- si la page fonctionne encore quand le dossier `_files` est retire.

Si des images originales sont fournies avec l'export, les mettre de preference dans :

```text
images2
```

Si aucune image originale n'est fournie, utiliser :

```text
images
petite_images
```

## Notes importantes

- Ne pas supprimer les dossiers existants sans verification.
- Ne pas renommer les pages HTML sans mettre a jour `index.html`.
- Ne pas dupliquer plusieurs fois les blocs communs dans une meme page.
- Garder `site-local.css`, `site-local.js` et `site_assets` a la racine.
- Pour une page dans un sous-dossier, les chemins vers la racine doivent commencer par `../`.

## Fichiers a ne pas deplacer

```text
index.html
site-local.css
site-local.js
site_assets/
musique/
README.md
README_LOCAL.txt
```

## Maintenance rapide

Apres modification du site :

1. Ouvrir `index.html`.
2. Verifier que les cartes s'affichent.
3. Cliquer sur plusieurs cartes.
4. Verifier le bouton `Accueil`.
5. Tester le bouton `Musique`.
6. Ouvrir la console du navigateur si une page semble bloquee.
7. Corriger les chemins locaux manquants.

