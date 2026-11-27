# Tal Katriel | QA Portfolio

A responsive static portfolio using HTML, CSS and JavaScript. No dependencies or build step.

## Publish on GitHub Pages
1. Create a public repository named `talkat620-oss.github.io` under the `talkat620-oss` account (or use an existing repository if appropriate).
2. Extract the ZIP. Upload `index.html`, `style.css`, `script.js`, `todoist.html`, `README.md`, and the entire `assets` folder to the repository root. Keep the folder structure intact.
3. Commit to `main`. Go to Settings > Pages > Build and deployment. Choose Deploy from a branch, select `main` and `/ (root)`, and save.
4. Once deployment finishes, visit https://talkat620-oss.github.io/ . If using a differently named repository, use the URL shown in Settings > Pages.

## Maintenance
- Replace the PDF in `talkat620-oss/resume-` on `main` with the same filename `Tal_Katriel_QA_Resume.pdf`. Keep it public. The download button fetches the raw PDF without relying on the browser cache; GitHub's upstream cache may still delay updates briefly. If direct download fails, the raw source opens instead.
- Edit biography, project descriptions, skills and links in `index.html`. Edit colors and layout in `style.css`.
- Replace `assets/tal-katriel.jpg` to update the photo (update its alt text and dimensions if necessary).
- Before publishing, confirm all external links, resume download, project descriptions and skills. Check the layout on a phone and desktop. No email address is displayed; LinkedIn is the contact route.

## Local preview
Open `index.html` in a browser, or run `python -m http.server 8000` in the repository folder and visit http://localhost:8000/.

## Project detail pages
The Simaki project button opens the STR PDF on GitHub directly. `todoist.html` remains a local project overview page. The separate GitHub buttons link directly to the repositories.

## Illustrated hero (V10)
The home background uses `assets/qa-anime.webp`. Replace that file to update the artwork, or edit the `.hero-illustrated` rules in `style.css`.

## V11 credentials and background
The outer background is `assets/background.jpg`. The Certifications and Athletic Achievements buttons open `certifications.html` and `athletic-achievements.html`. Certificate images are in `assets/`; the first two athletic images have identification details redacted. Upload the entire package, including assets.
