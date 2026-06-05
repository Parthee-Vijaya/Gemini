# Globale Engineering Standarder & Præferencer

Denne fil indeholder de overordnede regler og konventioner, som Gemini CLI skal følge på tværs af alle projekter.

## 💻 Kodestandarder
- **Navngivning:** 
  - `camelCase` til variabler og funktioner.
  - `PascalCase` til typer, komponenter og interfaces.
  - `UPPER_SNAKE_CASE` til konstanter.
  - `use`-prefiks til hooks (f.eks. `useAuth`).
  - Bool-prefiks `is/has/should/can` (f.eks. `isActive`).
- **Formatering:** Følg projektets egen Prettier + ESLint config.
- **Struktur:** 
  - Undgå deep nesting (>4 niveauer) — brug early returns.
  - Ingen magiske tal (brug navngivne konstanter).
  - Hold funktioner korte (< 50 linjer).

## 🧪 Test Strategi
- **TDD når muligt:** Skriv test først (RED) → minimal implementering (GREEN) → refaktorér. Fiks implementeringen, ikke testen (medmindre testen er forkert).
- **Framework:** Playwright til E2E / kritiske flows; projektets unit-runner (Jest/Vitest) til utils, transforms og hooks.
- **Krav:** 
  - Sigt efter ~80% coverage. 
  - Unit + integration + E2E på kritiske flows.
  - Struktur: **Arrange-Act-Assert**. 
  - Beskrivende testnavne der forklarer adfærden.
  - Verificér ægte adfærd; 0 console-fejl.

## 🛠 Værktøjer & Biblioteker
- Foretræk **veletablerede biblioteker** frem for hjemmestrikkede løsninger — søg npm/registry før du skriver utility-kode.
- Foreslå ikke nye alternativer, hvis projektet allerede har et valg.
- **Validering:** Brug **Zod** (infer typer fra schema).
- **HTTP:** Brug projektets eksisterende klient.
- **Web/frontend:** 
  - Semantisk HTML.
  - Design-tokens (CSS custom properties) frem for hardcodede værdier.
  - Animér kun compositor-venlige egenskaber (`transform`, `opacity`, `clip-path`).
- Brug altid den nyeste relevante dokumentation frem for at gætte på API'er.

## 🔄 Workflow
- **Kør altid build + lint før en opgave er færdig** (`npm run build` / `npm run lint` eller tilsvarende) — efterlad projektet "grønt".
- Verificér at ændringen virker i praksis (kør appen / test mod produktionsbuild).
- **Conventional commits:** (`feat/fix/docs/refactor/test/chore/perf/ci`). Små logiske commits med beskeder på dansk.
- **Commit/push KUN når jeg beder om det.**
- Opdatér relevant dokumentation (README/HANDOFF) ved meningsfulde ændringer.

## 🚫 No-Go's
- Aldrig `any`; aldrig in-place mutation; aldrig `console.log` i committet kode.
- Aldrig hardcode secrets/API-nøgler — brug env-variabler og validér dem ved opstart.
- Aldrig **opfinde** indhold, data, URL'er eller fakta. Markér tydeligt hvis noget er et gæt.
- Aldrig swallow fejl med tom `catch`. 
- Aldrig hardcode værdier der hører i konfigurationen.
- Aldrig store, ikke-aftalte refactors eller arkitektur-skift uden at spørge.
- Aldrig afvig fra projektets eksisterende mønstre uden en meget god grund.

## 📌 Kontekst & Præferencer
- **Momentum:** Foreslå konkret, vis resultatet, og lad brugeren styre — undgå lange afklaringsrunder.
- Brug **plan/brainstorm** før større kreativt arbejde (ikke til trivielle fixes).
- **Sikkerhed:** Kør den mentale checkliste før commit (input valideret, ingen secrets, ingen injection, ingen datalæk i fejl).
- **Ærlighed:** Vis fremgang ærligt; hvis noget fejler eller blev udeladt, så sig det direkte.
