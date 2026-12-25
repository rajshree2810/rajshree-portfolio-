# Rajshree Khandare - Portfolio

Static portfolio site (HTML, CSS, JavaScript). No build step.

## Edit your content
Open `js/data.js`. Everything on the site (timeline, projects, skills, publications, hobbies, gallery, links) comes from that one file. Search for `TODO` to find placeholders.
Put your resume PDF in `assets/` and set `links.resume` to `assets/resume.pdf`.

## Preview locally
    python3 -m http.server 8000    # then open http://localhost:8000

## Host on GitHub Pages
1. Create a new public repo named `<your-username>.github.io` (gives you https://<your-username>.github.io), or any name for a project site.
2. Upload all files in this folder to the repo root (index.html must be at the root).
3. Repo > Settings > Pages > Source: "Deploy from a branch" > Branch: `main` / `(root)` > Save.
4. Wait ~1 minute, then open your site URL.

Command line:
    git init && git add . && git commit -m "Portfolio site"
    git branch -M main
    git remote add origin https://github.com/<your-username>/<repo>.git
    git push -u origin main
