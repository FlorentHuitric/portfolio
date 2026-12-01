# Statistiques et visibilité — septembre 2026

## Objectif

Attirer des missions freelance en Bretagne et à distance. Mesurer des demandes
pertinentes, pas seulement une augmentation du nombre de pages vues.

## Instance commune

Tableau de bord : https://stats.florent-huitric.fr — Umami 3.4.0 auto-hébergé.
Six sites séparés : portfolio, Worduel, 48h Volley, Paris Entre Amis,
VolleyCoaching et VBCQ. VBCQ a été raccordé depuis son hébergement Le Village,
avec un chargeur local adapté à son thème et sa notice d’audience.
Kostum est présenté dans le portfolio mais n’est pas instrumenté ici.

Configuration serveur : /home/ren/docker/portfolio-analytics/compose.yml.
Identifiants : /home/ren/docker/portfolio-analytics/admin-access.json, réservé
à root. Ne jamais commiter ou publier ce fichier. Activer le second facteur
dans les paramètres du compte. Aucun partage public des statistiques.

La collecte repose sur un accord explicite, distinct par origine. Le réglage
se retrouve via « Mesure d’audience ». DNT, GPC et umami.disabled sont respectés.
Les paramètres d’URL, titres libres, identifiants de pages, formulaires et
espaces de compte sont exclus. Aucun enregistrement de navigation.

**Décision du propriétaire du 26/09/2026 : aucune suppression automatique pour
le moment**, y compris les sauvegardes. Aucun cron de purge. Une sauvegarde
initiale de PostgreSQL a été créée dans /home/ren/backups/portfolio-analytics.
Revoir la durée de conservation avant de mettre une purge en place et mettre
à jour la page /confidentialite en même temps.

NUXT_PUBLIC_ANALYTICS_ENABLED active le chargeur sur le portfolio. Les autres
sites intègrent /analytics/consent.js hébergé par le portfolio, avec un
data-website et un data-domain propres à chaque site.

Les routes sont explicitement autorisées d’après les routeurs de chaque projet.
Les fiches de joueurs et de matchs sont regroupées en chemins neutres, sans ID.
Paiement, récupération de mot de passe, profil et administration sont exclus.

### Déploiement et validation

Les cinq intégrations ont été publiées le 26/09/2026. Visites de contrôle dans
les cinq espaces, collecte HTTP 200 et stockage SQL vérifié ; refus initial,
retrait, DNT/GPC, exclusion des paramètres et chemins privés testés. Ces premières
visites sont des contrôles techniques et ne prouvent pas une audience acquise.

Sauvegardes de retour arrière : /home/ren/backups/portfolio-20260926-analytics
et /home/ren/backups/analytics-integrations-20260926. Ce dernier répertoire
contient le manifeste des fichiers/images des quatre autres projets.

Worduel utilisait une installation pnpm non figée. La compilation nécessitait
de fixer pnpm à 9.15.9 et d’enlever du bloc importeur du lockfile l’entrée
@types/testing-library__jest-dom déjà absente de package.json. L’installation
utilise maintenant --frozen-lockfile. Aucun changement de DA ni de dépendance
applicative ajouté par cette intégration.

## Lecture des chiffres

Commencer par 28 jours, puis comparer à la période précédente, à jours égaux.
Un site peut avoir peu de visites : toujours présenter les effectifs avec
les pourcentages. Les visiteurs sont estimés, et les refus/bloqueurs ne sont
pas mesurés. Les chiffres ne représentent donc pas tout le trafic réel.

