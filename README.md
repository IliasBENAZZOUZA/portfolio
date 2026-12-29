# Portfolio Ilias Benazzouza

Version autonome en HTML, CSS et JavaScript, avec les visuels et polices locaux.
Aucune installation de Node.js, React ou Next.js n’est nécessaire.

## Ouvrir le site

Ouvrez `index.html` dans votre navigateur. Gardez tous les fichiers et le dossier
`assets` ensemble.

Pour utiliser un serveur local, ouvrez un terminal dans ce dossier puis lancez
la commande suivante si Python est installé.

```sh
python -m http.server 8000
```

Ouvrez ensuite http://localhost:8000.

## Contenu

- `index.html` — Accueil
- `about.html` — À propos
- `skills.html` — Compétences
- `projects.html` — Projets
- `flash-driver.html`, `rowa.html`, `tintly.html` — Études de cas
- `journey.html` — Parcours
- `contact.html` — Contact
- `assets/css` — Styles et animations
- `assets/js` — Interactions, thème et données
- `assets/images`, `assets/fonts`, `assets/files` — Médias locaux et CV

Le formulaire prépare un brouillon dans la messagerie de l’utilisateur. Il
n’envoie aucun message depuis le site et ne nécessite aucun serveur.
Les animations respectent la préférence système de mouvement réduit.

Les effets supplémentaires se trouvent dans `assets/css/motion.css` et
`assets/js/motion.js`. Ils comprennent le halo du portrait, les interactions
au survol, les transitions et les apparitions au défilement.

## Publication

Téléversez le contenu de ce dossier sur un hébergement de sites statiques.
Le fichier d’entrée est `index.html`. Les liens vers les autres pages sont relatifs.
