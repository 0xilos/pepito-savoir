# Pépito Savoir

Appli Android façon fil vertical : un nouveau savoir à chaque swipe (culture G + révisions BTS SIO SISR).

- `www/` : l'appli (HTML, savoirs dans `facts.json`, icônes)
- `android/` : projet Android (Capacitor)
- `.github/workflows/build-apk.yml` : compile l'APK automatiquement sur GitHub

## Récupérer l'APK
Le plus simple : https://github.com/0xilos/pepito-savoir/releases/latest → `PepitoSavoir.apk`.

Sinon :
1. Pousse ce dossier dans un dépôt GitHub (branche `main`).
2. Onglet **Actions** → « Construire l'APK Pépito Savoir » → attends la coche verte.
3. En bas de la page du build, télécharge **PepitoSavoir-apk** (un zip qui contient `PepitoSavoir.apk`).
4. Sur le téléphone, ouvre le fichier .apk et autorise l'installation depuis cette source.

## Ajouter des savoirs
Modifie `www/facts.json`, pousse : GitHub recompile l'APK.
Format d'un savoir : `["code_theme","chiffre-choc","Titre","Texte","Détail",["Question","Bonne réponse","Fausse","Fausse"]]` (quiz ou `null`).

## Comptes et sauvegarde de la progression
Les comptes utilisent Supabase (gratuit). Une seule fois :
1. Crée un projet sur https://supabase.com. (déjà fait : projet `pepito-savoir`, réf. pgsacncckfngyezadqsb)
2. SQL Editor → colle le contenu de `supabase.sql` → Run.
3. Authentication → Sign In / Providers → Email : désactive « Confirm email » (plus simple sur mobile).
4. Project Settings → API : copie la Project URL et la clé `anon` public dans `www/config.js`, puis pousse.

Synchronisé : série, savoirs vus, favoris, likes, quiz réussis, thèmes choisis. Sans compte, tout reste sur le téléphone.