| Indicateur | Question utile |
| --- | --- |
| Sources et pages d’entrée | Quels liens amènent des visiteurs intéressés ? |
| Pages /projets/* | Quelles réalisations sont consultées ? |
| section-view (section) | Quelles parties du portfolio atteignent les visiteurs ? |
| project-visit (project) | Quels projets donnent envie de visiter la réalisation ? |
| contact-open | Les appels à discuter du projet sont-ils utilisés ? |
| contact-email | Combien de clics vers l’adresse email ? Ce ne sont pas des messages envoyés. |
| contact-sent | Combien de formulaires sont acceptés par le serveur SMTP ? Cela ne garantit pas la délivrabilité finale. |
| Appareil et page | Un problème mobile semble-t-il freiner le parcours ? |

Les événements représentent des actions, pas des personnes distinctes. Pour
un taux de conversion, utiliser un rapport de parcours avec des sessions
compatibles ; ne pas diviser arbitrairement des clics répétés par des visiteurs.
Ne pas présenter le nombre de formulaires comme le nombre de missions signées.
Les campagnes UTM ne sont pas conservées par cette configuration, qui supprime
tous les paramètres d’URL pour éviter les données personnelles accidentelles.

## SEO et GEO : compléter Umami

Le propriétaire a confirmé le 27/09/2026 avoir validé ses domaines dans Search
Console. Pour distinguer les projets, garder la propriété Domaine de
florent-huitric.fr comme vue globale et ajouter les propriétés Préfixe de l’URL
de https://florent-huitric.fr/, https://bet.florent-huitric.fr/ et
https://coach.florent-huitric.fr/. La validation du domaine couvre ses enfants.

Sitemaps à soumettre dans les propriétés correspondantes :

| Site | URL |
| --- | --- |
| Portfolio | https://florent-huitric.fr/sitemap.xml |
| Worduel | https://worduel.fr/sitemap.xml |
| 48h Volley | https://48hvolley.cloud/sitemap.xml |
| Paris Entre Amis | https://bet.florent-huitric.fr/sitemap.xml |
| VolleyCoaching | https://coach.florent-huitric.fr/sitemap.xml |
| VBCQ | https://vbcq.levillage.org/sitemap.xml |

Worduel n’inclut que l’accueil et le jeu solo sans compte. Paris Entre Amis
n’inclut que son accueil public. VolleyCoaching expose une présentation à
/presentation ; ses espaces de travail restent privés et non indexables.
Le sitemap de 48h Volley suit automatiquement les articles publiés, datés et
non futurs, en plus des pages publiques fixes. Pas de lastmod inventé.

Dans « Sitemaps », soumettre l’adresse complète (ou sitemap.xml si le champ
affiche déjà le préfixe). Inspecter ensuite quelques pages clés et demander
leur indexation. Il n’existe pas de garantie de priorité ou d’indexation
immédiate. Un sitemap soumis est relu par Google ; inutile de renvoyer chaque
article séparément. La session Google n’est pas connectée dans le navigateur
accessible à l’agent : la soumission doit être faite dans la session du propriétaire.

Procédure pour les nouveaux domaines futurs :

1. Ajouter une propriété de domaine florent-huitric.fr dans Google Search
   Console et valider le TXT DNS fourni par Google.
2. Soumettre https://florent-huitric.fr/sitemap.xml ; inspecter l’accueil, la
   page de prestations et les fiches projets. Vérifier l’indexation réelle.
3. Ajouter le domaine dans Bing Webmaster Tools, puis soumettre le même sitemap.
4. Après une période suffisamment alimentée, comparer impressions, requêtes,
   clics, CTR et pages d’entrée aux consultations et contacts dans Umami.

Search Console : https://search.google.com/search-console
Bing : https://www.bing.com/webmasters/

Umami ne connaît ni les positions Google ni les recherches qui ont affiché
le site sans clic. Les visites provenant d’assistants peuvent être repérées
quand un référent est transmis (ex. ChatGPT, Perplexity) ; son absence ne permet
pas de conclure qu’une visite est directe. Une citation sans clic est invisible
dans Umami. Ne pas inventer de « score GEO » ou attribuer un canal avec certitude.

### Transformer l’analyse en recommandations

- Beaucoup d’impressions pertinentes, peu de clics : examiner le titre et
  l’extrait de la page, la concurrence et la correspondance avec la demande.
- Des lectures de projets, peu de contacts : clarifier la prestation proposée,
  le rôle réellement tenu et le prochain pas ; vérifier le parcours mobile.
- Des visiteurs intéressés par une compétence précise : enrichir une étude de
  cas factuelle avec contexte, choix techniques et preuves vérifiables.
- Du trafic peu qualifié : revoir les sujets ciblés avant de multiplier les pages.
- Peu de données : prolonger l’observation au lieu de tirer une conclusion forte.

Consigner chaque hypothèse, la modification, sa date et l’indicateur attendu.
Comparer des périodes équivalentes sans attribuer automatiquement toute
variation à la modification (saisonnalité et provenance peuvent changer).

## Socle publié dans cette itération

Pages de projets distinctes, page de prestations Bretagne/à distance, rendu
HTML serveur, liens internes, titres/descriptions uniques, canonical, JSON-LD
Person/WebSite/CreativeWork/Service et fil d’Ariane, sitemap et robots.txt,
image sociale. llms.txt est un résumé facultatif ; ce fichier n’est pas un
prérequis Google et ne garantit aucune citation par un assistant.

Référence : https://developers.google.com/search/docs/appearance/ai-features

## Idées ultérieures explicitement demandées

- Construire un univers Astren entre les sous-domaines du portfolio.
- Easter egg jouable : pong.florent-huitric.fr, puis découverte en labyrinthe.
- Astreniser les projets personnels. **Exception : Worduel garde sa DA**, car
  il a été réalisé avec des collègues en formation.
- Rien de cette extension graphique n’est à implémenter pendant le chantier stats.

## Vérifications de production — 27 septembre 2026

Les six sitemaps répondent en HTTP 200 et contiennent un XML valide :
portfolio 7 URL, Worduel 2, 48h Volley 9, Paris Entre Amis 1,
VolleyCoaching 1 et VBCQ 503. Chaque robots.txt indique son sitemap.
La présentation VolleyCoaching a été contrôlée à 320, 390 et 1440 px,
sans débordement ni erreur JavaScript, avec canonical et JSON-LD valides.
Le suivi de /presentation est couvert par le test du filtrage des routes.

Attention éditoriale : 48h Volley a un article déjà publié nommé « test titre »,
avec l’extrait « test extrait » et l’URL /blog/test-titre. Il est donc repris
par le sitemap dynamique. Son contenu et son statut n’ont pas été modifiés.
Le remplacer par un véritable article ou le remettre en brouillon avant
la soumission à Google est recommandé.
