# Phases suivantes

Le site public a été construit pour qu'on ajoute les espaces sans refonte. Ordre conseillé :
authentification → CMS public → espace BPG → espace Étudiant → espace Alumni.

## 1. Authentification unifiée et rôles

- Supabase Auth est déjà installé (`src/lib/supabase/client.ts`, `server.ts`).
- Table `profiles` (id = `auth.users.id`) avec `role` : `etudiant`, `alumni`, `bpg_membre`, `bpg_admin`,
  plus `class_id` pour les étudiants. Un utilisateur peut avoir plusieurs rôles → table `user_roles`.
- `src/lib/supabase/proxy.ts` : remplacer la redirection actuelle par la lecture de session
  (`supabase.auth.getClaims()`), puis redirection vers `/connexion/<espace>` si absente ou si le rôle ne convient pas.
- Pages `/connexion/<espace>` : remplacer l'état « en préparation » par le formulaire (lien magique ou mot de passe).
- Côté base : RLS sur chaque table, politiques fondées sur `auth.uid()` et le rôle. Les pages ne font que refléter
  ces droits ; la sécurité est dans la base.

## 2. Structure des routes

```
src/app/(public)/          déjà là
src/app/(espace)/espace/etudiant/…   layout propre, sans le footer public
src/app/(espace)/espace/alumni/…
src/app/(espace)/espace/bpg/…
```

## 3. CMS du site public (dans l'espace BPG)

Créer les tables listées dans ARCHITECTURE.md, importer les contenus actuels de `src/content/`, puis réécrire
les fonctions de `lib/content/repository.ts` pour lire Supabase (les pages ne changent pas). Les schémas Zod
existants servent à valider les saisies. Revalidation des pages publiques à la publication (`revalidatePath`).
Images : Supabase Storage, avec le champ `authorized` et le crédit obligatoires.

## 4. Espace BPG

Gestion des contenus publics, des mandats (`mandates`, `mandate_members`, `commissions`, `annual_activities` :
la feuille de route publique se met à jour toute seule), secrétariat, finances, archives, lecture de
`contact_requests`. **Passation** : un mandat se clôt, le suivant hérite des archives et des accès sont transférés.

## 5. Espace Étudiant

Classes (`programs` → `classes` → `class_members`), emploi du temps (`schedule_slots`), matières, ressources
(Storage, accès par classe), agenda et échéances. **Aucune note ni moyenne** (exclu du projet).

**Discussions temps réel** : Supabase Realtime sur `messages` (canal par classe), RLS « membre de la classe ».
Réactions (`message_reactions`), emojis Unicode natifs. **Stickers** : table `stickers` (statiques WebP, animés
WebP/Lottie), import par l'utilisateur avec contrôle de type et de taille côté serveur, modération par le BPG.

## 6. Espace Alumni

Profils professionnels (visibilité choisie par champ), promotions, annuaire réservé aux membres connectés
(jamais public), opportunités, événements, puis mentorat (mise en relation étudiant ↔ Alumni avec accord des deux).

## Points d'attention

- Revoir la CSP (nonces) quand des pages dynamiques authentifiées arrivent.
- Limitation de débit partagée (pas en mémoire) dès qu'il y a des écritures.
- Formalités de protection des données (CDP) avant d'ouvrir les comptes.
