# Spécification de TECHUNIV

> Copie versionnée de l'issue [#3](https://github.com/davexstudio-dev/techuniv/issues/3) au 26 décembre 2026. L'issue reste l'endroit où le suivi se fait ; ce fichier fige l'état de la spec pour la relecture. En cas de contradiction, les sections « Amendements » et « Mise à jour » (en fin de document) prévalent sur le texte qui les précède. Les tickets enfants sont dans [`docs/tickets`](tickets/README.md).

## Problem Statement

TECHUNIV est une micro-entreprise de développement et de formation dont le site se limite aujourd'hui à une page d'accueil, une page de démonstration du design system et une administration vide. Un visiteur ne peut ni découvrir le travail de TECHUNIV (billets, réalisations, R&D, présentation du freelancer), ni échanger (commenter un billet), ni solliciter une prestation ou une formation. L'administrateur ne peut ni modérer les commentaires ni consulter les demandes reçues. Le test TECHUNIV exige ces fonctions, vraiment opérationnelles ou clairement documentées lorsqu'elles dépendent d'un service externe.

## Solution

Le site public propose un blog avec commentaires modérés, le mot du freelancer, des réalisations dont la démonstration se lance à l'apparition à l'écran, une section R&D, un formulaire de besoins client avec qualification et un formulaire de demande de formation qui déclenche un mail adapté aux choix du visiteur. L'administration permet de se connecter, de modérer les commentaires et de consulter les demandes. Les billets, le mot du freelancer, les réalisations et la R&D sont des contenus versionnés dans le dépôt. Seuls les commentaires et les demandes sont stockés. Le stockage et l'envoi de mail passent par deux ports, avec des adaptateurs en mémoire (par défaut et en test) et des adaptateurs réels (Supabase, Resend) activés par variables d'environnement.

## User Stories

