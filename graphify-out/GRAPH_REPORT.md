# Graph Report - samufa  (2026-12-28)

## Corpus Check
- 131 files · ~24,979 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: .mdc 5, (none) 3)

## Summary
- 754 nodes · 1307 edges · 56 communities (35 shown, 21 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 9 edges (avg confidence: 0.81)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c5d1144c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- rules.ts
- scene-mount.ts
- package.json
- clamp
- steps
- env
- pages.yml
- steps
- validate.ts
- draw-samurai.ts
- compilerOptions
- createFightControls
- fight-keyboard.ts
- ui.d.ts
- fight.d.ts
- steps
- steps
- list-models.yml
- layoutFightButtons
- draw-background.ts
- createTimeFeel
- characters.d.ts
- createCentralState
- result-overlay.test.ts
- shared/types/central-state.d.ts
- İş akışı
- vitest
- effects.d.ts
- pre-commit
- fight-keyboard.test.ts
- home.spec.ts
- keyframes.d.ts
- camera.d.ts
- AGENTS.md
- pull_request_template.md
- Mimari (KABUL EDİLDİ — Ömer onayladı)
- timing.d.ts
- fight/types/central-state.d.ts
- keyboard.d.ts
- task.md
- verify.md
- format.sh
- CODEMAP.md
- 0001-stack-and-guards.md
- task-card-template.md
- task-card.md
- README.md

## God Nodes (most connected - your core abstractions)
1. `mountFightScene()` - 45 edges
2. `vitest` - 36 edges
3. `pixi.js` - 20 edges
4. `clamp()` - 20 edges
5. `drawSamurai()` - 17 edges
6. `lerp()` - 16 edges
7. `computeRig()` - 16 edges
8. `scripts` - 15 edges
9. `createCentralState()` - 15 edges
10. `poseForPhase()` - 15 edges

## Surprising Connections (you probably didn't know these)
- `mount()` --calls--> `attachFightKeyboard()`  [EXTRACTED]
  src/app/fight-keyboard.test.ts → src/app/fight-keyboard.ts
- `mount()` --calls--> `createCentralState()`  [EXTRACTED]
  src/app/fight-keyboard.test.ts → src/app/shared/central-state/services/store.ts
- `setup()` --calls--> `createCentralState()`  [EXTRACTED]
  src/features/fight/components/fight-controls.test.ts → src/app/shared/central-state/services/store.ts
- `setup()` --calls--> `createCentralState()`  [EXTRACTED]
  src/features/fight/components/result-overlay.test.ts → src/app/shared/central-state/services/store.ts
- `run()` --calls--> `createFixedStepper()`  [EXTRACTED]
  src/app/shared/utils/clock.test.ts → src/app/shared/utils/clock.ts

## Import Cycles
- None detected.

## Communities (56 total, 21 thin omitted)

### Community 0 - "rules.ts"
Cohesion: 0.05
Nodes (48): assertValidStepSeconds(), createFixedStepper(), sanitizeFrameSeconds(), run(), lerp(), createRng(), EPSILON, TUNING (+40 more)

### Community 1 - "scene-mount.ts"
Cohesion: 0.08
Nodes (50): drawHealthBars(), healthBarMetrics(), createKeyboardHints(), prefersCoarsePointer(), contactLayerY(), worldToLayerX(), mountFightScene(), applySceneEvent() (+42 more)

### Community 2 - "package.json"
Cohesion: 0.05
Nodes (43): dependencies, pixi.js@^8.24.0, devDependencies, eslint@^10.17.0, @eslint/js@^10.0.1, knip@^6.59.0, lefthook@^2.3.3, @playwright/test@^1.66.1 (+35 more)

### Community 3 - "clamp"
Cohesion: 0.09
Nodes (32): clamp(), keepApart(), Posture, POSTURES, rig(), TIMING, GROUND_OFFSET_PX, MAX_FOOT_LIFT_PX (+24 more)

### Community 4 - "steps"
Cohesion: 0.07
Nodes (26): concurrency, cancel-in-progress, group, GH_TOKEN, runs-on, steps, jobs, flow (+18 more)

### Community 5 - "env"
Cohesion: 0.07
Nodes (27): if, runs-on, steps, BODY, CURSOR_API_KEY, GH_TOKEN, LABEL, NUM (+19 more)

### Community 6 - "pages.yml"
Cohesion: 0.07
Nodes (26): concurrency, cancel-in-progress, group, environment, runs-on, steps, name, url (+18 more)

### Community 7 - "steps"
Cohesion: 0.08
Nodes (25): jobs, smoke, name, on, pull_request, push, schedule, workflow_dispatch (+17 more)

### Community 8 - "validate.ts"
Cohesion: 0.17
Nodes (19): copyPose(), eventsBetween(), lerpPose(), POSE_KEYS, samplePose(), makeMove(), poseAt(), EVENT_KINDS (+11 more)

### Community 9 - "draw-samurai.ts"
Cohesion: 0.24
Nodes (19): pixi.js, drawCape(), drawLeg(), drawShoulderArmor(), drawTorso(), drawWavePattern(), WRAP_BAND_STARTS, fillPoly() (+11 more)

### Community 10 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, isolatedModules, lib, module, moduleResolution, noUncheckedIndexedAccess, paths, skipLibCheck (+11 more)

### Community 11 - "createFightControls"
Cohesion: 0.19
Nodes (16): circleButton(), drawArrowButton(), drawRestartButton(), drawSwordButton(), BUTTON_IDS, ButtonId, createFightControls(), bindHold() (+8 more)

### Community 12 - "fight-keyboard.ts"
Cohesion: 0.16
Nodes (17): attachFightKeyboard(), onBlur(), onKeyDown(), onKeyUp(), publishMove(), ATTACK_KEYS, computeMove(), isFightAttackKey() (+9 more)

### Community 13 - "ui.d.ts"
Cohesion: 0.11
Nodes (10): FightUi, ButtonCircle, ButtonLayout, ButtonRect, Controls, HealthBarMetrics, KeyboardHints, Messages (+2 more)

### Community 14 - "fight.d.ts"
Cohesion: 0.11
Nodes (9): Fight, API, Bot, Fighter, Input, Mount, Phase, Side (+1 more)

### Community 15 - "steps"
Cohesion: 0.12
Nodes (16): GH_TOKEN, jobs, prune, name, on, push, permissions, contents (+8 more)

### Community 16 - "steps"
Cohesion: 0.12
Nodes (15): runs-on, steps, jobs, check, name, on, pull_request, push (+7 more)

### Community 17 - "list-models.yml"
Cohesion: 0.13
Nodes (14): CURSOR_API_KEY, GH_TOKEN, REPO, jobs, list, runs-on, steps, name (+6 more)

### Community 18 - "layoutFightButtons"
Cohesion: 0.21
Nodes (5): layoutFightButtons(), MIN_BUTTON_RADIUS, SIZES, Fight, setup()

### Community 19 - "draw-background.ts"
Cohesion: 0.24
Nodes (6): drawBamboo(), drawFightBackground(), drawGround(), drawMoon(), Call, lerpColor()

### Community 20 - "createTimeFeel"
Cohesion: 0.18
Nodes (3): FightSceneEvent, createTimeFeel(), TimeFeel

### Community 21 - "characters.d.ts"
Cohesion: 0.15
Nodes (12): Characters, Definition, DrawInput, Kind, Palette, Point, PoseParams, Rig (+4 more)

### Community 22 - "createCentralState"
Cohesion: 0.26
Nodes (5): deepMerge(), isPlainObject(), createCentralState(), notify(), INITIAL_STATE

### Community 23 - "result-overlay.test.ts"
Cohesion: 0.25
Nodes (5): createResultOverlay(), setup(), EN, fightMessages(), TR

### Community 24 - "shared/types/central-state.d.ts"
Cohesion: 0.20
Nodes (6): CentralState, API, Listener, State, DeepPartial, Window

### Community 25 - "İş akışı"
Cohesion: 0.22
Nodes (8): Ajan tetikleme, Akış (direktörün okuduğu), Birleşmiş dallar, Eklenenler ve bekleyenler, GitHub Pages yayını, İş akışı, Roller (etiket = rol), Smoke ekran görüntüleri ve Drive

### Community 26 - "vitest"
Cohesion: 0.22
Nodes (4): vitest, createApp(), hitAreas(), ResizeListener

### Community 27 - "effects.d.ts"
Cohesion: 0.22
Nodes (8): Effects, BurstKind, DrawInput, Particle, Ring, TrailPoint, Trails, World

### Community 28 - "pre-commit"
Cohesion: 0.25
Nodes (7): lint, typecheck, run, pre-commit, commands, parallel, run

### Community 31 - "keyframes.d.ts"
Cohesion: 0.29
Nodes (6): Moves, EventKind, Keyframe, Move, MoveEvent, Pose

### Community 32 - "camera.d.ts"
Cohesion: 0.33
Nodes (5): Camera, Feel, Input, ReactionKind, State

### Community 33 - "AGENTS.md"
Cohesion: 0.40
Nodes (3): Her zaman, Nerede ne var, Yapı

### Community 34 - "pull_request_template.md"
Cohesion: 0.40
Nodes (4): Açık sorular, Doğrulama, Ne yaptım, Neyi yapmadım

### Community 35 - "Mimari (KABUL EDİLDİ — Ömer onayladı)"
Cohesion: 0.50
Nodes (3): Kabul edilen kararlar, Katmanlı klasör yapısı, Mimari (KABUL EDİLDİ — Ömer onayladı)

### Community 37 - "fight/types/central-state.d.ts"
Cohesion: 0.50
Nodes (3): CentralState, FightSlice, State

## Knowledge Gaps
- **21 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `rules.ts`, `scene-mount.ts`, `package.json`, `clamp`, `validate.ts`, `draw-samurai.ts`, `layoutFightButtons`, `draw-background.ts`, `createTimeFeel`, `createCentralState`, `result-overlay.test.ts`, `fight-keyboard.test.ts`?**
  _High betweenness centrality (0.108) - this node is a cross-community bridge._
- **Should `rules.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0526006464883926 - nodes in this community are weakly interconnected._
- **Why does `pixi.js` connect `draw-samurai.ts` to `scene-mount.ts`, `package.json`, `createFightControls`, `fight-keyboard.ts`, `layoutFightButtons`, `draw-background.ts`, `result-overlay.test.ts`, `vitest`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **Should `scene-mount.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07990867579908675 - nodes in this community are weakly interconnected._
- **Why does `mountFightScene()` connect `scene-mount.ts` to `rules.ts`, `clamp`, `draw-samurai.ts`, `createFightControls`, `fight-keyboard.ts`, `layoutFightButtons`, `draw-background.ts`, `createTimeFeel`, `result-overlay.test.ts`, `vitest`?**
  _High betweenness centrality (0.034) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05272895467160037 - nodes in this community are weakly interconnected._
- **Should `clamp` be split into smaller, more focused modules?**
  _Cohesion score 0.09082125603864734 - nodes in this community are weakly interconnected._