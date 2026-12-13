# LocalizedInstaller 2.0

A responsive release landing page for **grandmasterplayer55-wq/LocalizedInstaller**. It reads the latest GitHub Release at runtime and displays its version, notes, attached files, and download counts.

## Features

- Latest release lookup through the public GitHub REST API
- Windows, macOS, and Linux asset matching by filename
- Per-file size and GitHub download count
- Total download count for assets in the latest release
- Release notes and publication date
- Responsive, accessible layout with reduced-motion support
- No API token, backend, analytics tracker, or build step required

## Publish with GitHub Pages

This project is configured for the repository's existing **Deploy from a branch → `main` → `/(root)`** Pages setting.

1. Replace the repository's `index.html`, `styles.css`, and `app.js` with these files.
2. Upload the `assets/` folder, preserving its folder name.
3. Commit the changes to `main`.
4. GitHub Pages will redeploy from the branch automatically.

## Publish actual installers

The website does not contain application binaries. To enable downloads:

1. Open the repository's **Releases** page.
2. Create a new release and add a version tag, such as `v1.0.0`.
3. Attach the real installer/package files as release assets.
4. Use filenames containing one of these platform terms so the page can identify them:
   - Windows: `Windows`, `win-x64`, `.exe`, or `.msi`
   - macOS: `macOS`, `mac`, `darwin`, `.dmg`
   - Linux: `Linux`, `.AppImage`, `.deb`, `.rpm`, or `.tar.gz`
5. Publish the release. The website will pick it up on its next page load.

Use clear, truthful filenames that match the actual operating system and architecture. Do not upload empty placeholder installers.

## Download statistics

Counts come from GitHub's `download_count` field for assets attached to the **latest release**. This is not a site-wide analytics system and does not count page visits. GitHub's public API may apply rate limits; if the request fails, refresh later or use the Releases page.

## Configuration

The repository owner and name are set at the top of `app.js`:

```js
const OWNER = "grandmasterplayer55-wq";
const REPOSITORY = "LocalizedInstaller";
```

If the repository is renamed or transferred, update both values.

## Local preview

Run a simple local web server from this folder, then open its local address in your browser. For example:

```bash
python -m http.server 8000
```

Open `http://localhost:8000`.

## Security and privacy

- No personal data is collected by this static page.
- The page requests public release metadata from `api.github.com`.
- Download links point directly to GitHub release assets.
- Never commit passwords, access tokens, private keys, or other secrets.