1. En tant que visiteur, je veux voir la liste des billets du blog avec titre, date et résumé, afin de choisir ce que je lis.
2. En tant que visiteur, je veux lire un billet complet sur sa propre adresse, afin de le partager.
3. En tant que visiteur, je veux que la page d'un billet inexistant m'indique qu'il n'existe pas, afin de ne pas croire à une panne.
4. En tant que visiteur, je veux lire les commentaires approuvés sous un billet, afin de voir les réactions des autres.
5. En tant que visiteur, je veux publier un commentaire avec mon nom et mon texte, afin de réagir à un billet.
6. En tant que visiteur, je veux être prévenu que mon commentaire sera visible après modération, afin de ne pas croire qu'il est perdu.
7. En tant que visiteur, je veux un message d'erreur précis quand mon commentaire est vide ou trop long, afin de le corriger.
8. En tant que visiteur, je veux ne jamais voir les commentaires en attente ou rejetés, afin que le blog reste propre.
9. En tant que visiteur, je veux lire le mot du freelancer, afin de savoir qui réalise les prestations.
10. En tant que visiteur, je veux parcourir les réalisations avec leur description et leurs technologies, afin d'évaluer le savoir-faire de TECHUNIV.
11. En tant que visiteur, je veux que la démonstration d'une réalisation démarre quand elle apparaît à l'écran et se mette en pause quand elle en sort, afin de la voir sans cliquer.
12. En tant que visiteur qui préfère les animations réduites, je veux que les démonstrations ne démarrent pas seules et affichent leur image fixe avec un bouton de lecture, afin de rester confortable.
13. En tant que visiteur, je veux parcourir la section R&D, distincte des réalisations, afin de comprendre ce que TECHUNIV explore.
14. En tant que visiteur, je veux un formulaire de besoins avec nom, e-mail, type de projet, description, budget et échéance, afin de solliciter une prestation.
15. En tant que visiteur, je veux voir une confirmation claire après l'envoi de mon besoin, afin de savoir qu'il est parti.
16. En tant que visiteur, je veux recevoir un accusé de réception par mail après un besoin, afin d'en garder une trace.
17. En tant que visiteur, je veux des erreurs de champ lisibles (e-mail invalide, description trop courte), afin de corriger sans tout retaper.
18. En tant que visiteur, je veux un formulaire de formation où je choisis le format (présentiel, en ligne, hybride c'est-à-dire une semaine en ligne plus présentiel les week-ends et jours fériés), mon niveau (débutant, intermédiaire, avancé) et mes perspectives (nouvelles compétences, insertion professionnelle, reconversion, activité indépendante, perfectionnement, autre à préciser), afin de recevoir une proposition adaptée.
19. En tant que visiteur, je veux choisir une ou plusieurs perspectives, afin de refléter mon projet réel.
20. En tant que visiteur, je veux recevoir un mail dont les maquettes de formation correspondent à mon format, mon niveau et mes perspectives, afin d'évaluer l'offre sans attendre une réponse humaine.
21. En tant que visiteur, je veux que ma demande soit enregistrée même si l'envoi du mail échoue, afin de ne pas devoir la refaire.
22. En tant que visiteur, je veux que le site reste utilisable sur téléphone, afin de consulter et d'écrire depuis mon mobile.
23. En tant que visiteur utilisant le clavier ou un lecteur d'écran, je veux des formulaires et un blog accessibles (étiquettes, erreurs annoncées, focus visible), afin de les utiliser sans souris.
24. En tant que visiteur, je veux une navigation publique commune (blog, réalisations, R&D, à propos, contact, formation), afin de circuler facilement.
25. En tant qu'administrateur, je veux me connecter avec mon e-mail et un mot de passe, afin que seul moi accède à l'administration.
26. En tant qu'administrateur, je veux qu'une mauvaise tentative de connexion soit refusée sans indiquer ce qui est faux et soit limitée en fréquence, afin de résister aux essais répétés.
27. En tant qu'administrateur, je veux me déconnecter, afin que mon navigateur n'ait plus accès à l'administration sur un poste partagé.
28. En tant qu'administrateur, je veux voir la liste des commentaires en attente avec le titre du billet concerné, afin de les traiter.
29. En tant qu'administrateur, je veux approuver un commentaire pour qu'il apparaisse sous son billet, afin de publier les réactions pertinentes.
30. En tant qu'administrateur, je veux rejeter un commentaire, afin de retirer les messages indésirables.
31. En tant qu'administrateur, je veux consulter les besoins clients avec leur qualification, triés par priorité décroissante puis par date, afin de traiter d'abord les plus prioritaires.
32. En tant qu'administrateur, je veux consulter les besoins clients et les demandes de formation avec leur état d'envoi de mail, afin de relancer à la main si l'envoi a échoué.
33. En tant qu'administrateur, je veux que les opérations d'administration refusent toute personne non connectée, afin qu'aucune donnée ne fuite.
34. En tant que propriétaire du site, je veux que les trois formulaires publics (commentaire, besoin, formation) soient limités en fréquence et protégés par un champ-piège contre les robots simples, afin de limiter le spam.
35. En tant que propriétaire du site, je veux que le site fonctionne sans Supabase ni Resend (stockage non durable, mails simulés) avec cette limite documentée, afin de pouvoir le démontrer avant la configuration des comptes.
36. En tant que propriétaire du site, je veux activer le stockage durable et l'envoi réel de mails uniquement par variables d'environnement, afin de ne jamais mettre de secret dans le dépôt.
37. En tant que développeur, je veux que chaque opération soit définie par un contrat avant son implémentation, afin de garder l'API typée et relue.
38. En tant qu'administrateur, je veux utiliser toute l'administration depuis mon téléphone (connexion, modération des commentaires, consultation des besoins et des demandes), afin de traiter les demandes en déplacement.
39. En tant qu'administrateur sur téléphone, je veux que le menu latéral devienne un tiroir que j'ouvre et ferme d'un geste, afin que le contenu occupe toute la largeur.
40. En tant qu'administrateur sur téléphone, je veux que les listes (commentaires, besoins, demandes) s'affichent en cartes empilées lisibles, avec les actions à portée du pouce, afin de ne jamais faire défiler horizontalement.
41. En tant que visiteur sur téléphone, je veux que chaque page publique soit lisible et utilisable sans zoom ni défilement horizontal, afin de naviguer et d'écrire confortablement.
42. En tant qu'utilisateur tactile, je veux des cibles de toucher d'au moins 44 px pour les liens de navigation, boutons et champs, afin de ne pas me tromper de cible.
43. En tant que visiteur, je veux préciser en texte libre ma perspective quand je choisis « autre », afin que l'offre en tienne compte.
44. En tant que visiteur, je veux voir la catégorie de chaque billet (tutoriel, article de réflexion, problématique de la micro-entreprise) et filtrer la liste par catégorie, afin de trouver le type de contenu que je cherche.
45. En tant qu'administrateur, je veux faire avancer le suivi d'un besoin client (nouveau, en analyse, proposition prête, proposition envoyée) et y consigner une note interne, afin de préparer mes propositions.
46. En tant qu'évaluateur, je veux un README qui distingue ce qui est réalisé, simulé ou à développer et présente l'expérience mobile, afin de juger ce qui fonctionne vraiment.

## Implementation Decisions

**Contrats (oRPC contract-first, ADR 0001).** Les contrats vivent dans le dossier des contrats existant et partagent `base.ts`. Le contrat oRPC et ses schémas zod sont l'unique contrat entre serveur et client : le front et l'API sont déployés ensemble, aucun générateur supplémentaire n'est requis. Groupes d'opérations :
- `blog` (public) : lister les billets (filtre optionnel par catégorie), lire un billet par identifiant (`NOT_FOUND` si inconnu).
- `comments` (public) : lister les commentaires approuvés d'un billet, soumettre un commentaire.
- `requests` (public) : soumettre un besoin client, soumettre une demande de formation.
- `admin` : se connecter, se déconnecter, lister les commentaires en attente, approuver un commentaire, rejeter un commentaire, lister les besoins clients, mettre à jour le suivi d'un besoin (statut et note), lister les demandes de formation.
- Ajouter à `base.ts` l'erreur typée `NOT_FOUND` (404) ; réutiliser `RATE_LIMITED` (429) et `UNAUTHORIZED` (401).
- Validation : aujourd'hui `INPUT_INVALID` (422) est déclarée mais rien ne la lève, et oRPC répond nativement `BAD_REQUEST` (400) avec le détail des champs. Décision : adopter `BAD_REQUEST` natif pour tout échec de schéma, y compris à la frontière de test, et retirer `INPUT_INVALID` de `base.ts` (inutilisée). Le formulaire lit les champs en erreur dans les données de l'erreur, au moyen d'un petit helper client testé et réutilisé par tous les formulaires (les erreurs natives ne sont pas typées par le contrat).
- Sorties : la liste des commentaires en attente renvoie, pour chaque commentaire, l'identifiant et le titre du billet (résolus depuis les contenus du dépôt).

**Contenus versionnés.** Billets, mot du freelancer, réalisations et R&D sont des contenus typés dans le dépôt, validés par schéma au chargement, sans édition via l'administration dans cette itération. Un billet a un identifiant stable (slug), un titre, une catégorie (tutoriel, article de réflexion, problématique de la micro-entreprise), une date, un résumé et un corps. Une entrée R&D a un type (problématique, expérimentation, piste d'innovation), un titre et un texte. Une réalisation a titre, description, technologies, image fixe et source de démonstration. Les contenus de départ sont des exemples clairement marqués à remplacer par le freelancer.

