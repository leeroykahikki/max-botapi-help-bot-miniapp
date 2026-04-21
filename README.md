# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## GitHub Pages Deployment

This project is configured for deployment to GitHub Pages. To deploy:

1. Push changes to the main branch
2. GitHub Actions will automatically deploy the site to GitHub Pages

Alternatively, you can deploy manually using:

```bash
npm run deploy
```

**Note**: The manual deployment command (`npm run deploy`) uses the `gh-pages` package, which deploys to the `gh-pages` branch. For automatic deployment via GitHub Actions, the workflow is already configured to deploy to the `gh-pages` branch.

The deployed site will be available at: https://leeroykahikki.github.io/max-botapi-help-bot-miniapp/

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
