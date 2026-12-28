# Graph Report - samufa  (2026-12-28)

## Corpus Check
- 115 files · ~21,524 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: .mdc 5, (none) 3)

## Summary
- 669 nodes · 1075 edges · 51 communities (32 shown, 19 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 9 edges (avg confidence: 0.81)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9d0cb2ec`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- rules.ts
- scene-mount.ts
- skeleton.ts
- package.json
- steps
- vitest
- env
- pages.yml
- steps
- validate.ts
- compilerOptions
- fight-keyboard.ts
- draw-samurai.ts
- fight.d.ts
- steps
- steps
- ui.d.ts
- list-models.yml
- scripts
- draw-background.ts
- createFightControls
- characters.d.ts
- shared/types/central-state.d.ts
- İş akışı
- pre-commit
- balance.test.ts
- keyframes.d.ts
- AGENTS.md
- pull_request_template.md
- Mimari (KABUL EDİLDİ — Ömer onayladı)
- timing.d.ts
- fight/types/central-state.d.ts
- camera.d.ts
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
1. `vitest` - 31 edges
2. `mountFightScene()` - 22 edges
3. `clamp()` - 20 edges
4. `pixi.js` - 17 edges
5. `drawSamurai()` - 17 edges
6. `lerp()` - 16 edges
7. `scripts` - 15 edges
8. `createCentralState()` - 15 edges
9. `createFight()` - 14 edges
10. `mountFight()` - 14 edges

## Surprising Connections (you probably didn't know these)
- `channel()` --calls--> `lerp()`  [EXTRACTED]
  src/features/fight/utils/color.ts → src/app/shared/utils/math.ts
- `mount()` --calls--> `attachFightKeyboard()`  [EXTRACTED]
  src/app/fight-keyboard.test.ts → src/app/fight-keyboard.ts
- `setup()` --calls--> `createCentralState()`  [EXTRACTED]
  src/features/fight/components/fight-controls.test.ts → src/app/shared/central-state/services/store.ts
- `setup()` --calls--> `createCentralState()`  [EXTRACTED]
  src/features/fight/components/result-overlay.test.ts → src/app/shared/central-state/services/store.ts
- `run()` --calls--> `createFixedStepper()`  [EXTRACTED]
  src/app/shared/utils/clock.test.ts → src/app/shared/utils/clock.ts

## Import Cycles
- None detected.

## Communities (51 total, 19 thin omitted)

### Community 0 - "rules.ts"
Cohesion: 0.06
Nodes (42): assertValidStepSeconds(), createFixedStepper(), sanitizeFrameSeconds(), run(), clamp(), lerp(), createRng(), EPSILON (+34 more)

### Community 1 - "scene-mount.ts"
Cohesion: 0.09
Nodes (27): pixi.js, layoutFightButtons(), MIN_BUTTON_RADIUS, SIZES, drawHealthBars(), healthBarMetrics(), Fight, setup() (+19 more)

### Community 2 - "skeleton.ts"
Cohesion: 0.09
Nodes (33): Posture, POSTURES, rig(), TIMING, GROUND_OFFSET_PX, MAX_FOOT_LIFT_PX, PX_PER_UNIT, SWORD_REACH_PX (+25 more)

### Community 3 - "package.json"
Cohesion: 0.06
Nodes (29): dependencies, pixi.js@^8.24.0, devDependencies, eslint@^10.17.0, @eslint/js@^10.0.1, knip@^6.59.0, lefthook@^2.3.3, @playwright/test@^1.66.1 (+21 more)

### Community 4 - "steps"
Cohesion: 0.07
Nodes (26): concurrency, cancel-in-progress, group, GH_TOKEN, runs-on, steps, jobs, flow (+18 more)

### Community 5 - "vitest"
Cohesion: 0.11
Nodes (11): vitest, createKeyboardTarget(), mount(), deepMerge(), isPlainObject(), createCentralState(), notify(), INITIAL_STATE (+3 more)

### Community 6 - "env"
Cohesion: 0.07
Nodes (27): if, runs-on, steps, BODY, CURSOR_API_KEY, GH_TOKEN, LABEL, NUM (+19 more)

### Community 7 - "pages.yml"
Cohesion: 0.07
Nodes (26): concurrency, cancel-in-progress, group, environment, runs-on, steps, name, url (+18 more)

### Community 8 - "steps"
Cohesion: 0.08
Nodes (25): jobs, smoke, name, on, pull_request, push, schedule, workflow_dispatch (+17 more)

### Community 9 - "validate.ts"
Cohesion: 0.17
Nodes (19): copyPose(), eventsBetween(), lerpPose(), POSE_KEYS, samplePose(), makeMove(), poseAt(), EVENT_KINDS (+11 more)

### Community 10 - "compilerOptions"
Cohesion: 0.09
Nodes (19): compilerOptions, isolatedModules, lib, module, moduleResolution, noUncheckedIndexedAccess, paths, skipLibCheck (+11 more)

### Community 11 - "fight-keyboard.ts"
Cohesion: 0.16
Nodes (17): attachFightKeyboard(), onBlur(), onKeyDown(), onKeyUp(), publishMove(), ATTACK_KEYS, computeMove(), isFightAttackKey() (+9 more)

### Community 12 - "draw-samurai.ts"
Cohesion: 0.32
Nodes (15): drawCape(), drawLeg(), drawShoulderArmor(), drawTorso(), drawWavePattern(), WRAP_BAND_STARTS, fillPoly(), lerpPoint() (+7 more)

### Community 13 - "fight.d.ts"
Cohesion: 0.11
Nodes (9): Fight, API, Bot, Fighter, Input, Mount, Phase, Side (+1 more)

### Community 14 - "steps"
Cohesion: 0.12
Nodes (16): GH_TOKEN, jobs, prune, name, on, push, permissions, contents (+8 more)

### Community 15 - "steps"
Cohesion: 0.12
Nodes (15): runs-on, steps, jobs, check, name, on, pull_request, push (+7 more)

### Community 16 - "ui.d.ts"
Cohesion: 0.12
Nodes (9): FightUi, ButtonCircle, ButtonLayout, ButtonRect, Controls, HealthBarMetrics, Messages, ResultOverlay (+1 more)

### Community 17 - "list-models.yml"
Cohesion: 0.13
Nodes (14): CURSOR_API_KEY, GH_TOKEN, REPO, jobs, list, runs-on, steps, name (+6 more)

### Community 18 - "scripts"
Cohesion: 0.13
Nodes (15): scripts, build, codemap, dev, format, format:check, knip, lint (+7 more)

### Community 19 - "draw-background.ts"
Cohesion: 0.22
Nodes (7): drawBamboo(), drawFightBackground(), drawGround(), drawMoon(), Call, lerpColor(), channel()

### Community 20 - "createFightControls"
Cohesion: 0.24
Nodes (11): BUTTON_IDS, ButtonId, createFightControls(), bindHold(), release(), onBlur(), paint(), publishMove() (+3 more)

### Community 21 - "characters.d.ts"
Cohesion: 0.15
Nodes (12): Characters, Definition, DrawInput, Kind, Palette, Point, PoseParams, Rig (+4 more)

### Community 22 - "shared/types/central-state.d.ts"
Cohesion: 0.20
Nodes (6): CentralState, API, Listener, State, DeepPartial, Window

### Community 23 - "İş akışı"
Cohesion: 0.22
Nodes (8): Ajan tetikleme, Akış (direktörün okuduğu), Birleşmiş dallar, Eklenenler ve bekleyenler, GitHub Pages yayını, İş akışı, Roller (etiket = rol), Smoke ekran görüntüleri ve Drive

### Community 24 - "pre-commit"
Cohesion: 0.25
Nodes (7): lint, typecheck, run, pre-commit, commands, parallel, run

### Community 25 - "balance.test.ts"
Cohesion: 0.29
Nodes (4): play(), SEEDS, Strategy, winRate()

### Community 26 - "keyframes.d.ts"
Cohesion: 0.29
Nodes (6): Moves, EventKind, Keyframe, Move, MoveEvent, Pose

### Community 27 - "AGENTS.md"
Cohesion: 0.40
Nodes (3): Her zaman, Nerede ne var, Yapı

### Community 28 - "pull_request_template.md"
Cohesion: 0.40
Nodes (4): Açık sorular, Doğrulama, Ne yaptım, Neyi yapmadım

### Community 29 - "Mimari (KABUL EDİLDİ — Ömer onayladı)"
Cohesion: 0.50
Nodes (3): Kabul edilen kararlar, Katmanlı klasör yapısı, Mimari (KABUL EDİLDİ — Ömer onayladı)

### Community 31 - "fight/types/central-state.d.ts"
Cohesion: 0.50
Nodes (3): CentralState, FightSlice, State

### Community 32 - "camera.d.ts"
Cohesion: 0.50
Nodes (3): Camera, Input, State

## Knowledge Gaps
- **19 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `rules.ts`, `scene-mount.ts`, `skeleton.ts`, `package.json`, `validate.ts`, `draw-background.ts`, `balance.test.ts`?**
  _High betweenness centrality (0.113) - this node is a cross-community bridge._
- **Should `rules.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06376811594202898 - nodes in this community are weakly interconnected._
- **Why does `pixi.js` connect `scene-mount.ts` to `skeleton.ts`, `package.json`, `vitest`, `fight-keyboard.ts`, `draw-samurai.ts`, `draw-background.ts`, `createFightControls`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **Should `scene-mount.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08672699849170437 - nodes in this community are weakly interconnected._
- **Should `skeleton.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08599033816425121 - nodes in this community are weakly interconnected._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.0641025641025641 - nodes in this community are weakly interconnected._
- **Should `steps` be split into smaller, more focused modules?**
  _Cohesion score 0.06666666666666667 - nodes in this community are weakly interconnected._