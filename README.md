# Shamnath M Portfolio

A responsive, dependency-free portfolio site built from the factual content in Shamnath's resumes.

## Run locally

Open `index.html` in a browser. For a local development server (recommended for testing), run one of these from this folder:

```powershell
npx serve .
# or, if Python is installed locally
python -m http.server 5500
```

Then visit the URL shown in your terminal.

## Before deploymentg

1. The current developer resume is already included in `assets/`, so the Download Resume button works.
2. Replace the two GitHub project links in `index.html` with the individual repository URLs once they are ready.
3. Add a live NIOSHY link if available.
4. Test the site at mobile width and on a desktop browser.

## Deploy free with GitHub Pages

1. Create a GitHub repository named `portfolio` and upload these files.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main`, and choose `/(root)`.
4. Save and wait for GitHub to show your public portfolio URL.

## Customisation

- Edit portfolio copy and links in `index.html`.
- Change colours, layout, and responsive rules in `styles.css`.
- Keep the claims tied to work you can confidently explain in an interview.
