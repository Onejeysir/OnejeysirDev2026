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
ation de la section 3.
