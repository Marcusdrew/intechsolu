# Déploiement sur Vercel

Le site utilise TanStack Start avec rendu serveur, et non un site Vite statique.

1. Importer le dépôt GitHub contenant ces corrections dans Vercel.
2. Dans **Build & Development Settings**, choisir **Other** pour le framework et supprimer toute surcharge **Output Directory** (notamment `dist`).
3. Utiliser Node.js **22.x**. Les commandes d'installation et de construction sont définies dans `vercel.json`.
4. Relancer le déploiement **sans utiliser le cache précédent**.

Nitro génère automatiquement `.vercel/output`, avec les fichiers publics et les fonctions de rendu. Ne pas ajouter de redirection globale vers `index.html` ni inclure `.vercel` dans les archives source.

Les archives de dépendances du fichier `bun.lock` doivent pointer vers `registry.npmjs.org`, pas vers le cache interne Lovable.

Le dépôt GitHub créé précédemment via l'API n'est pas synchronisé automatiquement : y transférer les corrections avant de relancer Vercel.

## Images et logo

Les quatre images externalisées conservent leurs pointeurs Lovable. La réécriture limitée à `/__l5e/assets-v1/:assetId/:filename` les sert depuis l'adresse publique d'origine, dont l'accès sans connexion a été vérifié. Elle ne modifie pas les liens des pages. Garder ces images disponibles sur cette adresse ; les supprimer de Lovable casserait également leur affichage sur Vercel.