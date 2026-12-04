# Portfolio OnejeysirDev : Jeyson Udalric

Portfolio personnel en HTML, CSS et JavaScript pur (aucune étape de build). Design d'origine conservé : thème sombre / clair, vert `#78cc6d`, menu latéral, carte profil.

## 1. Lancer le projet

1. Ouvrir le dossier `portfolio-onejeysirdev` dans VS Code.
2. Clic droit sur `index.html` → **Open with Live Server** (ou double-clic sur `index.html` : ça marche aussi, tous les chemins sont relatifs et il n'y a pas de modules ES).

Aucune installation. Une connexion Internet est nécessaire pour les bibliothèques chargées par CDN (versions fixées) : Font Awesome 6.7.2, Swiper 14.0.1, police Poppins.

## 2. Structure

```
portfolio-onejeysirdev/
├── index.html                  Page unique (toutes les sections)
├── README.md
├── .gitignore
├── assets/
│   ├── cv/CV_FOKOU_JEYSON_UDALRIC.pdf
│   └── images/                 profile.png, favicon.svg, images des services / projets / client
├── styles/
│   ├── base.css                Variables (thèmes sombre / clair), reset, utilitaires
│   ├── layout.css              Mise en page : colonne gauche fixe, menu, carte profil, mode mobile
│   ├── sections.css            About, Skills, Services, Pricing, Projects, Resume, Testimonials, Contact, lightbox
│   └── contact-form.css        Formulaire de contact
├── scripts/
│   ├── theme.js                Bouton sombre / clair
│   ├── typing-effect.js        Texte tapé « Hello, I'm ... »
│   ├── navigation.js           Défilement fluide + lien actif vert (IntersectionObserver)
│   ├── project-filter.js       Filtres de projets
│   ├── project-lightbox.js     Aperçu agrandi des projets
│   ├── testimonials-slider.js  Slider Swiper
│   └── contact-form.js         Validation + interface du formulaire
├── services/
│   └── contact.service.js      Envoi réel du message (API EmailJS)
└── config/
    └── emailjs.config.js       Identifiants EmailJS PUBLICS (à remplir)
```

## 3. Configurer le formulaire de contact (obligatoire pour recevoir les messages)

> **État actuel : le formulaire est branché mais pas encore configuré.** Tant que `config/emailjs.config.js` contient les valeurs `YOUR_...`, le formulaire affiche « the contact form is not set up yet, so your message was NOT sent » avec ton adresse e-mail en lien. Il ne prétend jamais avoir envoyé un message.

### Pourquoi EmailJS

Le projet est un site statique, sans backend. EmailJS envoie l'e-mail depuis le navigateur **sans aucun mot de passe côté site** : seules trois valeurs *publiques* sont dans le code (clé publique, ID du service, ID du modèle). Elles ne permettent ni de lire ta boîte Gmail ni de changer le destinataire, qui est fixé dans le modèle EmailJS. (Si tu héberges un jour un serveur Node, on pourra remplacer `services/contact.service.js` par un appel à un backend Nodemailer : l'interface n'aura pas à changer.)

### Étapes

1. Créer un compte gratuit sur [emailjs.com](https://www.emailjs.com).
2. **Email Services → Add New Service → Gmail**, connecter `jeysonudalric150@gmail.com`. Noter le **Service ID**.
3. **Email Templates → Create New Template**, puis renseigner :

   | Champ du modèle | Valeur |
   | --- | --- |
   | To Email | `jeysonudalric150@gmail.com` (fixe) |
   | From Name | `{{from_name}}` |
   | Reply To | `{{reply_to}}` |
   | Subject | `[Portfolio] {{subject}}` |
   | Content | voir ci-dessous |

   Contenu suggéré :

   ```
   Nouveau message depuis le portfolio

   Nom : {{from_name}}
   E-mail : {{from_email}}
   Sujet : {{subject}}
   Page : {{sent_from}}

   Message :
   {{message}}
   ```

   Variables envoyées par le site : `from_name`, `from_email`, `reply_to`, `subject`, `message`, `sent_from`. Noter le **Template ID**.
4. **Account → General** : copier la **Public Key**. (Ne JAMAIS utiliser la *Private Key* dans ce projet.)
5. Ouvrir `config/emailjs.config.js` et remplacer les trois valeurs :

   ```js
   window.PORTFOLIO_CONFIG = {
     emailjs: {
       publicKey: "ta_public_key",
       serviceId: "service_xxxxxxx",
       templateId: "template_xxxxxxx",
     },
   };
   ```
6. Tester : envoyer un message depuis le site, puis vérifier la boîte de réception **et le dossier Spam** de `jeysonudalric150@gmail.com`.

### Sécurité et anti-spam

Déjà en place dans le code :

- champ piège invisible (honeypot) : un robot qui le remplit n'envoie rien ;
- délai minimum de 3 s entre le chargement de la page et l'envoi ;
- pause de 60 s entre deux messages envoyés depuis le même navigateur ;
- un seul envoi à la fois (bouton désactivé pendant l'envoi) ;
- validation (nom, e-mail, sujet, message de 20 à 2000 caractères) et nettoyage des caractères de contrôle ;
- aucune donnée secrète, destinataire fixé dans le modèle EmailJS, jamais dans le code.

À activer toi-même sur le tableau de bord EmailJS, car la protection côté navigateur seule ne suffit pas contre un robot qui appellerait l'API directement :

- **Domaines autorisés** : [dashboard.emailjs.com/admin/account/security](https://dashboard.emailjs.com/admin/account/security), section *Domains*, au format `https://ton-domaine.com`. EmailJS vérifie l'en-tête d'origine des requêtes. Pendant les tests en local, ajoute aussi l'adresse de Live Server (par exemple `http://127.0.0.1:5500`) ou laisse la liste vide le temps des essais.
- **reCAPTCHA** (facultatif) : EmailJS le propose, à activer côté développeur (voir leur guide « Adding CAPTCHA verification »).
- EmailJS applique par ailleurs des limites de débit par IP, et le plan gratuit a un quota mensuel d'e-mails (voir [emailjs.com/pricing](https://www.emailjs.com/pricing)).

### Si l'envoi échoue

Le formulaire affiche un message adapté et écrit le détail dans la console du navigateur (F12) :

| Message affiché | Cause probable |
| --- | --- |
| « not set up yet… NOT sent » | `config/emailjs.config.js` contient encore `YOUR_...` |
| « could not be sent… » | Identifiants faux, modèle ou service introuvable, domaine non autorisé (voir la console) |
| « Too many requests » | Trop d'envois rapprochés |
| « temporarily unavailable » | Panne côté EmailJS |
| « check your connection » | Pas de réseau ou délai de 15 s dépassé |

## 4. Personnaliser

- **LinkedIn / Discord** : aucune URL n'avait été fournie, donc ces deux icônes sont en commentaire dans `index.html` (bloc `Réseaux sociaux`). Renseigne l'URL et décommente.
- **Témoignages, projets, chiffres** : voir la section 6, ce sont encore des contenus provisoires.
- **Seuil mobile / ordinateur** : 1024 px de large et 500 px de haut. S'il change, modifier à la fois `styles/layout.css` (premières `@media`) et la constante `DESKTOP_QUERY` de `scripts/navigation.js`.
- **Sujet pré-rempli** : les boutons « Get Started » et « Order Now » portent un attribut `data-subject="..."` qui remplit le champ Sujet du formulaire.

## 5. Compte rendu des modifications

### Responsive
- L'original forçait une colonne de 425 px + le contenu, ce qui débordait sur mobile (page de 445 px sur un écran de 390 px). Désormais aucun débordement de 320 px à 3440 px, mesuré dans un vrai navigateur.
- **Ordinateur** (≥ 1024 px de large et ≥ 500 px de haut) : colonne gauche fixe, colonne droite qui défile seule. La carte profil s'étire à la hauteur de l'écran, et se compacte sur les écrans bas.
- **Tablette** : tout est empilé, la carte profil passe en disposition horizontale.
- **Mobile** : menu transformé en barre fixée en bas de l'écran (zone de sécurité iPhone incluse), bouton thème flottant en haut à droite, statistiques sur 3 colonnes, champs de formulaire en 16 px (pas de zoom automatique sur iOS).
- **Grandes largeurs** : conteneur élargi à 1560 px (≥ 1700 px) puis 1880 px (≥ 2200 px).
- Les grilles (compétences, services, tarifs, projets, résumé, contacts) s'adaptent seules au nombre de colonnes possible ; les grilles de 4 cartes restent en 2 × 2.

### Navigation
- **Lien actif vert** : fond vert et icône sombre (même convention que le filtre de projets actif), `aria-current` pour les lecteurs d'écran. Un seul lien actif à la fois.
- Détecté par `IntersectionObserver` pendant le défilement manuel, immédiat au clic, correct tout en haut (About) et tout en bas (Contact).
- **Clic** : sur ordinateur, seule la colonne de droite défile en douceur (la fenêtre ne bouge pas, la colonne gauche reste fixe) ; sur mobile, c'est la page. Respect de « réduire les animations ».
- Tous les boutons d'ancre (Contact Me, Let's get started, Get Started, Order Now) passent par ce mécanisme.

### Formulaire de contact
- Nouveau formulaire : nom, e-mail, sujet, message, avec validation, messages d'erreur compréhensibles, compteur de caractères, indicateur de chargement, confirmation, gestion des erreurs, protection anti-doubles envois, anti-spam (voir section 3).
- Envoi réel via EmailJS (à configurer, section 3). Téléphone en lien `tel:`, e-mail en lien `mailto:`.

### Boutons et liens
- Les 19 liens `href="#"` sans effet sont maintenant fonctionnels : GitHub (`https://github.com/Onejeysir`), WhatsApp (`https://wa.me/237654133947`), Contact Me, Get Started / Order Now (vers le formulaire, sujet pré-rempli), cartes projets (aperçu agrandi avec Échap / ✕ pour fermer).

### Bugs corrigés
- Chemins absolus `/Css/...` et `/Images/...` mélangés à des chemins relatifs : tout est relatif.
- `font-family: 1.03rem` (déclaration invalide) devenue `font-size`.
- Le filtre de projets passait les cartes en `display: block` et cassait leur mise en page ; il utilise désormais `hidden`.
- Si Swiper ne chargeait pas, tout le script suivant (thème) plantait ; chaque fonctionnalité est maintenant isolée.
- Flash de thème au chargement supprimé (thème appliqué dans le `<head>`).
- Slider de témoignages : le défilement automatique est coupé pour les personnes qui ont demandé « réduire les animations », et le slider revient au premier avis en fin de course.
- E-mail affiché en majuscules ; icône du téléphone remplacée (carnet d'adresses → téléphone).
- Erreur 404 du favicon dans la console : favicon ajouté.
- HTML invalide (`<p>` directement dans `<ul>`, deux `<h1>`, titres qui sautent un niveau) corrigé ; le fichier passe `html-validate`.
- Fautes corrigées : « Developpement », « ans » (pour « and »), « pofessionnal », « functionnality », « porfolio », « Oridnary », « adminsitration », « learnig », « academie », « wordwide », etc. `bg-gredient` devient `bg-gradient`.

### Expérience utilisateur et accessibilité
- Contraste du mode clair : le vert `#78cc6d` en texte sur le fond clair `#ebebeb` était à 1,65:1 ; il passe à 5,2:1 avec un vert plus foncé utilisé uniquement pour le texte et les icônes en mode clair. Les badges verts gardent un texte sombre lisible dans les deux thèmes. Le mode sombre est visuellement inchangé.
- Focus clavier visible, lien « Skip to content », libellés accessibles sur tous les boutons icônes, barres de compétences avec `role="progressbar"`, textes alternatifs des images, effets de survol limités aux appareils qui savent survoler.

### Performance
- Polices Montserrat et Dancing Script chargées mais jamais utilisées : retirées. Font Awesome 6.0.0-beta3 passé en 6.7.2. Images en chargement différé avec dimensions déclarées. Avatar client réduit de ~38 Ko à 3,5 Ko. Scripts en `defer`. Aucun `!important` hors réduction des animations.

## 6. Points à vérifier de ton côté (contenu)

Je n'ai inventé aucune donnée ; ces éléments viennent de ta version et sont à revoir avant une mise en ligne :

1. **Témoignages** : texte « Lorem ipsum », même client (« Ahmed Noubissie ») répété 5 fois, photo de stock. La phrase « More than 200+ complete trusted us worldwide » contredit les « 5 Completed Projects » plus haut. À remplacer par de vrais avis, ou à retirer.
2. **Résumé** : l'expérience « Academic Intern – Mentalist Agency » était écrite 3 fois, alors que ton CV n'en mentionne qu'une ; j'ai gardé une seule entrée.
3. **Établissement** : le site dit « ENSPD » et « HND », ton CV dit « IUT de Douala ». À harmoniser.
4. **Compétences** : « Java 50 % » n'apparaît pas dans ton CV.
5. **Projets** : les cartes ouvrent un aperçu de l'image. Si tu as des liens GitHub ou de démo, on peut les ajouter.
6. **Photo de profil** : `profile.png` fait 218 × 250 px, elle est floue sur grand écran. Une version d'au moins 700 px de large serait nette.
7. **Images non reprises** (non utilisées par la page, donc non incluses) : `Business1.jpg`, `ordi3.jpg`, `code.jpg`, `Ordi1.avif`, `client2.jpg`, `client3.jpg`. Elles restent dans ton dossier d'origine.
8. **Renommage des images** : `Ordi2.avif` → `service-website.avif`, `Business2.jpg` → `business-website.jpg`, `Figma App.jpg` → `figma-app.jpg`, `DataBase.jpg` → `analytics-dashboard.jpg`, `Dashboard.jpg` → `dashboard.jpg`, `Client1.jpg` → `client-1.jpg`.

## 7. Tests effectués

130 vérifications automatiques dans Chromium (CDN remplacés par des copies locales) : 8 liens de menu sur ordinateur et sur 4 tailles de mobile, lien vert correct au clic / au défilement manuel / à la molette / en haut / en bas, colonne gauche immobile, redimensionnement en direct, 15 tailles d'écran de 320 × 640 à 3440 × 1440 sans débordement, console sans erreur, images chargées, tous les chemins locaux (CSS, JS, images, CV) en 200, liens `tel:` / `mailto:`, contrastes des deux thèmes, clavier, filtres, lightbox, formulaire (validation, chargement, double clic, succès, erreurs 400 / 429 / 500 / réseau, honeypot, envoi trop rapide, pause de 60 s).

**Non vérifié : la réception réelle d'un e-mail.** Elle exige tes identifiants EmailJS, que je n'ai pas. L'envoi a été testé contre une réponse simulée de l'API EmailJS (format de requête conforme à leur documentation), pas contre le vrai service. Fais un envoi de test après la configuration de la section 3.
