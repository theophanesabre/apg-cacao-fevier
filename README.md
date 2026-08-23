# APG Cacao Févier

Site officiel de la maison APG Cacao Févier au Havre.

## Projet

- Next.js 15
- TypeScript
- App Router
- Tailwind CSS 4
- Framer Motion

Ce dépôt correspond exclusivement au site **APG Cacao Févier**. Le futur site de la maison historique **Au Parrain Généreux** doit être conservé dans un dépôt séparé afin de ne pas mélanger les deux identités, leurs contenus et leurs visuels.

## Développement local

```bash
npm install
npm run dev
```

## Vérification

```bash
npm run build
```

## Accès privé avant lancement

Copier `.env.example` vers `.env.local`, puis remplacer les valeurs factices. Ne jamais committer `.env.local`.

- `COMING_SOON_ENABLED=true` protège tout le site et affiche uniquement la page Coming Soon aux visiteurs.
- `SITE_PREVIEW_PASSWORD` contient le mot de passe transmis uniquement au serveur.
- `SITE_PREVIEW_SESSION_SECRET` doit être une longue valeur aléatoire utilisée pour signer les sessions.

L’accès privé se fait directement à l’adresse `/acces-prive`. Pour ouvrir officiellement le site, définir `COMING_SOON_ENABLED=false` dans les variables d’environnement de l’hébergeur et redéployer.
