# LocalizedInstaller

A responsive, multilingual software-download landing page built with vanilla HTML, CSS, and JavaScript. It provides a localized interface, platform selection, download-state handling, installation guidance, and a GitHub Pages deployment workflow.

> **Starter project:** the interface is ready to customize, but no installer binaries are included. Download buttons remain unavailable until you configure real, tested HTTPS package URLs in `app.js`.

## Features

- Responsive layout for mobile, tablet, and desktop
- English, German, French, and Spanish interface translations
- Windows, macOS, and Linux package selector
- Download catalog with safe, disabled-by-default links
- Animated hero illustration and scroll-reveal effects
- Keyboard focus states, semantic labels, and reduced-motion support
- FAQ and installation-integrity reminders
- GitHub issue and pull-request templates
- Automatic GitHub Pages deployment on pushes to `main`

## Project structure

```text
LocalizedInstaller/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.yml
│   │   └── feature_request.yml
│   ├── workflows/
│   │   └── pages.yml
│   └── PULL_REQUEST_TEMPLATE.md
├── assets/
├── index.html
├── styles.css
├── app.js
├── README.md
├── CONTRIBUTING.md
├── SECURITY.md
├── LICENSE
└── .gitignore
```

## Run locally

No build step or package manager is required.

1. Clone or download the repository.
2. Open a terminal in the project folder.
3. Start a local server:

   ```bash
   python -m http.server 8000
   ```

4. Open `http://localhost:8000` in your browser.

You can also open `index.html` directly, although a local server is recommended for consistent browser behavior.

## Configure real downloads

Open `app.js` and set the URLs in the `DOWNLOADS` object:

```js
const DOWNLOADS = {
  windows: "https://downloads.your-domain.example/LocalizedInstaller-Setup.exe",
  macos: "https://downloads.your-domain.example/LocalizedInstaller.dmg",
  linux: "https://downloads.your-domain.example/LocalizedInstaller.AppImage"
};
```

Replace these example addresses with real HTTPS URLs for packages you own or are authorized to distribute. Confirm each file is tested and hosted on infrastructure you control. The download action is intentionally disabled while a platform URL is not configured.

Before a production release:

- Code-sign installers where supported.
- Publish SHA-256 checksums and signed release metadata.
- Host packages on a trusted HTTPS domain or release service.
- Keep release notes and a rollback process.
- Add analytics only with appropriate privacy notices and consent where required.

## Add a language

1. Add an option to `#languageSelect` in `index.html`.
2. Add a matching translation object in `translations` in `app.js`.
3. Include every translation key used by the interface.
4. Test the new language at desktop and mobile widths.

## Deploy with GitHub Pages

This repository includes `.github/workflows/pages.yml`. After pushing to the `main` branch:

1. Open the repository on GitHub.
2. Go to **Settings → Pages**.
3. Set **Build and deployment → Source** to **GitHub Actions**.
4. Open the **Actions** tab and monitor the deployment workflow.
5. When it completes, open the Pages URL shown in the deployment summary.

GitHub Pages sites are publicly accessible. Check the repository contents before enabling publication. See the [GitHub Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages).

## Push this project to GitHub

Create an empty repository named `LocalizedInstaller` on GitHub, then run these commands from this project folder:

```bash
git init -b main
git add .
git commit -m "Initial LocalizedInstaller project"
git remote add origin https://github.com/YOUR-USERNAME/LocalizedInstaller.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username. If Git asks you to authenticate, follow GitHub's sign-in flow. Do not put a password or access token directly into the remote URL or commit it to the repository.

## Test checklist

- [ ] Page loads without browser-console errors.
- [ ] Language selector updates all translated labels.
- [ ] Each platform card updates the selected package.
- [ ] Download stays disabled while its URL is `null`.
- [ ] Configured HTTPS download URLs open correctly.
- [ ] Keyboard users can reach and activate all controls.
- [ ] Layout works at 320px, 375px, 768px, and 1440px widths.
- [ ] Reduced-motion preference disables decorative motion.
- [ ] Links point only to trusted, tested installer files.

## License

The included `LICENSE` file reserves all rights by default. If you want others to reuse, modify, or distribute this project, replace it with an open-source license you have chosen before publishing.
