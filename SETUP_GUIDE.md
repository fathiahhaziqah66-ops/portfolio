# 🌸 Haz's Portfolio — Complete Beginner Setup Guide
### From zero to live website, baby-steps edition

---

## 📋 What You'll End Up With
- Your portfolio running on your laptop
- Code saved on GitHub (so you never lose it)
- A live public URL to share with anyone

---

## PART 1 — Install the Tools (One-Time Setup)

### Step 1: Install Node.js

Node.js lets your laptop run the React code.

1. Go to **https://nodejs.org**
2. Click the big **"LTS"** button (Long Term Support — the stable one)
3. Download and run the installer
4. Keep clicking **Next → Next → Install**
5. When it's done, open **Command Prompt** (Windows) or **Terminal** (Mac):
   - Windows: Press `Win + R`, type `cmd`, press Enter
   - Mac: Press `Cmd + Space`, type `Terminal`, press Enter
6. Type this and press Enter:
   ```
   node --version
   ```
7. You should see something like `v20.x.x` — if yes, Node.js is installed! ✅

---

### Step 2: Install VS Code

VS Code is the app where you'll write and edit your code.

1. Go to **https://code.visualstudio.com**
2. Click the big download button for your operating system
3. Install it (default options are fine)
4. Open VS Code — it should look like a dark editor window

**Recommended extensions to install (inside VS Code):**
- Click the 4-squares icon on the left sidebar (Extensions)
- Search and install these one by one:
  - **Prettier** — auto-formats your code nicely
  - **ES7+ React/Redux/React-Native snippets** — shortcuts for React
  - **Tailwind CSS IntelliSense** — helps with Tailwind classes
  - **GitLens** — shows git info inside VS Code

---

### Step 3: Create a GitHub Account

GitHub is where your code lives online (like Google Drive but for code).

1. Go to **https://github.com**
2. Click **Sign up**
3. Enter your email, create a password, choose a username
   - Suggestion: something professional like `fathiahhaziqah` or `haziqahharon`
4. Verify your email address
5. You now have a GitHub account! ✅

---

### Step 4: Install Git

Git is the tool that connects VS Code to GitHub.

1. Go to **https://git-scm.com/downloads**
2. Download for your OS and install (keep all default options)
3. In your Terminal/Command Prompt, type:
   ```
   git --version
   ```
4. You should see `git version 2.x.x` ✅

**Tell Git who you are** (one-time setup):
```bash
git config --global user.name "Fathiah Haziqah"
git config --global user.email "your-email@gmail.com"
```
Replace with your actual name and the email you used for GitHub.

---

## PART 2 — Setting Up Your Portfolio

### Step 5: Get the Portfolio Code

You received a folder called `HazPortfolio`. This is your portfolio code.

1. Copy the `HazPortfolio` folder somewhere easy to find, like:
   - `C:\Users\YourName\Documents\HazPortfolio` (Windows)
   - `/Users/YourName/Documents/HazPortfolio` (Mac)

2. Open VS Code
3. Click **File → Open Folder**
4. Navigate to and select the `HazPortfolio` folder
5. Click **Select Folder**

You should now see the folder structure on the left sidebar in VS Code.

---

### Step 6: Open the Terminal Inside VS Code

1. In VS Code, click **Terminal → New Terminal** (top menu)
2. A terminal panel opens at the bottom of VS Code
3. Make sure it shows the path ending in `HazPortfolio`

---

### Step 7: Install Dependencies

Your portfolio uses many libraries. This command downloads them all:

```bash
npm install
```

Type it in the VS Code terminal and press Enter.
Wait for it to finish — you'll see a progress bar and eventually `added XXX packages`.

> ⚠️ If you see a warning about `peer deps`, don't worry. Try:
> ```bash
> npm install --legacy-peer-deps
> ```

---

### Step 8: Run the Portfolio Locally

```bash
npm run dev
```

After a few seconds you'll see:
```
  VITE v5.x.x  ready in XXX ms

  ➜  Local:   http://localhost:5173/
```

Open **http://localhost:5173** in your browser. Your portfolio is running! 🎉

> To stop it: press `Ctrl + C` in the terminal.

---

## PART 3 — Personalise Your Portfolio

