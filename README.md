# Drako — 3D Creator

Run python -m http.server 8000 and open http://localhost:8000/ No build or package installation is required.
Keep assets/ next to index.html. To use GitHub Pages, upload the extracted
contents to the root of your repository, then select Settings → Pages →
Deploy from a branch → main → / (root) → Save.

## Personalize

- Replace https://github.com/1227akash in the three contact links with your preferred contact URL.
- Price leads to the services list. The reference supplies no rates.
- In app.js under PROJECTS, set each empty href to the published project URL. Empty values open the main artwork.
- Edit the hero in index.html and ABOUT_TEXT, SERVICES and PROJECTS in app.js to change the sample portfolio.
- Artwork and motion loops are from the supplied reference. Check permission before public reuse. Kanit is included under the SIL Open Font License in assets/OFL.txt.

## Security

The page uses local scripts, fonts, images and video. Its HTML policy blocks inline scripts, network API calls, embedded objects, form submissions and base URL changes. Keep scripts and styles in their own files. No authentication or server-side storage is used.
The optional _headers file is for compatible HTTPS hosts such as Cloudflare Pages. GitHub Pages does not apply this file. Check actual response headers on deployment. Enable Enforce HTTPS when setting up Pages. Publishing Pages can expose the website publicly even if the repository is private.
