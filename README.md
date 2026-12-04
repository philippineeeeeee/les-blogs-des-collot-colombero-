# Les blogs des Collot-Colombero

Site familial privé : chacun des 6 membres (Sébastien, Sophie, Blandine, Jean-Jacques, Éléonore, Philippine) a son propre blog, et tout le monde peut lire les blogs des autres. Le site comprend aussi un **calendrier familial** partagé et des **réactions** (👍 ❤️ 😂 🎉) sous chaque article.

Le site est construit avec Jekyll et hébergé gratuitement par **GitHub Pages** : dès qu'un article est ajouté au dépôt, le site est mis à jour automatiquement.

## Voir le site

Après activation de GitHub Pages (branche `main`, racine `/`) :
**https://philippineeeeeee.github.io/les-blogs-des-collot-colombero-/**

## Écrire sans coder — méthode simple (recommandée)

Depuis n'importe quelle page du site, cliquez sur le bouton **« ✏️ Écrire un article »** (en haut à droite, ou en bas de page) :
- GitHub s'ouvre avec un **modèle d'article pré-rempli** (titre, date, auteur, photo facultative)
- Remplissez le titre, changez `author:` avec votre prénom, écrivez le texte
- Cliquez sur **« Commit changes »** → l'article est publié sur le site en ~1 minute

Même principe pour le calendrier avec le bouton **« 📅 Ajouter un événement »** en bas de page.

> Chacun doit être **collaborateur** du dépôt (Settings → Collaborators) et connecté à son compte GitHub. Fonctionne sur tous les navigateurs et appareils.

## Écrire sans coder : l'interface d'administration (navigateur récent requis)

Chaque membre peut ajouter un article ou un événement **directement sur le site**, sans toucher au code :

👉 **https://philippineeeeeee.github.io/les-blogs-des-collot-colombero-/admin/**

- Cliquer sur « Login with GitHub » et se connecter avec son propre compte GitHub.
- Choisir « Articles de blog » pour écrire un nouvel article (titre, date, auteur, photo facultative, texte) ou « Calendrier familial » pour ajouter un événement.
- Cliquer sur « Publish » : l'article est publié sur le site en environ 1 minute.

### Configuration à faire une seule fois (par le propriétaire du dépôt)

1. **Ajouter les 6 membres comme collaborateurs** : Settings → Collaborators → Add people (chacun doit avoir un compte GitHub).
2. **Créer une application OAuth GitHub** : github.com → Settings → Developer settings → OAuth Apps → New OAuth App :
   - Homepage URL : `https://philippineeeeeee.github.io/les-blogs-des-collot-colombero-/`
   - Authorization callback URL : `https://philippineeeee.github.io/les-blogs-des-collot-colombero-/admin/`
   - Copier le **Client ID** et le coller dans `admin/config.yml` à la place de `REMPLACER_PAR_LE_CLIENT_ID_DE_L_APP_OAUTH`.

## Écrire un article sur son blog (méthode manuelle, dans le code)

1. Aller dans le dossier `_posts/`.
2. Créer un fichier nommé `AAAA-MM-JJ-titre-de-larticle.md` (ex. `2027-03-10-nos-vacances.md`).
3. Recopier cet en-tête en remplaçant les valeurs (ne pas oublier son propre prénom dans `author` et `categories`) :

```markdown
---
layout: post
title: "Titre de mon article"
date: 2027-03-10 18:00:00 +0100
author: philippine
categories: [philippine]
excerpt: "Une petite phrase qui résume l'article."
image: /assets/img/posts/mon-image.jpg   # facultatif
---

Le texte de l'article, en Markdown. On peut mettre **du gras**, des listes,
des liens, et des images :

![ma photo](/assets/img/posts/mon-image.jpg)
```

4. Pour ajouter une photo : la placer dans `assets/img/posts/` puis l'appeler avec `![description](/assets/img/posts/nom-du-fichier.jpg)`.

Les `author` possibles : `sebastien`, `sophie`, `blandine`, `jean-jacques`, `eleonore`, `philippine`.

## Ajouter un événement au calendrier

1. Aller dans le dossier `_events/`.
2. Créer un fichier `AAAA-MM-JJ-nom-de-levenement.md` :

```markdown
---
title: "Anniversaire de Sophie"
date: 2027-04-12 00:00:00 +0200
category: Anniversaire
author: sophie
description: "Fêter ça tous ensemble !"
---
```

## Les réactions

Sous chaque article, chaque membre peut cliquer sur 👍 ❤️ 😂 🎉. Les réactions sont enregistrées dans le navigateur de chacun (chaque appareil garde ses propres réactions).

## Structure du site

- `index.md` : page d'accueil avec les 6 blogs
- `blog/<prenom>.md` : page du blog de chaque membre
- `_posts/` : les articles (un fichier par article)
- `_events/` : les événements du calendrier familial
- `_data/members.yml` : la liste des 6 membres (nom, couleur, bio)
- `_layouts/`, `_includes/` : les gabarits du site
- `assets/` : CSS, JavaScript, avatars et images
