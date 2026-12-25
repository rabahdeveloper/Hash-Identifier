# 🔍 Hash Identifier

> Application web minimaliste pour identifier les algorithmes de hash à partir de leur format.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646cff?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?logo=tailwindcss&logoColor=white)

---

## ✨ Aperçu

**Hash Identifier** est un outil léger et 100 % client qui analyse une chaîne de caractères et devine les algorithmes de hash compatibles (MD5, SHA-1, SHA-256, SHA-512, NTLM, RIPEMD-160, etc.).

Aucune donnée n'est envoyée sur un serveur — tout est traité localement dans le navigateur.

---

## 🎯 Fonctionnalités

- ✅ **Détection automatique** des algorithmes de hash par longueur et pattern hexadécimal
- ✅ **Base de 15+ algorithmes** : MD5, SHA-1, SHA-2 (224/256/384/512), SHA-3, RIPEMD-160, Whirlpool, NTLM, CRC32, MySQL5
- ✅ **Compteur de caractères** en temps réel
- ✅ **Résultats multiples** quand plusieurs algorithmes partagent le même format (ex : MD5 vs NTLM)
- ✅ **Interface sobre** — design épuré, mode sombre natif
- ✅ **Zéro dépendance backend** — traitement 100 % côté client
- ✅ **Responsive** — utilisable sur mobile, tablette et desktop

---

## 🖼️ Screenshot

> *Ajoutez ici une capture d'écran de l'application*

```
┌─────────────────────────────────────────────┐
│  ● hash.id                            v1.0  │
├─────────────────────────────────────────────┤
│                                             │
│  Hash Identifier                            │
│  Collez un hash ci-dessous pour identifier  │
│  les algorithmes correspondants.            │
│                                             │
│  ┌───────────────────────────────────────┐  │
│  │ ENTRÉE                        32 chars│  │
│  ├───────────────────────────────────────┤  │
│  │ 5d41402abc4b2a76b9719d911017c592      │  │
│  ├───────────────────────────────────────┤  │
│  │ Effacer                  [Identifier] │  │
│  └───────────────────────────────────────┘  │
│                                             │
│  RÉSULTAT ─────────────────────────────     │
│  ┌───────────────────────────────────────┐  │
│  │ ● MD5                          32 chars│ │
│  ├───────────────────────────────────────┤  │
│  │ ● NTLM                         32 chars│ │
│  └───────────────────────────────────────┘  │
│                                             │
└─────────────────────────────────────────────┘
```

---

## 🚀 Installation

### Prérequis

- **Node.js** ≥ 18
- **npm** ≥ 9 (ou pnpm / yarn)

### Étapes

```bash
# 1. Cloner le dépôt
git clone https://github.com/votre-username/hash-identifier.git
cd hash-identifier

# 2. Installer les dépendances
npm install

# 3. Lancer le serveur de développement
npm run dev
```

L'application sera disponible sur **http://localhost:5173**

### Build de production

```bash
npm run build
npm run preview
```

Les fichiers optimisés seront générés dans le dossier `dist/`.

---

## 🧠 Algorithmes supportés

| Algorithme     | Longueur (hex) | Catégorie   |
| -------------- | -------------- | ----------- |
| CRC32          | 8              | checksum    |
| MD5            | 32             | hash        |
| NTLM           | 32             | windows     |
| SHA-1          | 40             | hash        |
| RIPEMD-160     | 40             | hash        |
| MySQL5         | 40 (préfixé `*`) | database  |
| SHA-224        | 56             | hash        |
| SHA3-224       | 56             | hash        |
| SHA-256        | 64             | hash        |
| SHA3-256       | 64             | hash        |
| SHA-384        | 96             | hash        |
| SHA3-384       | 96             | hash        |
| SHA-512        | 128            | hash        |
| SHA3-512       | 128            | hash        |
| Whirlpool      | 128            | hash        |

> ⚠️ **Note** : L'identification est basée sur le **format** (longueur + pattern hexadécimal). Plusieurs algorithmes peuvent partager le même format (ex : MD5 et NTLM = 32 caractères). Cet outil ne peut pas garantir l'algorithme exact — il fournit les **candidats probables**.