**Contexte serveur.** Le `Context` existant (`clientKey`, `rateLimiter`) est étendu avec : les en-têtes de la requête (lecture du cookie), les en-têtes de réponse (pose et suppression du cookie, via le mécanisme d'en-têtes de réponse d'oRPC), le stockage, le mail, la configuration (e-mail, mot de passe et secret de session) et un jeu de limiteurs nommés. Le gestionnaire HTTP et le contexte des tests construisent le même type, ce qui rend le cookie observable à la frontière de test. Le contexte expose aussi une horloge injectable (expiration du cookie et délai de reprise des limiteurs testables sans attente). Le gestionnaire HTTP enregistre le plugin d'en-têtes de réponse d'oRPC. Le repli `clientKey = "anonymous"` partage un seul compartiment de limitation entre tous les clients sans en-tête d'adresse : à traiter ou à documenter, car il permettrait de verrouiller la connexion de l'administrateur. L'adaptateur de mail en mémoire peut être configuré pour échouer, afin de tester l'échec d'envoi.

**Port de stockage.** Interface unique couvrant commentaires, besoins clients et demandes de formation. Deux adaptateurs : mémoire (défaut, non durable) et Supabase. Sélection par la présence des variables d'environnement Supabase, par une fonction pure de l'environnement sur le modèle de `upstashEnv` et `createRateLimiter`, donc testable. Le schéma Supabase (tables commentaires, besoins, demandes ; accès uniquement côté serveur avec la clé de service, aucune politique publique) est livré en migration versionnée dans le dépôt.

