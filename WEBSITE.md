# TechEdClub website

A static website for TechEdClub, built from the `TechEdClub_Website_2_0` presentation and ready to publish with GitHub Pages. No build step is needed — the HTML, CSS, JavaScript and assets in this folder are the finished site.

## Pages

- `index.html` — home page with the workshop video from the presentation
- `meet-mbot2.html` — Meet MBot2 (the presentation slide was a duplicate of the home slide with no copy, so this page uses starter copy that should be reviewed)
- `register-interest.html` — Register Interest form (email, first name, where did you hear about us, first part of postcode)
- `about.html` — About Us, using the presentation text and animation
- `404.html` — page-not-found page (GitHub Pages serves this automatically)

Media from the presentation has been optimised for the web: the workshop video was converted to H.264 MP4, the 15.9 MB GIF on the About slide was converted to a 1.5 MB MP4, and images were resized.

Small copy fixes were made while building: “TechEdClud” → “TechEdClub”, “created to inspires” → “created to inspire”, and “Firstname” → “First name”.

## Publish on GitHub Pages

1. Create a GitHub repository (for example `techedclub-website`) and push the contents of this folder to the `main` branch.
2. In the repository, go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. GitHub will publish the site at `https://<username>.github.io/<repository>/`.

All links and asset paths are relative, so the site works both at a project URL like the one above and at a custom domain.

### Custom domain (techedclub.com)

The logo uses `techedclub.com`. To use that domain:

1. In **Settings → Pages → Custom domain**, enter the domain and save (this creates a `CNAME` file in the repository).
2. At the domain registrar, point the DNS records to GitHub Pages as GitHub instructs.
3. Once DNS has propagated, enable **Enforce HTTPS**.

No `CNAME` file is included here on purpose, so publishing will not affect the live domain until the steps above are done deliberately.

## Register Interest form submissions

GitHub Pages cannot receive form submissions, so the form posts to a Google Apps Script web app ("TechEdClub Register Interest Form") bound to the "TechEdClub Register Interest Submissions" Google Sheet. Each valid submission is appended as a row in the Submissions tab with a timestamp, email address, first name, where they heard about TechEdClub, the first part of their postcode, and their consent.

The endpoint URL is set as `FORM_ENDPOINT` in `script.js`. If the Apps Script is ever redeployed as a new deployment, update that URL to the new `/exec` address.
