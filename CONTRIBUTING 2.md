# Contributing

Thanks for considering a contribution to LocalizedInstaller.

## Before you start

- Check existing issues before opening a new one.
- For larger changes, open an issue first to discuss the approach.
- Never commit credentials, private keys, access tokens, or personal data.

## Development

This is a static website built with vanilla HTML, CSS, and JavaScript. No package manager or build step is required.

1. Fork the repository and create a feature branch.
2. Make focused changes.
3. Run the site locally with `python -m http.server 8000`.
4. Test language switching, platform selection, download states, keyboard navigation, and responsive layouts.
5. Open a pull request with a clear summary and testing notes.

## Code style

- Keep the project dependency-free unless a new dependency is justified.
- Use semantic HTML and accessible labels.
- Preserve reduced-motion support.
- Keep translations in sync across all supported languages.
- Use HTTPS for configured download destinations.