**Port de mail.** Interface d'envoi d'un message (destinataire, sujet, contenu HTML et texte). Adaptateurs : mémoire (enregistre les messages) et Resend, sélectionné par la présence de la clé API, avec la même fonction pure de sélection. Le contenu des mails est produit par des fonctions pures, testables sans réseau.

**Commentaires.** Champs : billet, nom d'affichage (1 à 60 caractères), texte (1 à 2000 caractères), champ-piège caché pour les robots. États : en attente, approuvé, rejeté. Seuls les approuvés sont listés publiquement, sans e-mail. Le champ-piège (présent aussi sur les formulaires de besoin et de formation) rempli renvoie un succès sans rien enregistrer ni envoyer. Soumission sur billet inexistant : `NOT_FOUND`. Pas de réponses imbriquées.

**Besoin client et qualification.** Champs : nom, e-mail, société (optionnel), type de projet (site vitrine, application web, application mobile, intégration ou API, autre), description (minimum 30 caractères), tranche de budget en FCFA (moins de 500 000 ; 500 000 à 2 000 000 ; 2 000 000 à 5 000 000 ; plus de 5 000 000), échéance (moins de 2 semaines, environ 1 mois, environ 3 mois, flexible), champ-piège. Qualification, calculée côté serveur, stockée avec la demande et non modifiable par le visiteur : la priorité de base se déduit de la tranche choisie (le calcul porte sur la tranche, jamais sur un montant libre) : moins de 500 000 = basse ; 500 000 à 2 000 000 (2 000 000 exclu) = normale ; 2 000 000 à 5 000 000 = haute ; plus de 5 000 000 = haute. Une échéance de moins de 2 semaines remonte la priorité d'un cran (basse vers normale, normale vers haute, haute reste haute). Les 16 combinaisons de tranche et d'échéance de ce tableau servent d'oracle aux tests. Ces seuils sont une proposition que le freelancer valide. Un accusé de réception est envoyé au visiteur ; son état d'envoi est stocké comme pour la formation. Préparation de proposition : chaque besoin a un statut de suivi (nouveau, en analyse, proposition prête, proposition envoyée) et une note interne (au plus 2000 caractères), modifiables seulement par l'administrateur via une opération protégée ; le statut initial est « nouveau ».

**Demande de formation et mail adapté.** Champs : nom, e-mail, format, niveau, perspectives (au moins une parmi : nouvelles compétences, insertion professionnelle, reconversion, activité indépendante, perfectionnement, autre), précision en texte libre obligatoire (1 à 200 caractères) quand « autre » est choisie, champ-piège. Le texte libre est échappé avant d'entrer dans le mail et repris dans le message. Un catalogue typé de maquettes de formation (modules, durée, livrables) est défini dans le dépôt. Une fonction pure choisit les maquettes selon format, niveau et perspectives et compose le mail. Chaque combinaison valide produit un mail non vide avec au moins une maquette. Le contenu éditorial initial du catalogue est un exemple à valider par le freelancer.

