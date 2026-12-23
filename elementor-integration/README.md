# Care Privé Paris — dossier d'intégration WordPress / Elementor

Ce dossier autonome contient les 36 pages HTML localisées de Care Privé Paris (12 pages × FR, EN, ES), à partir du commit de production `9b059ca57a476713df58d9b0ad58a9fa349aef1f`. Il est indépendant du site public. Ne pas fusionner cette branche avec `main`.

## 1. Où trouver les contenus

- `site/` : ouvrir à la racine d'un serveur HTTP statique. Le français est à la racine, l'anglais sous `/en/`, l'espagnol sous `/es/`. Chaque page a son HTML complet, y compris la traduction, sans exécution de JavaScript pour lire les textes.
- `pages.csv` et `pages.json` : inventaire des 36 pages, titres et méta-descriptions, équivalences FR/EN/ES, chemins, fichiers HTML.
- `contenus-structures.json` : contenu par section pour faciliter la reconstruction, titres, paragraphes, liens et images. Le HTML reste la référence complète (formulaires, accordéons, SVG, styles, etc.).
- `site/assets/` : images, logo, polices Gilda Display et Lato, vidéo hero MP4 720p optimisée, Lenis et licences existantes. Les 22 ressources photographiques externes référencées ont également été récupérées pour éviter les dépendances au chargement depuis un CDN tiers. `sources-images-externes.json` conserve les URL d'origine ; respecter leurs licences et vérifier les droits avant publication.
- `site/*.css` et scripts d'animation : références de styles, responsive et interactions. Le code de changement dynamique des langues a été retiré de `script.js` dans ce dossier seulement.
- `verification.json`, `verification-liens.json` : résultats des vérifications.

Pour consulter le résultat local : `cd site && python -m http.server 8000` puis ouvrir http://localhost:8000/.

## 2. Reconstruction dans WordPress

1. Créer ou utiliser l'installation WordPress de Care Privé Paris. Le propriétaire installe et active Elementor et Elementor Pro avec sa licence. Ne pas acheter d'extensions ni activer de service payant.
2. Créer les 36 pages WordPress en respectant les routes du manifeste, avec les pages racines EN et ES et leurs pages enfants. L'accueil FR reste à /. Les slugs sont des propositions cohérentes ; vérifier la configuration des permaliens WordPress et les collisions.
3. Utiliser **des conteneurs et widgets Elementor réellement éditables** : Heading, Text Editor, Image, Video / background video, Button, Icon, Accordion, Form (lorsqu'il sera configuré), etc. Ne pas coller une page entière dans un widget HTML, un iframe, un shortcode ou un template PHP non éditable. Utiliser un widget HTML/CSS/JS dédié uniquement pour une animation que les widgets natifs ne peuvent pas reproduire ; conserver le contenu et les médias dans les widgets natifs.
4. Recréer les en-têtes/pieds de page avec les modèles Elementor Theme Builder, un jeu par langue, et paramétrer les conditions d'affichage pour les pages correspondantes. Utiliser les menus de la bonne langue et les équivalences FR/EN/ES du manifeste. Aucun WPML et aucun changement de langue par JavaScript. Le texte de chaque page doit rester éditable.
5. Importer les médias utiles dans la médiathèque WordPress, puis les rattacher aux widgets correspondants. Conserver la vidéo optimisée (autoplay muted, playsinline, loop), les images et leurs textes alternatifs, les liens, la charte et les animations approuvées. Reproduire visuellement les pages sur desktop, tablette et mobile. Éviter les animations bloquantes et conserver le respect de prefers-reduced-motion.
6. Configurer les titres, descriptions, canonicals et hreflang réciproques par page sur le domaine officiel **à confirmer**, sans dupliquer les contenus FR/EN/ES. Les tags absolus ne sont volontairement pas inventés.
7. Vérifier les liens, le menu mobile, les appels téléphoniques/e-mails, les réseaux, les 3 pages légales par langue. Le formulaire de contact actuel ne transmet pas de courrier ; vérifier avec le propriétaire la configuration réelle avant toute collecte ou activation. Ne demander aucune donnée médicale via un formulaire non sécurisé.
8. Les mentions légales contiennent encore des champs à compléter avec les coordonnées officielles de l'entreprise. Hostinger est identifié selon les conditions françaises ; confirmer l'entité sur la facture. Les mentions de stockage de préférence de langue ont été adaptées dans cette copie à une navigation par URL, sans stockage de nouvelle préférence. Vérifier à nouveau les cookies et la politique de confidentialité après installation des plugins, avant mise en ligne. Le site public n'a pas été modifié.
9. Effectuer un contrôle avec le propriétaire avant mise en production. Ne pas écraser le dépôt principal ni déployer la référence HTML comme site final : l'objectif est un **site WordPress Elementor natif, modifiable**.

## 3. Attendu final

36 pages éditables, 3 menus et pieds de page localisés, navigation de langue réelle, contenu et visuel conformes, aucune dépendance à WPML, aucune information fictive, pas de dépense non autorisée.
