# Manu — Portfolio

> *Engineering the Predictive Future.*

A minimal, dark-mode personal portfolio built with React. Clean typography, subtle animations, and zero clutter.

---

## Live

🔗 [manu-portfolio.vercel.app](https://manu-portfolio.vercel.app)

---

## Stack

| Layer | Tech |
|---|---|
| Framework | React 18 |
| Styling | Tailwind CSS + inline CSS variables |
| Icons | Lucide React |
| Fonts | Playfair Display · DM Sans |
| Hosting | Vercel |

---

## Sections

- **Hero** — Name, title, two CTAs
- **Stack** — Languages, AI/ML, Cloud, Web technologies
- **Projects** — Predictive Maintenance · Habit Tracker · Log Analyzer
- **Timeline** — Education and internship experience
- **Contact** — Email, GitHub, LinkedIn

---

## Run Locally

```bash
# Clone the repo
git clone https://github.com/manunaik111/manu-portfolio.git
cd manu-portfolio

# Install dependencies
npm install

# Start dev server
npm start
```

Opens at `http://localhost:3000`

---

## Project Structure

```
manu-portfolio/
├── public/
├── src/
│   ├── App.jsx       ← all components and styles
│   └── index.js
├── tailwind.config.js
└── package.json
```

---

## Customisation

All content lives at the top of `App.jsx` in three arrays:

```js
const STACK    = [ ... ]   // tech chips
const PROJECTS = [ ... ]   // project cards  ← update link: "#" with real URLs
const TIMELINE = [ ... ]   // experience items
```

---

## Deploy

```bash
git add .
git commit -m "update"
git push
```

Vercel auto-deploys on every push. No manual steps needed.

---

## Contact

**Manu P Naik**
· [manupnaik639@gmail.com](mailto:manupnaik639@gmail.com)
· [LinkedIn](https://www.linkedin.com/in/manu-naik-73bb702a7)
· [GitHub](https://github.com/manunaik111)