### Step 9: Update Your Information

All your personal info lives in ONE file:

```
src/data/portfolioData.js
```

Open it in VS Code (click it in the left sidebar).

**Things to update:**

```javascript
export const PERSONAL_INFO = {
  name: "Fathiah Haziqah",          // ← Your name (already set)
  email: "your-email@gmail.com",     // ← Your real email
  github: "https://github.com/YOUR-USERNAME",   // ← Your GitHub URL
  linkedin: "https://linkedin.com/in/YOUR-ID",  // ← Your LinkedIn URL
  // ...
};

export const STATS = [
  { value: "3.xx",  label: "CGPA", ...},  // ← Put your real CGPA here!
  // ...
];
```

After saving, your browser will auto-refresh with the changes.

---

### Step 10: Add Your Profile Photo

1. Find a good photo of yourself (JPG or PNG, at least 500×500 pixels)
2. Rename it to `profile.jpg`
3. Copy it into the `public/` folder of your project:
   ```
   HazPortfolio/
   └── public/
       └── profile.jpg   ← Put it here
   ```
4. The photo will appear automatically in the Home and About sections

---

### Step 11: Add Project Screenshots & GIFs

For each project, put image/gif files in `public/projects/`:

```
public/
└── projects/
    ├── spending-tracker.jpg    ← Screenshot of Spending Tracker
    ├── healthymeal.jpg         ← Screenshot of HealthyMeal
    ├── smpweb.jpg
    ├── western-restaurant.jpg
    ├── ukmride.jpg
    ├── hazbakery.jpg
    ├── wedding.jpg
    ├── quiz-game.jpg
    └── smtp.jpg
```

**Tips for screenshots:**
- Take screenshots inside your emulator or real phone
- Crop to show the main screen clearly
- GIF files also work! (rename them to `.gif` and update the filename in `portfolioData.js`)

To use a GIF, in `portfolioData.js` change:
```javascript
image: "/projects/spending-tracker.gif",  // ← change .jpg to .gif
```

---

### Step 12: Add Certificate Files

Copy your certificate PDFs into `public/certificates/`:

```
public/
└── certificates/
    ├── ec-council-dse.pdf
    ├── cisco-intro-cybersecurity.pdf
    ├── cisco-ctm.pdf
    ├── rh124.pdf
    ├── rh134.pdf
    ├── topcoders-python.pdf
    └── kem-komputeran.pdf
```

The filenames must match what's in `portfolioData.js` (under `CERTIFICATIONS`).

---

### Step 13: Adding a New Project or Certificate

**To add a new project**, open `src/data/portfolioData.js` and add to the `PROJECTS` array:

```javascript
{
  id: "my-new-project",          // unique ID, no spaces
  title: "My New Project",
  category: "Mobile Development",
  tags: ["Kotlin", "Firebase"],
  image: "/projects/my-new-project.jpg",
  demoVideos: ["https://youtu.be/YOUR-VIDEO-ID"],
  liveLink: "",
  context:   "What this project is about...",
  problem:   "What problem it solves...",
  mission:   "What the goal was...",
  approach:  "How you built it...",
},
```

**To add a new certificate**, add to the `CERTIFICATIONS` array:

```javascript
{
  id: "new-cert",
  title: "Certificate Name",
  issuer: "Issuing Organization",
  date: "June 2026",
  certNumber: "12345",
  file: "/certificates/new-cert.pdf",
  color: "#ec4899",   // any hex colour
},
```

---

## PART 4 — Save to GitHub

### Step 14: Create a GitHub Repository

1. Go to **https://github.com** and log in
2. Click the **+** button (top right) → **New repository**
3. Fill in:
   - **Repository name:** `portfolio` (or anything you like)
   - **Description:** "My personal portfolio website"
   - **Visibility:** Public (so people can see it)
   - **Do NOT** check "Initialize this repository with a README"
4. Click **Create repository**
5. You'll see a page with commands — keep this page open

---

### Step 15: Connect Your Code to GitHub

In VS Code's terminal (make sure you're in the `HazPortfolio` folder):

