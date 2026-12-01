# Astren Orison — refonte du portfolio

Travail préparé dans une copie locale du projet Nuxt de florent-huitric.fr.
La production et sa configuration Docker n'ont pas été modifiées.
Le fichier ProjectsSection.vue était déjà modifié sur le VPS avant la copie :
cette modification est conservée, sans intervention dessus.

## Interface

- Univers des références Astren Orison : Regard-Lune, nuit, lin, or et bleu lunaire.
- Projets réels : VBCQ en tête, Worduel, Kostum, 48h Volley, Paris Entre Amis.
- Les visuels de projets sont des compositions graphiques, identifiées comme telles.
- Navigation mobile en dialogue plein écran, clavier et retour du focus.
- Rendu serveur lisible ; animations GSAP discrètes, sans scroll imposé.
- Three.js décoratif, arrêté hors écran, onglet masqué ou animations désactivées.
- Préférence de mouvement réduit respectée ; arrêt manuel mémorisé.

## Contact

Destination fixée côté serveur : florent.huitric@gmail.com.
Le visiteur est en Reply-To ; il ne peut modifier ni l'expéditeur ni le destinataire.
Le formulaire ne confirme qu'après acceptation du message par le serveur SMTP.
Cela ne garantit pas son arrivée dans la boîte principale (filtrage antispam).

Aucun service SMTP n'est encore disponible : l'interface indique cette situation
et propose le lien email. La configuration privée est décrite dans .env.example.
En production Docker, transmettre les variables au conteneur via environment ou
env_file dans la composition existante ; un fichier .env Nuxt n'est pas chargé
automatiquement par node .output/server/index.mjs.

Choisir un service d'envoi transactionnel, vérifier le domaine florent-huitric.fr
chez ce fournisseur et installer ses enregistrements DNS d'authentification.
Utiliser une adresse expéditrice validée par le fournisseur (NUXT_SMTP_FROM).
Ne pas placer les identifiants dans le dépôt ni dans la conversation.
Le port 465 utilise NUXT_SMTP_SECURE=true ; suivre les paramètres du fournisseur.

Validation serveur, origine autorisée, champ piège et limites d'envoi sont présents.
Le limiteur est local au processus : 3 tentatives par adresse et 30 tentatives au
total sur 15 minutes. Pour plusieurs instances ou une exposition abusive, utiliser
un stockage partagé et une protection au reverse proxy. Aucun email réel n'a été
envoyé pendant les tests : un récepteur SMTP local a servi à vérifier les flux.

## Vérification et livraison

npm ci
npm run build
node .output/server/index.mjs

Le lockfile fige les dépendances. Docker utilise Node 22, comme les tests locaux.
Le module @nuxt/image, inutilisé, a été retiré avec ses dépendances de traitement
d'images pour supprimer les alertes sharp/libvips/libheif détectées avant publication.
Three.js constitue le principal chunk optionnel : chargé uniquement côté client
sans préférence de mouvement réduit ni mode économie de données.

Pour le déploiement, sauvegarder d'abord l'état du projet et l'image actuelle,
préserver la modification préexistante, reconstruire uniquement le service
portfolio et vérifier accueil, menu mobile, liens de projets et formulaire.
Conserver l'ancienne image pour un retour arrière. Les autres sites du VPS sont
hors du périmètre de cette refonte.