**Échec d'envoi de mail (besoin client et formation).** La demande est d'abord enregistrée, puis le mail est envoyé. En cas d'échec, la demande reste enregistrée avec un état d'envoi « échoué » visible dans l'administration, et le visiteur reçoit tout de même la confirmation de réception. Pas de relance automatique dans cette itération.

**Authentification de l'administration.** Un compte unique : l'e-mail lu dans `ADMIN_EMAIL` (sans tenir compte de la casse) et le mot de passe lu dans `ADMIN_PASSWORD`. L'opération de connexion compare les deux en temps constant et pose un cookie de session signé (`httpOnly`, `secure`, `sameSite`, expiration de 8 heures), signé avec un secret `ADMIN_SESSION_SECRET` distinct. La session est sans état côté serveur : la déconnexion supprime le cookie du navigateur, un cookie volé reste valable jusqu'à son expiration (limite assumée et documentée). Un middleware d'administration, écrit dans le routeur à côté de `rateLimited`, lit le cookie et lève `UNAUTHORIZED` s'il est absent, invalide ou expiré. Sans e-mail, mot de passe ou secret configuré (secret de 32 caractères minimum), ou si `ADMIN_PASSWORD` est absent (obligatoire dans `.env.schema` depuis la migration varlock ; plus de valeur d'exemple), toute connexion est refusée. La valeur d'exemple `change-me` est retirée de `.env.example`. Les pages d'administration redirigent vers une page de connexion quand la session est absente ; la protection réelle reste celle des opérations. Un module unique de session (émettre, vérifier et supprimer le cookie, horloge injectée) est partagé par le middleware oRPC et par la redirection des pages. Le cookie étant `httpOnly`, la redirection se fait côté serveur (middleware Next ou composant serveur) ; la vérification de signature utilise Web Crypto si elle tourne en runtime edge. La comparaison de l'e-mail et du mot de passe porte sur des empreintes SHA-256 (longueurs égales pour la comparaison en temps constant). L'attribut `secure` est conditionné à la production (`localhost` en HTTP) et `sameSite` vaut `strict`.

**Limitation de débit.** Le middleware `rateLimited`, aujourd'hui appliqué seulement à la santé, devient paramétré par une politique nommée et s'applique à toutes les opérations publiques. La clé de limitation est préfixée par la politique. Trois politiques : défaut (30 par minute), soumission (5 par 10 minutes pour commentaire, besoin et formation), connexion (5 par 15 minutes). Pour les mails sortants (accusé de réception, mail de formation), une limite supplémentaire par destinataire (3 mails par adresse et par jour) empêche d'utiliser le site pour écrire à des tiers. Le nom du visiteur, comme le texte libre, est échappé avant d'entrer dans un mail, et les retours à la ligne y sont refusés.

**Interface.** Nouvelles pages : blog (liste, billet), à propos (mot du freelancer), réalisations, R&D, contact (besoin), formation, et dans l'administration commentaires, demandes et connexion. Tout est composé d'atomes existants, de molécules et d'organismes selon l'atomic design, avec les jetons sémantiques du design system et sans couleur en dur. Éléments nouveaux : navigation publique, champ de formulaire avec étiquette et erreur (molécule), lecteur de démonstration qui observe sa visibilité et respecte `prefers-reduced-motion`. Les mails reçoivent leur contenu de fonctions pures. Les appels côté client passent par TanStack Query et le client oRPC typé existants. La navigation d'administration (`admin-nav`) reçoit les sections commentaires et demandes.

**Responsivité mobile (site public et administration).** Conception mobile d'abord, valable pour chaque page livrée par ce spec, y compris la connexion et toutes les sections d'administration :
- Largeur de référence de 360 à 430 px, puis tablette (768 px) et bureau ; aucune page ne provoque de défilement horizontal à ces largeurs.
- La balise de viewport est explicite ; les images et vidéos sont fluides ; les champs de formulaire ont une taille de texte d'au moins 16 px sur mobile, pour éviter le zoom automatique, avec le bon type de clavier (e-mail, texte).
- Administration : la barre latérale devient un tiroir sous le point de rupture md, ouvert par le bouton de l'en-tête (le gabarit d'administration actuel fournit déjà ce comportement) ; en-tête compact ; contenu en pleine largeur.
- Les listes d'administration (commentaires en attente, besoins, demandes) sont des cartes empilées sous le point de rupture et des tableaux au-dessus. Une molécule de liste responsive partagée évite de dupliquer cette logique. Les actions de modération restent visibles sans survol.
- Cibles tactiles d'au moins 44 px sur mobile pour navigation, boutons, cases et champs, obtenues par des variantes de taille du design system sans changer le rendu bureau.
- La navigation publique devient un menu repliable sur mobile.
- Les démonstrations des réalisations restent fluides sur mobile et respectent le mouvement réduit.