```bash
git init
git add .
git commit -m "Initial commit — my portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/portfolio.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username and `portfolio` with your repo name.

When it asks for your GitHub password, use a **Personal Access Token** instead:
- Go to GitHub → Settings → Developer Settings → Personal Access Tokens → Tokens (classic)
- Click Generate New Token → set expiry → check "repo" scope → Generate
- Copy the token and paste it as your password

After this, your code is on GitHub! ✅

---

### Step 16: Saving Future Changes

Every time you make changes and want to save them to GitHub:

```bash
git add .
git commit -m "Describe what you changed"
git push
```

Example commit messages:
- `"Add profile photo"`
- `"Update CGPA to 3.82"`
- `"Add HealthyMeal screenshots"`

---

## PART 5 — Deploy Live (Free!)

### Step 17: Deploy on Vercel

Vercel hosts your site for free and gives you a public URL.

1. Go to **https://vercel.com**
2. Click **Sign Up** → **Continue with GitHub**
3. Authorize Vercel to access your GitHub
4. Click **Add New Project**
5. Find your portfolio repository in the list → click **Import**
6. Vercel auto-detects it's a Vite project ✅
7. Keep all default settings → click **Deploy**
8. Wait 1–2 minutes...
9. You get a URL like `https://portfolio-yourname.vercel.app` 🎉

**Every time you push to GitHub, Vercel auto-redeploys.** No extra steps needed!

**Custom domain (optional):** If you have your own domain (e.g., `haziqah.dev`), go to your Vercel project settings → Domains → add it.

---

## PART 6 — Quick Reference

### Common Commands

| What you want to do | Command |
|---------------------|---------|
| Start local preview | `npm run dev` |
| Build for production | `npm run build` |
| Save changes to GitHub | `git add . && git commit -m "message" && git push` |
| Check what's changed | `git status` |

### File Map

```
HazPortfolio/
├── public/
│   ├── profile.jpg              ← Your profile photo
│   ├── projects/                ← Project screenshots/GIFs
│   └── certificates/            ← Certificate PDFs
├── src/
│   ├── data/
│   │   └── portfolioData.js     ← 🌸 MAIN FILE — edit all your info here
│   ├── Pages/
│   │   ├── Home.jsx             ← Hero section
│   │   ├── About.jsx            ← About section
│   │   ├── Projects.jsx         ← Projects grid + modal
│   │   ├── Certifications.jsx   ← Certs grid + modal
│   │   └── Contact.jsx          ← Contact section
│   ├── components/
│   │   ├── Navbar.jsx           ← Navigation bar
│   │   ├── Background.jsx       ← Pink animated background
│   │   └── Footer.jsx           ← Footer
│   ├── App.jsx                  ← Puts all pages together
│   └── index.css                ← Global styles (pink theme)
└── package.json                 ← Project config
```

### Quick Edits Cheat Sheet

| Change | File | What to edit |
|--------|------|-------------|
| Name/bio/social links | `portfolioData.js` | `PERSONAL_INFO` object |
| CGPA/project count | `portfolioData.js` | `STATS` array |
| Add/edit a project | `portfolioData.js` | `PROJECTS` array |
| Add/edit a cert | `portfolioData.js` | `CERTIFICATIONS` array |
| Profile photo | `public/profile.jpg` | Replace the file |
| Project image | `public/projects/` | Add/replace files |
| Certificate file | `public/certificates/` | Add/replace files |
| Colour scheme | `src/index.css` | CSS variables |

---

## 🆘 Troubleshooting

**"npm: command not found"** → Node.js isn't installed. Redo Step 1.

**"Port 5173 already in use"** → Another project is running. Stop it with Ctrl+C, or run:
```bash
npm run dev -- --port 5174
```

**Photo not showing** → Check the filename is exactly `profile.jpg` (lowercase) and it's in the `public/` folder.

**Changes not showing in browser** → Hard-refresh: `Ctrl + Shift + R` (Windows) or `Cmd + Shift + R` (Mac).

**Git push asks for password every time** → Set up SSH keys (Google "GitHub SSH key setup") or use VS Code's built-in GitHub sign-in (click the person icon in the bottom-left corner of VS Code).

**Build fails** → Run `npm install --legacy-peer-deps` first, then try `npm run build` again.

---

*Made with 🌸 for Haz. Good luck with the portfolio!*
