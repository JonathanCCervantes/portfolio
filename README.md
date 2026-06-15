# 🎨 Jonathan C. Cervantes — Portfolio Website

Your personal portfolio website built with **React + Vite**.  
Clean, minimal, fully responsive. No coding needed to update content!

---

## 📋 Table of Contents

1. [What You Need First](#1-what-you-need-first)
2. [Download & Run the Website](#2-download--run-the-website)
3. [How to Edit Your Content](#3-how-to-edit-your-content)
4. [How to Add Portfolio Images](#4-how-to-add-portfolio-images)
5. [Push to GitHub](#5-push-to-github)
6. [Free Hosting on Vercel](#6-free-hosting-on-vercel)
7. [Cheap Domain Name](#7-cheap-domain-name)
8. [Connect Domain to Vercel](#8-connect-domain-to-vercel)
9. [How to Update the Website Later](#9-how-to-update-the-website-later)

---

## 1. What You Need First

Install these **free** tools before anything else:

### A. Node.js
> This is what runs the website on your computer.

1. Go to https://nodejs.org
2. Click the big green button that says **"LTS"** (recommended for most users)
3. Install it — just click Next, Next, Finish

**How to check it worked:**  
Open a terminal (search "Terminal" on Mac, "Command Prompt" or "PowerShell" on Windows) and type:
```
node -v
```
You should see something like `v20.11.0`. ✅

---

### B. Git
> This saves your code and sends it to GitHub.

1. Go to https://git-scm.com/downloads
2. Download and install for your operating system
3. Click Next through all the options (defaults are fine)

**How to check:**
```
git -v
```
You should see `git version 2.x.x` ✅

---

### C. VS Code (optional but recommended)
> A nice text editor for editing your content files.

1. Go to https://code.visualstudio.com
2. Download and install

---

## 2. Download & Run the Website

### Step 1 — Get the files

If someone gave you a ZIP file:
1. Unzip it
2. Put the folder somewhere easy to find (like your Desktop)

If cloning from GitHub:
```bash
git clone https://github.com/yourusername/jonathan-portfolio.git
cd jonathan-portfolio
```

---

### Step 2 — Open the folder in your terminal

**On Mac:**
1. Open Terminal
2. Type `cd ` (with a space), then drag the folder into the terminal window
3. Press Enter

**On Windows:**
1. Open the folder in File Explorer
2. Click on the address bar at the top
3. Type `powershell` and press Enter

---

### Step 3 — Install packages

In your terminal, type exactly:
```bash
npm install
```
Wait for it to finish (may take 1–2 minutes).

---

### Step 4 — Start the website

```bash
npm run dev
```

You'll see something like:
```
  ➜  Local:   http://localhost:5173/
```

Open your browser and go to **http://localhost:5173/**

🎉 Your website is running! Changes you make to files will update live.

To stop it: Press `Ctrl + C` in the terminal.

---

## 3. How to Edit Your Content

**Open this one file:**  
`src/data/portfolio.js`

This is your **single source of truth** — change things here and they update everywhere on the website automatically.

---

### ✏️ Edit Your Personal Info

Find this section:
```js
export const personalInfo = {
  name: "Jonathan C. Cervantes",        // ← Change your name
  tagline: "Graphic & Visual Designer", // ← Change your title
  bio: "A creative...",                 // ← Change your about me text
  email: "your@email.com",
  phone: "09392002475",
  location: "Taguig City, Philippines",
  photo: "/photo.jpg",                  // ← See section 4 for photos
  socials: {
    github: "https://github.com/yourusername",   // ← Your GitHub URL
    behance: "https://behance.net/yourusername", // ← Your Behance URL
    linkedin: "https://linkedin.com/in/yourname",
    instagram: "https://instagram.com/yourname",
  },
};
```

**Rules:**
- Keep text inside the `" "` quotes
- Don't delete commas `,` or `{` `}` brackets
- Save the file → website updates instantly in browser

---

### ✏️ Edit Work Experience

Find `export const workExperience = [` and edit each job block:

```js
{
  id: 1,                        // ← Keep unique numbers (1, 2, 3...)
  company: "Company Name",      // ← Company name
  role: "Your Job Title",       // ← Your role
  period: "Jan 2024 – Dec 2024",// ← Time period
  description: "What you did.", // ← Job description
  tags: ["Skill1", "Skill2"],   // ← Skills used (comma separated)
},
```

**To add a new job:** Copy one block (from `{` to `},`) and paste it before the closing `]`. Change the `id` number.

**To remove a job:** Delete the entire block from `{` to `},`.

---

### ✏️ Add / Edit Projects

Find `export const projects = [` and edit each project:

```js
{
  id: 1,
  title: "Project Name",         // ← Project title
  category: "Illustration",      // ← Used for filter buttons
  description: "What this is.",  // ← Short description
  period: "2024",                // ← When you made it
  image: "/projects/my-image.jpg", // ← Image path (see section 4)
  tags: ["Tag1", "Tag2"],        // ← Tags for the project
  link: "https://yourlink.com",  // ← Link to project (or "#" if none)
},
```

---

### ✏️ Edit Skills

Find `export const skills = {` and edit the arrays:
```js
competent: ["Graphic Design", "UI/UX Design"], // ← Shown in gold
familiar:  ["Video Editing", "WordPress"],     // ← Shown in gray
```

To add: Put the skill name in quotes with a comma after it.  
To remove: Delete the line (keep the commas on other lines intact).

---

## 4. How to Add Portfolio Images

### Your profile photo
1. Name your photo exactly: `photo.jpg`
2. Put it inside the `public/` folder

### Project images
1. Create a folder: `public/projects/`
2. Add your images there (e.g., `my-comic.jpg`)
3. In `portfolio.js`, set the image path:
   ```js
   image: "/projects/my-comic.jpg",
   ```

**Recommended image sizes:**
- Profile photo: 640×800px (portrait)
- Project images: 1200×800px (landscape, 3:2 ratio)
- Format: JPG (smaller file size) or PNG

---

## 5. Push to GitHub

GitHub stores your code online for free and is used to deploy.

### Step 1 — Create a GitHub account
Go to https://github.com and sign up (free).

### Step 2 — Create a new repository
1. Click the **"+"** button → "New repository"
2. Name it: `portfolio` (or anything you like)
3. Set it to **Public**
4. Click **"Create repository"**

### Step 3 — Connect your folder to GitHub

In your terminal (inside your project folder):
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOURUSERNAME/portfolio.git
git push -u origin main
```

Replace `YOURUSERNAME` with your actual GitHub username.

You'll be asked to log in. Use your GitHub email and password (or create a personal access token — GitHub will guide you).

✅ Your code is now on GitHub!

---

## 6. Free Hosting on Vercel

Vercel hosts your website **completely free** and auto-deploys when you update GitHub.

### Step 1 — Sign up for Vercel
1. Go to https://vercel.com
2. Click **"Sign Up"**
3. Choose **"Continue with GitHub"** and authorize it

### Step 2 — Deploy your project
1. In Vercel dashboard, click **"Add New Project"**
2. You'll see your GitHub repositories listed
3. Click **"Import"** next to your portfolio repo
4. In the settings:
   - **Framework Preset:** Vite (should auto-detect)
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click **"Deploy"**

Wait ~1 minute. You'll get a free URL like:  
`https://portfolio-yourusername.vercel.app` 🎉

---

## 7. Cheap Domain Name

A custom domain like `jonathandesigns.com` looks professional.

**Cheapest options:**

| Registrar | Price | Notes |
|-----------|-------|-------|
| **Namecheap** | ~$8–12/year | Best value, easy to use |
| **Porkbun** | ~$8–11/year | Often cheapest for .com |
| **Cloudflare** | ~$8–10/year | At-cost pricing |

**Recommended domain name ideas:**
- `jonathanccervantes.com`
- `jccdesigns.com`
- `cervantescreative.com`
- `jonathandesigns.ph` (.ph domains are ~$15–20/year)

**How to buy (Namecheap example):**
1. Go to https://namecheap.com
2. Search for your desired domain
3. Add to cart → Checkout
4. You don't need any add-ons (decline hosting, email, etc.)

---

## 8. Connect Domain to Vercel

### Step 1 — Add domain in Vercel
1. In your Vercel project, go to **Settings → Domains**
2. Type your domain (e.g., `jonathandesigns.com`)
3. Click **Add**
4. Vercel will show you DNS records to add

### Step 2 — Add DNS records in Namecheap
1. Log in to Namecheap
2. Go to **Domain List → Manage** → **Advanced DNS**
3. Add the records Vercel gave you:
   - Usually an **A Record** pointing to Vercel's IP
   - Or a **CNAME Record** pointing to `cname.vercel-dns.com`
4. Save changes

DNS changes take **5 minutes to 24 hours** to work. Usually it's fast.

✅ After it works, your site will be live at your custom domain!

---

## 9. How to Update the Website Later

Whenever you want to change something:

1. Edit files in `src/data/portfolio.js` (or any other file)
2. Save the file
3. In your terminal:
   ```bash
   git add .
   git commit -m "Updated projects section"
   git push
   ```
4. Vercel **automatically rebuilds and deploys** your site in ~1 minute

That's it! No need to do anything else. 🚀

---

## 🆘 Troubleshooting

**"npm: command not found"**  
→ Node.js wasn't installed correctly. Re-download from nodejs.org and restart your terminal.

**"Port 5173 already in use"**  
→ You already have it running. Type `npm run dev` again — it'll pick a new port automatically.

**Images not showing**  
→ Make sure the filename in `portfolio.js` matches exactly (including uppercase/lowercase letters).

**Site not updating on Vercel**  
→ Check that you ran `git push`. Go to Vercel dashboard and look for the latest deployment.

---

## 📁 Project Structure

```
jonathan-portfolio/
├── public/               ← Put your images here
│   ├── photo.jpg         ← Your profile photo
│   ├── projects/         ← Project images folder
│   └── favicon.svg       ← Browser tab icon
├── src/
│   ├── data/
│   │   └── portfolio.js  ← ⭐ EDIT THIS FILE to update content
│   ├── App.jsx           ← Website layout (advanced edits)
│   ├── App.css           ← Website styling (advanced edits)
│   └── main.jsx          ← Entry point (don't touch)
├── index.html
├── package.json
└── vite.config.js
```

---

Made with ❤️ using React + Vite. Hosted free on Vercel.