**Configuration.** Nouvelles variables dans `.env.schema` (varlock, remplace `.env.example`), toutes sans valeur : `ADMIN_EMAIL`, `ADMIN_SESSION_SECRET`, URL et clé de service Supabase, clé API Resend, adresse d'expédition. Le README documente le comportement avec et sans chaque service et contient : technologies, installation et exécution, fonctionnalités, intégrations externes, tableau des fonctions réalisées, simulées et restant à développer (tenu à jour avec chaque PR), présentation de l'expérience mobile (captures à 390 px) et liens GitHub et Vercel.

## Testing Decisions

Un bon test vérifie le comportement observable d'une opération (entrée, sortie, erreur typée, effet sur le stockage et sur les mails envoyés), pas la structure interne.

**Seam unique : le routeur oRPC appelé en processus**, avec un contexte qui injecte stockage, envoi de mail et limiteur de débit en mémoire, aucun accès réseau. Cas couverts :
- Commentaires : soumission valide en attente, invisible publiquement ; approuvé, visible sans e-mail ; rejeté, invisible ; texte vide ou trop long en `BAD_REQUEST` avec les champs fautifs ; billet inconnu en `NOT_FOUND` ; champ-piège rempli sans enregistrement ; dépassement de limite en `RATE_LIMITED`.
- Blog : lecture d'un billet existant ; billet inconnu en `NOT_FOUND` ; filtre par catégorie.
- Suivi des besoins : transitions de statut et note enregistrées, refus sans session, statut initial « nouveau ».
- Besoin client : qualification attendue pour chaque combinaison de tranche de budget et d'échéance ; champ-piège sans enregistrement ni mail ; accusé de réception envoyé ; échec d'envoi sans perte du besoin ; validation des champs.
- Demande de formation : pour chaque combinaison format, niveau et perspectives, un mail contenant des maquettes cohérentes ; au moins une perspective exigée ; « autre » sans précision refusée en `BAD_REQUEST` ; texte libre échappé dans le mail ; échec du port de mail simulé sans perte de la demande, état d'envoi « échoué ».
- Administration : chaque opération refuse sans session (`UNAUTHORIZED`) ; cookie expiré ou falsifié refusé ; mauvaise connexion refusée et limitée par la politique de connexion ; connexion correcte pose le cookie et donne accès ; déconnexion renvoie un cookie supprimé ; sans configuration, ou avec la valeur d'exemple, aucune connexion possible ; liste des besoins triée par priorité puis date ; liste des commentaires en attente avec titre du billet.
- Sélection des adaptateurs : la fonction pure choisit mémoire ou réel selon les variables d'environnement présentes, pour le stockage et pour le mail.
- Contenus : tous les billets, réalisations et entrées R&D passent la validation de schéma.

