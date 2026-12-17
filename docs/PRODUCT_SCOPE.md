# Périmètre — Phase 01 : site public

## Dans le périmètre (livré)

Site public de Gestion 360 : accueil, département, formations (liste, filtres, exploration par ambition,
comparateur, fiches), vie étudiante, actualités, événements, projets, galerie, Alumni, le BPG (mandat,
feuille de route 2027), contact, recherche, pages de connexion « en préparation », pages légales, 404.

## Hors périmètre (volontairement absent)

- Espaces Étudiant, Alumni, BPG : aucune authentification, aucun tableau de bord, aucun compte.
  `/espace/*` redirige vers `/connexion/*`, qui annonce honnêtement la préparation.
- Notes, moyennes, classements : jamais.
- Enseignants, administration, organigrammes : non présentés.
- Inscriptions, candidatures, billetterie, paiements, commentaires publics.
- CMS d'administration : les contenus sont des fichiers typés, prêts à migrer vers Supabase.

## Principes tenus

- Aucune donnée inventée : pas de personne, chiffre, date, témoignage, partenaire, contact ou lien social fictif.
- Un contenu absent masque sa section ou affiche un état vide sobre.
- Le programme 2027 est affiché comme prévisionnel, au mois près, sans date précise.
- Le formulaire de contact ne simule jamais un envoi.