---

## 🛠️ Stack technique

- **[React 18](https://react.dev/)** — UI déclarative
- **[Vite 5](https://vitejs.dev/)** — build ultra-rapide
- **[Tailwind CSS 3](https://tailwindcss.com/)** — design utilitaire
- **[Inter](https://rsms.me/inter/)** + **[JetBrains Mono](https://www.jetbrains.com/lp/mono/)** — typographie

Aucune librairie externe de crypto n'est utilisée : la détection repose uniquement sur des **expressions régulières** et des **comparaisons de longueur**.

---

## 📁 Structure du projet

```
hash-identifier/
├── public/
│   └── favicon.svg
├── src/
│   ├── App.jsx          # Composant principal
│   ├── main.jsx         # Point d'entrée React
│   └── index.css        # Styles Tailwind + fonts
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── README.md
```

---

## 🧩 Ajouter un algorithme

Pour supporter un nouvel algorithme, ajoutez une entrée dans `HASH_DB` (dans `src/App.jsx`) :

```js
{
  name: 'NomAlgo',
  length: 64,
  regex: /^[a-f0-9]{64}$/i,
  category: 'hash',
}
```

Puis mettez à jour le tableau dans ce README.

---

## 🤝 Contribution

Les contributions sont les bienvenues !

```bash
# 1. Fork le projet
# 2. Créer une branche
git checkout -b feature/nouvel-algo

# 3. Commit
git commit -m "feat: ajout de l'algorithme X"

# 4. Push
git push origin feature/nouvel-algo

# 5. Ouvrir une Pull Request
```

### Convention de commit

Ce projet suit [Conventional Commits](https://www.conventionalcommits.org/) :

- `feat:` nouvelle fonctionnalité
- `fix:` correction de bug
- `docs:` documentation
- `style:` formatage
- `refactor:` refactorisation
- `chore:` maintenance

---

## 🐛 Signaler un bug

Ouvrez une [issue](../../issues) en précisant :

1. Le hash utilisé (ou un exemple similaire)
2. Le résultat attendu
3. Le résultat obtenu
4. Le navigateur / OS

---

## 📄 Licence

Ce projet est distribué sous licence **MIT**. Voir [LICENSE](LICENSE) pour plus d'informations.

---

## 🙏 Remerciements

- Inspiration : [`hash-identifier`](https://github.com/blackploit/hash-identifier) (outil CLI)
- Typographie : [Inter](https://rsms.me/inter/) & [JetBrains Mono](https://www.jetbrains.com/lp/mono/)
- Icônes : [Lucide](https://lucide.dev/) *(si ajoutées plus tard)*

---

<p align="center">
  <sub>Fait avec ❤️ et beaucoup de café</sub>
</p>
```

---

## 📌 Conseils pour la publication sur GitHub

1. **Créez le repo** sur GitHub (public ou privé)
2. **Poussez le code** :
   ```bash
   git init
   git add .
   git commit -m "chore: initial commit"
   git branch -M main
   git remote add origin https://github.com/votre-username/hash-identifier.git
   git push -u origin main
   ```
3. **Ajoutez une licence** : cliquez sur `Add file → Create new file`, nommez-le `LICENSE`, GitHub vous proposera un template MIT.
4. **Ajoutez une description** dans la sidebar : *"Outil minimaliste pour identifier les algorithmes de hash (MD5, SHA, NTLM…)"*
5. **Ajoutez des topics** : `react`, `vite`, `tailwindcss`, `hash`, `security`, `cybersecurity`, `osint`, `ctf`
6. **Ajoutez un `.gitignore`** :
   ```
   node_modules/
   dist/
   .env
   .DS_Store
   *.log
   ```
7. **Ajoutez un `.editorconfig`** pour la cohérence entre contributeurs.

Le README est prêt à être collé tel quel sur GitHub — il est formaté en Markdown standard avec badges, tableaux, blocs de code et section contribution. 🚀
