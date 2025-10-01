# Repository Guidelines

## Project Structure & Module Organization
Source code lives in `src/`, with UI in `components/` (e.g., `components/common/Container.tsx`), app-wide hooks in `hooks/`, API clients in `services/`, Zustand state in `store/`, and theming utilities in `styles/`. Styling tokens originate in `design.json` and are mirrored by `src/styles/theme.ts` and `src/styles/responsive.ts`; add tokens there before using them. Assets stay in `assets/`, while Expo configuration sits in `app.json`, `metro.config.js`, `tsconfig.json`, and the entry point `App.tsx`.

## Build, Test, and Development Commands
Install dependencies with `npm install`. Use `npm start` to launch the Expo dev server, pairing it with `npm run ios`, `npm run android`, or `npm run web` for platform targets. When tests are introduced, surface them through `npm test` using Jest plus `@testing-library/react-native` to stay aligned with Expo tooling.

## Coding Style & Naming Conventions
Write TypeScript functional components. Apply PascalCase to files and components (`RideFeedCard.tsx`), camelCase to variables, and prefix hooks with `use`. Keep UI logic inside components, state transitions in `store`, and network calls in `services/api.ts`. Consume colors, spacing, and typography exclusively through the theme helpers; avoid raw literals not declared in `design.json`. Default indentation is two spaces with trailing commas.

## Testing Guidelines
Cover hooks, services, and store actions with Jest, and smoke-test screens with `@testing-library/react-native`. Mirror component names in spec files (`RideFeedCard.test.tsx`). Verify both light and dark themes and document manual steps for device-specific behavior until automated coverage exists.

## Commit & Pull Request Guidelines
Follow Conventional Commits (`feat: add ride feed card`) and keep messages centered on user impact. PRs must include a concise summary, linked issues, test evidence, and screenshots or recordings for UI changes on iOS and Android. Re-run the Expo project locally before requesting review.

## Design & Accessibility Expectations
Re-read `design.json` before UI work. Uphold the 4.5:1 contrast ratio, 44px touch minimum, premium monochrome palette with accent orange, and specified focus visuals. Default to premium minimalism—show only essential copy and one focal element per surface, using generous spacing and clear hierarchy. Favor reusable components over ad hoc views, and use `responsive` spacing helpers to maintain layout across breakpoints.
