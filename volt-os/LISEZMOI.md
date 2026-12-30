# Volt OS

Ton système Linux : léger, en français, disposé comme Windows, avec bureautique, Steam, GeForce NOW, outils Kali, VPN et Tor. Il est construit sur Debian 13.

**À savoir avant de commencer.** Les scripts ont été vérifiés un par un, mais l'ISO n'a encore jamais été fabriquée ni démarrée. La première fabrication peut échouer sur un détail. Garde alors le message d'erreur : c'est lui qui permet de corriger.

## 1. Fabriquer l'ISO avec GitHub (gratuit, possible depuis un téléphone)

1. Crée un compte sur github.com, puis un dépôt **public** (New repository). En public, la fabrication est gratuite et illimitée.
2. Dans le dépôt : Add file → Upload files → envoie `volt-os.zip` → Commit changes.
3. Add file → Create new file. Nom du fichier, exactement : `.github/workflows/iso.yml`. Colle le contenu de `iso.yml` → Commit changes.
4. Onglet **Actions** : la fabrication démarre seule. Compte une à deux heures.
5. Ouvre-la une fois terminée. En bas de la page, télécharge **photos-et-journal** (des photos du système en train de démarrer), puis **iso** depuis ton PC.

Le dépôt est public : n'y mets aucun mot de passe ni fichier personnel.

## 2. Préparer la clé USB

- Clé de 8 Go minimum. Elle sera effacée.
- Extrais le fichier `.iso` du zip téléchargé.
- Écris-le avec balenaEtcher, ou avec Rufus en choisissant « mode image DD ».

## 3. Essayer sans rien installer

1. Éteins le PC, branche la clé, rallume en appuyant sur la touche du menu de démarrage (souvent F12, F9, F8 ou Échap).
2. Choisis la clé. Le système démarre sans toucher à ton disque.
3. Vérifie le Wi-Fi, le son, le pavé tactile et la luminosité. Si on te demande un mot de passe : `live`.

Si le Wi-Fi ne marche pas à cette étape, n'installe pas encore.

Sur un ASUS ROG :
- Touche du menu de démarrage : Échap. Touche du BIOS : F2.
- Écran noir ou figé ? Redémarre et choisis la ligne « fail-safe » du menu de la clé.
- C'est normal si les jeux sont lents en mode essai : le pilote NVIDIA s'installe après.

## 4. Installer

**Avant, sauvegarde tes fichiers sur un disque externe.** Une erreur ici efface tout le PC.

Si tu gardes Windows à côté :
- Dans Windows, cherche « BitLocker » ou « Chiffrement de l'appareil ». Désactive-le, ou note la clé de récupération. Sinon, Windows peut te la réclamer au prochain démarrage.
- Désactive le démarrage rapide de Windows.
- Libère au moins 80 Go avec « Gestion des disques », ou 120 Go si tu veux tous les outils Kali.

Ensuite, reste connecté à Internet et ouvre « Install Debian » sur le Bureau :
- « Installer à côté » garde Windows. « Effacer le disque » supprime tout.
- Coche **Chiffrer le système** et choisis une longue phrase secrète. Au démarrage, elle peut être demandée avec un clavier **qwerty**. N'utilise donc que des lettres placées pareil sur les deux claviers : b c d e f g h i j k l n o p r s t u v x y. Évite a, q, z, w, m, les chiffres et les symboles.
- Si tu perds cette phrase, tes fichiers sont perdus.

## 5. Après l'installation

Ouvre **Centre Volt OS** sur le Bureau : mise à jour, puis pilote NVIDIA (et redémarrage), puis Steam, GeForce NOW, Kali, VPN et Tor. Le fichier **tuto** est sur le Bureau. Dans un terminal, `tuto wifi` y cherche un mot et `bilan` vérifie ta sécurité.

## Plan B, sans fabriquer d'ISO

1. Installe Debian 13 avec le bureau Xfce (debian.org, image « live » Xfce).
2. Copie le dossier `volt-os` dessus et ouvre un terminal dedans.
3. Lance `sudo bash installer-sur-debian.sh`, puis redémarre.

Tu obtiens le même système. C'est aussi la solution si la fabrication bloque.

## Personnaliser

| Tu veux changer… | Modifie… |
|---|---|
| Le nom | `reglages.conf` |
| Les logiciels | `paquets.txt` |
| Le tuto | `tuto/commandes.txt`, `tuto/kali.txt`, `tuto/guides.json` |
| Le fond d'écran | `systeme/usr/share/volt/fond.png` |
| La barre des tâches | `systeme/etc/skel/.config/xfce4/…/xfce4-panel.xml` |

Refais ensuite le zip du dossier `volt-os` et renvoie-le sur GitHub sous le même nom.
