# Volt OS

Ton système Linux : léger, en français, disposé comme Windows, avec bureautique, Steam, GeForce NOW, outils Kali, VPN et Tor. Il est construit sur Debian 13.

**À savoir avant de commencer.** Ce système est tout neuf. Essaie-le depuis la clé USB, et sauvegarde tes fichiers avant de l'installer.

## 1. Télécharger l'ISO

L'ISO se fabrique toute seule à chaque modification du projet, en une à deux heures.

1. Sur ton PC, connecte-toi à GitHub et ouvre l'onglet **Actions** du dépôt.
2. Ouvre la fabrication la plus récente marquée d'une coche verte.
3. En bas de la page, regarde d'abord **photos-et-journal** : ce sont des photos du système en train de démarrer. Télécharge ensuite **iso**.

L'ISO reste disponible 90 jours au plus. Pour en refaire une : Actions → Fabriquer mon ISO → Run workflow.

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

### Si tu gardes Windows (dual boot)

D'abord dans Windows :
1. Cherche « BitLocker » ou « Chiffrement de l'appareil ». Note la clé de récupération, puis désactive-le et attends la fin du déchiffrement. Sinon, Windows peut réclamer cette clé au prochain démarrage.
2. Panneau de configuration → Options d'alimentation → Choisir l'action des boutons d'alimentation → décoche « Activer le démarrage rapide ».
3. Clic droit sur le menu Démarrer → Gestion des disques → clic droit sur C: → Réduire le volume. Libère au moins 80 Go (80000 Mo), ou 120 Go pour tous les outils Kali. Laisse cet espace **non alloué**, ne le formate pas.
4. Éteins complètement le PC.

Si Windows refuse de libérer assez de place (« Réduire » reste gris) : démarre sur la clé, ouvre **GParted**, choisis ton disque, clique sur la partition de Windows puis sur l'icône →•. Tape la nouvelle taille et laisse « Espace libre précédent » à 0. Valide avec la coche ✓. N'ouvre pas la partition de Windows avant, et redémarre une fois sous Windows juste après.

Puis dans l'installateur, à l'étape « Partitions » :
1. Vérifie que le bon disque est sélectionné en haut.
2. Choisis **« Remplacer une partition »**, puis clique sur **« Espace libre »** (en gris) dans la barre « Actuel ».
3. Dans la barre « Après », toutes les partitions de Windows doivent être encore là. Seul l'espace libre doit avoir changé.
4. N'utilise ni « Installer à côté » (il rétrécit une partition de Windows), ni « Effacer le disque » (il supprime tout).

Au démarrage, un menu te propose « Debian GNU/Linux », qui est Volt OS, ou « Windows Boot Manager ». Avec le chiffrement, la phrase secrète est demandée avant ce menu. Pour aller droit à Windows, appuie sur Échap à l'allumage et choisis Windows Boot Manager.

### Si la phrase secrète est refusée au démarrage

Tu arrives sur `grub>`. Fais Ctrl+Alt+Suppr et retape-la : à ce moment, le clavier est en qwerty. Pour écrire a, appuie sur Q ; pour q, sur A ; pour z, sur W ; pour w, sur Z ; pour m, sur la virgule. Les chiffres se tapent sans Maj.

### Dans tous les cas

Reste connecté à Internet et ouvre « Installer Volt OS » sur le Bureau. Il analyse tes disques pendant une minute environ : c'est normal que « Suivant » reste gris. Ensuite :
- « Effacer le disque » supprime tout, Windows compris. À choisir seulement si tu ne veux plus de Windows.
- Coche **Chiffrer le système** et choisis une longue phrase secrète. Au démarrage, elle peut être demandée avec un clavier **qwerty**. N'utilise donc que des lettres placées pareil sur les deux claviers : b c d e f g h i j k l n o p r s t u v x y. Évite a, q, z, w, m, les chiffres et les symboles.
- Si tu perds cette phrase, tes fichiers sont perdus.
- Au démarrage, un écran noir affiche « Enter passphrase ». Tape la phrase (rien ne s'affiche, c'est normal), valide, et patiente : l'écran peut rester noir une minute.

## 5. Après l'installation

Ouvre **Centre Volt OS** sur le Bureau : mise à jour, puis pilote NVIDIA (et redémarrage), puis Steam, GeForce NOW, Jarvis (assistant vocal, Windows+J), Atelier (automate OpenPLC et machine virtuelle), Kali, VPN et Tor. Le fichier **tuto** est sur le Bureau. Dans un terminal, `tuto wifi` y cherche un mot et `bilan` vérifie ta sécurité.

## Plan B, sans fabriquer d'ISO

1. Télécharge l'image « live » Xfce de Debian 13 sur debian.org, mets-la sur une clé USB (partie 2), puis essaie et installe comme aux parties 3 et 4.
2. Une fois Debian installé et connecté à Internet, ouvre un terminal et tape ces lignes une par une :

```
sudo apt update
sudo apt install -y git
git clone https://github.com/anthoggg/volt-os
cd volt-os/volt-os
sudo bash installer-sur-debian.sh
```

3. Redémarre. Tu obtiens le même système, avec les mises à jour par `volt-maj`.

## Personnaliser

| Tu veux changer… | Modifie… |
|---|---|
| Le nom | `reglages.conf` |
| Les logiciels | `paquets.txt` |
| Le tuto | `tuto/commandes.txt`, `tuto/kali.txt`, `tuto/guides.json` |
| Le fond d'écran | `systeme/usr/share/volt/fond.png` |
| La barre des tâches | `systeme/etc/skel/.config/xfce4/…/xfce4-panel.xml` |

Une fois la modification sur GitHub, tape `volt-maj` sur ton PC : il montre ce qui a changé, puis l'applique après ton accord. Pas besoin de réinstaller.
