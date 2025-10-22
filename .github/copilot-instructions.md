# Copilot Instructions for Parking24Hours

## Project Overview
- **Parking24Hours** is a React Native app (using Expo) for user login, registration, and navigation between screens. The codebase is organized by feature screens under `src/screens/`.
- Navigation is handled manually via a `navegar` prop and state in `App.js`, not via a navigation library.

## Key Architectural Patterns
- **Screen Structure:** Each screen (e.g., `logar`, `cadastro`, `inicial`) has its own folder with `index.jsx` (component) and `style.js` (styles).
- **Navigation:** The `App.js` file manages which screen is displayed using a `telaAtual` state and passes a `navegar` function to child screens. To change screens, call `navegar('ScreenName')`.
- **Styling:** All styles are defined in each screen's `style.js` using React Native's `StyleSheet.create`.
- **Assets:** Images are stored in the `image/` and `assets/` folders. Use relative paths for imports.

## Developer Workflows
- **Start App:**
  - `npm start` or `expo start` (see `package.json` scripts)
  - For platform-specific: `npm run android`, `npm run ios`, `npm run web`
- **No automated tests or build scripts** are present.

## Project-Specific Conventions
- **No navigation library:** All navigation is manual. Do not use `react-navigation` or similar unless refactoring.
- **Component Props:** All screens expect a `navegar` prop for navigation.
- **Portuguese Naming:** Most UI text and variable names are in Portuguese. Maintain this convention for consistency.
- **No global state management:** State is local to components.

## Integration Points
- **Expo:** The app is built and run with Expo.
- **Dependencies:** Only core React Native, Expo, and `@react-navigation/native` (not currently used in code).

## Examples
- To add a new screen, create a folder in `src/screens/`, add `index.jsx` and `style.js`, and update navigation logic in `App.js`.
- To navigate from a screen: `navegar('NomeDaTela')`

## Key Files
- `App.js`: Main entry, navigation logic
- `src/screens/`: All feature screens
- `package.json`: Scripts and dependencies

---

**For AI agents:**
- Follow the manual navigation pattern unless directed otherwise.
- Use local styles and keep UI/UX consistent with existing screens.
- Use Portuguese for UI and variable names.
- Do not introduce global state or navigation libraries without explicit instruction.