**Tests de contrat du port de stockage.** Un jeu de tests écrit dès le premier ticket qui étend le port (#7), paramétré par l'adaptateur : exécuté en CI sur l'adaptateur mémoire, relançable à la main sur Supabase (#13) pour vérifier l'adaptateur réel.

**Tests secondaires, minimaux.** Un contrôle d'accessibilité automatisé (règles axe) s'applique aux pages et formulaires rendus. Rendu des pages principales avec client oRPC simulé, y compris la navigation publique, le message « visible après modération » après un commentaire, les étiquettes de champs liées à leurs champs et les erreurs annoncées (`role="alert"`, `aria-invalid`) ; le lecteur de démonstration démarre à l'intersection et reste à l'arrêt en mouvement réduit ; le test existant sur les couleurs en dur couvre les nouveaux composants. Sous jsdom, axe ne vérifie ni le contraste ni la mise en page : ces points restent contrôlés visuellement (captures à 390 et 768 px). La dépendance axe est ajoutée par #14 ; jsdom n'offrant ni `matchMedia` ni `IntersectionObserver`, des doublures sont ajoutées à `tests/setup.ts`.

**Antériorité.** `tests/integration/api.test.ts` (routeur appelé en processus avec contexte en mémoire), `tests/unit/rate-limit.test.ts`, `tests/integration/home.test.tsx` (rendu de pages), `tests/unit/design-tokens.test.ts`.

La responsivité n'est pas automatisée dans cette itération. Chaque PR qui touche à l'interface joint des captures de la prévisualisation à 390 px et à 768 px pour chaque page modifiée, avec la vérification qu'aucun défilement horizontal n'apparaît et que le menu d'administration s'ouvre en tiroir. Un test de navigateur automatique (largeur fixe, absence de débordement sur toutes les pages) est une option à décider séparément, car c'est un seam supplémentaire. Les adaptateurs Supabase et Resend ne sont pas testés en CI. Ils sont vérifiés une fois à la main sur la prévisualisation, une fois les comptes créés.

## Out of Scope

- Édition des billets, réalisations et R&D depuis l'administration.
- Comptes visiteurs, comptes administrateurs multiples, réinitialisation de mot de passe (le lien « Mot de passe oublié ? » explique seulement qu'il se change dans la configuration de l'hébergement).
- Réponses imbriquées, réactions, recherche et pagination avancée du blog.
- Relance automatique des mails échoués, newsletter, suivi statistique.
- Application mobile native et mode hors ligne.
- Multilingue du site TECHUNIV et toutes les fonctions du projet ZAMBIA STORE.
- Rédaction du contenu définitif (billets, réalisations, catalogue de formations) : des exemples sont fournis, le freelancer les remplace.
- Création des comptes Supabase, Resend et Upstash, et configuration du domaine d'expédition : actions du propriétaire.

## Further Notes

- Dépendances externes : sans domaine d'expédition vérifié chez Resend, les mails réels ne peuvent pas être envoyés à des visiteurs quelconques ; la démonstration utilise alors les mails simulés. À documenter dans le README.
- Sans Supabase, les commentaires et demandes disparaissent à chaque redémarrage du serveur : acceptable pour la démonstration, à signaler dans le README et dans la liste « fonctions partielles ».
- Vocabulaire à ajouter au glossaire à la livraison : qualification, maquette de formation, modération, accusé de réception, état d'envoi.
- Découpage en tickets (publiés, label `ready-for-agent`, blocages natifs GitHub) : #4 fondations serveur (contexte, ports en mémoire, limitation par politique) ; #14 socle mobile du design system (liste responsive, cibles tactiles) ; #5 connexion à l'administration (bloqué par #4, #14) ; #6 blog public, liste et lecture (bloqué par #4, #14) ; #7 commentaires publics (bloqué par #6) ; #8 modération des commentaires (bloqué par #5, #7) ; #9 mot du freelancer et R&D (bloqué par #6) ; #10 réalisations avec démonstrations (bloqué par #6) ; #11 besoin client et qualification (bloqué par #5, #6) ; #12 demande de formation et mail adapté (bloqué par #11) ; #13 stockage Supabase et mail Resend réels, documentation (bloqué par #8, #12). Démarrables d'emblée : #4 et #14.
- Référence : l'énoncé du test envoyé le 25 décembre 2026 (version qui annule celle de la veille) ; les croquis qu'il cite n'ont pas été transmis. Le propriétaire ajoute TECHUNIV comme reviewer ou collaborateur sur les dépôts avant l'évaluation.
- Échéance du test : samedi 9 janvier 2027, 10 h (Abidjan).

---

## Mise à jour du 26 décembre 2026 : état réel du dépôt

Cette section **prévaut** sur le texte ci-dessus en cas de contradiction. Elle décrit ce qui existe sur `main` (dernier commit : fusion de la PR #17) et ce qui reste à faire. Échéance inchangée : samedi 9 janvier 2027, 10 h (Abidjan).

### Outils : ce qui a changé depuis la spec

| La spec dit | État réel |
|---|---|
| npm, `npm run <script>` | **pnpm** 10.28 (`pnpm <script>`) ; CI et README alignés |
| ESLint, `@shadcn/lint` dans ESLint | **Biome** 2.6 (`pnpm lint`, `pnpm lint:fix`) ; ESLint retiré. « Règle ESLint » se lit « règle Biome ou test » |
| `.env.example` sans valeur ; « valeur d'exemple » de `ADMIN_PASSWORD` | **varlock** : `.env.schema` versionné (`pnpm env:check`), `.env.example` supprimé. `ADMIN_PASSWORD` est **obligatoire** (8 caractères minimum) : plus de valeur d'exemple, donc plus de cas « valeur d'exemple » à refuser. La CI utilise une valeur factice |
| Validation des données | **zod** 4 (déjà prévu), aussi pour les variables Supabase |
| Supabase = adaptateur de stockage à écrire (#13) | `@supabase/supabase-js` et `@supabase/ssr` installés ; clients navigateur et serveur dans `src/lib/supabase` (variables validées par zod). Variables dans `.env.schema` : `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SERVICE_ROLE_KEY` (secret, à saisir par David dans Vercel). Le projet Supabase dédié existe. L'adaptateur de stockage reste à écrire (#13) |

### Fait

- **Socle** : Next.js 16.5 avec `cacheComponents` actif, CI GitHub Actions (qualité, tests, build, E2E, sécurité, verrou « CI OK »), 6 fichiers de tests unitaires et 3 d'intégration (Vitest), `check:contrast`.
- **Design system** : shadcn sur Base UI, atomes dans `src/components/atoms`, page `/design-system`, `docs/design-system.md`, `DESIGN.md`.
- **API** : oRPC contract-first (ADR 0001), route `/rpc`, contrat de santé, limiteur de débit (mémoire ou Upstash), `base.ts`.
- **Administration (maquette)** : gabarit `AdminTemplate`, barre latérale, `/admin` vide. **Aucune connexion.**
- **Déploiement** : Vercel avec les variables `ADMIN_PASSWORD`, `_VARLOCK_ENV_KEY`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.

### Pas encore fait (aucun ticket #4 à #14 n'est livré)

- Contexte serveur étendu, ports de stockage et de mail (mémoire), politiques de limitation nommées, `NOT_FOUND`, horloge injectable (#4). Le contexte actuel ne porte que `clientKey` et `rateLimiter`.
- Socle mobile (liste responsive, tailles tactiles, `StatusBadge`, `HoneypotField`, axe) (#14).
- Connexion `/admin`, `src/proxy.ts`, session signée (#5), blog, commentaires, modération, mot du freelancer, R&D, réalisations, formulaires, mails (#6 à #12).
- Adaptateurs Supabase et Resend, README complet (#13). Variables à ajouter à `.env.schema` : `ADMIN_EMAIL`, `ADMIN_SESSION_SECRET`, `RESEND_API_KEY`, `EMAIL_FROM`.

### Découpage : état

#14 et #4 en premier (aucune dépendance), puis #5, #6, puis le reste dans l'ordre des blocages.

### Point à trancher (David)

`SUPABASE_SERVICE_ROLE_KEY` et la création du schéma sur le projet Supabase techuniv sont des actions de David (spec) ; sans elles, le site fonctionne avec le stockage en mémoire (limite à documenter dans le README).


---
_Generated by [Claude Code](https://claude.ai/code)_
