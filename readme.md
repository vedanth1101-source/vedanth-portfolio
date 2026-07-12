# Vedanth Portfolio (Outer Site)

An interactive, immersive 3D room and WebGL camera showcase portfolio website. The user sits in front of a retro CRT computer setup inside a detailed 3D room. Clicking on the screen dollies the camera directly into the computer monitor, launching the inner Windows 95 desktop experience.

## Tech Stack
* **3D Engine**: Vanilla Three.js (r137) + custom GLSL vertex/fragment shaders.
* **Camera Easing**: GSAP / Tween.js for smooth dollying and transitions.
* **Framework**: React 17 + TypeScript (CRA context).
* **Styling**: Vanilla CSS.
* **Build Tools**: Webpack 5.

## Local Setup
1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```

## Deployment
This project is configured to run via a Node.js express server (located in `server/index.ts`) or can be built into a static bundle using `npm run build` and hosted on Vercel, Netlify, or GitHub Pages.

## Credits
This project is based on the amazing, MIT-licensed [Portfolio 2022](https://github.com/henryheffernan/portfolio-website) by [Henry Heffernan](https://github.com/henryheffernan).
