# Beginner's Guide: Running Locally on macOS & Pushing to GitHub

You don't need any prior web-development experience to run this project on your Mac or upload it to GitHub. Follow these steps from top to bottom.

---

## Part 1: Run the App Locally on Your Mac

### Step 1 — Install Node.js
This app runs using **Node.js** (a free JavaScript runtime).
1. Go to **[https://nodejs.org](https://nodejs.org)**.
2. Click the big green **LTS** download button (macOS `.pkg` installer).
3. Double-click the downloaded `.pkg` file and follow the installer prompts.

To confirm it worked, open **Terminal** (press `Cmd + Space`, type `Terminal`, press `Enter`) and run:
```bash
node -v
npm -v
```
If both print version numbers (for example `v22.x.x` and `10.x.x`), you're ready!

---

### Step 2 — Put the Project Folder on Your Mac
- If you downloaded a `.zip` file from AI Studio, double-click it to unzip it into a folder (for example in `Downloads` or `Desktop`).
- Let's move inside that folder in **Terminal**:
  1. Type `cd ` (with a space after `cd`, don't press Enter yet).
  2. Drag and drop the unzipped project folder directly into the Terminal window—macOS automatically fills in its path!
  3. Press `Enter`.

---

### Step 3 — Install Project Packages (One-Time Setup)
Inside the project folder in Terminal, run:
```bash
npm install
```
Wait ~15–30 seconds until it finishes. (This downloads React, Vite, and Tailwind locally into a `node_modules/` folder. You only need to run this once!)

---

### Step 4 — Launch Proteus in Your Browser
Run:
```bash
npm run dev
```
You will see something like:
```text
VITE v8.x.x  ready in 300 ms
➜  Local:   http://localhost:3000/
```
Hold `Cmd` and click `http://localhost:3000/`, or open **Safari / Chrome** and go to:
> **`http://localhost:3000`**

**Note:** Leave that Terminal window open while using the app. When you're done, press `Control + C` in Terminal to stop the server. Next time you want to use it, just `cd` into the folder and run `npm run dev` again!

*(Optional)* No `.env` file or API keys are needed—all schematic drawing and digital simulation run 100% locally on your Mac.

---

## Part 2: Push This Project (with Screenshots) to GitHub

All screenshots are already saved inside `docs/screenshots/` and linked in `README.md`, so as soon as you push this folder to GitHub, they will appear automatically on your repository's front page.

### Step 1 — Create an Empty Repository on GitHub
1. Log in to **[github.com](https://github.com)** and click **`+` → New repository**.
2. Name it something like `proteus-isis-web`.
3. Leave **"Add a README file"** unchecked (since this project already includes `README.md`).
4. Click **Create repository** and copy the HTTPS URL shown (e.g. `https://github.com/YOUR_USERNAME/proteus-isis-web.git`).

### Step 2 — Initialize Git & Push from Terminal
If macOS asks you to install Command Line Developer Tools the first time you run `git`, click **Install** and re-run after it finishes.

Inside your project folder in Terminal, run these commands one by one:
```bash
git init
git add .
git commit -m "Add Proteus 8 ISIS schematic simulator, lab samples, README, and screenshots"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/proteus-isis-web.git
git push -u origin main
```
*(Replace `YOUR_USERNAME/proteus-isis-web.git` with your actual GitHub repository URL.)*

> **Tip:** If `git push` asks for a password on macOS, GitHub no longer accepts your account password—either use **[GitHub Desktop](https://desktop.github.com/)** (easiest GUI option for beginners: just click **File → Add Local Repository → Publish Repository**) or sign in via a Personal Access Token / GitHub CLI (`brew install gh && gh auth login`).

---

## Troubleshooting

- **`port 3000 is already in use`**: Close any previous `npm run dev` Terminal tab, or run `npx vite --port=3001` and open `http://localhost:3001`.
- **Verify tests locally**: Run `npm test` in Terminal—all 19 simulation and geometry tests should pass.
