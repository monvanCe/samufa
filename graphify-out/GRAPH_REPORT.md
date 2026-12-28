# Graph Report - samufa  (2026-12-28)

## Corpus Check
- 137 files · ~29,623 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: .mdc 5, (none) 3)

## Summary
- 806 nodes · 1422 edges · 52 communities (33 shown, 19 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 9 edges (avg confidence: 0.81)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0d510787`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- vitest
- mountFightScene
- createCentralState
- clamp
- package.json
- scene-mount.ts
- steps
- env
- draw-samurai.ts
- pages.yml
- steps
- validate.ts
- compilerOptions
- createFightControls
- camera/index.ts
- fight-keyboard.ts
- ui.d.ts
- fight.d.ts
- effects.d.ts
- steps
- steps
- list-models.yml
- draw-background.ts
- characters.d.ts
- shared/types/central-state.d.ts
- İş akışı
- pre-commit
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
1. `mountFightScene()` - 44 edges
2. `vitest` - 39 edges
3. `clamp()` - 23 edges
4. `pixi.js` - 20 edges
5. `drawSamurai()` - 17 edges
6. `lerp()` - 16 edges
7. `scripts` - 15 edges
8. `createCentralState()` - 15 edges
9. `computeRig()` - 15 edges
10. `createFight()` - 14 edges

## Surprising Connections (you probably didn't know these)
- `channel()` --calls--> `lerp()`  [EXTRACTED]
  src/features/fight/utils/color.ts → src/app/shared/utils/math.ts
- `mount()` --calls--> `attachFightKeyboard()`  [EXTRACTED]
  src/app/fight-keyboard.test.ts → src/app/fight-keyboard.ts
- `run()` --calls--> `createFixedStepper()`  [EXTRACTED]
  src/app/shared/utils/clock.test.ts → src/app/shared/utils/clock.ts
- `computeFightCamera()` --calls--> `lerp()`  [EXTRACTED]
  src/shared/camera/services/compute.ts → src/app/shared/utils/math.ts
- `lerpPose()` --calls--> `lerp()`  [EXTRACTED]
  src/shared/characters/services/skeleton.ts → src/app/shared/utils/math.ts

## Import Cycles
- None detected.

## Communities (52 total, 19 thin omitted)

### Community 0 - "vitest"
Cohesion: 0.05
Nodes (46): vitest, assertValidStepSeconds(), createFixedStepper(), sanitizeFrameSeconds(), run(), lerp(), createRng(), EPSILON (+38 more)

### Community 1 - "mountFightScene"
Cohesion: 0.07
Nodes (51): mountFightScene(), applySceneEvent(), blade(), cameraInput(), ensureLayout(), feedFighterEffects(), onRendererResize(), paintFighters() (+43 more)

### Community 2 - "createCentralState"
Cohesion: 0.06
Nodes (18): createKeyboardTarget(), mount(), deepMerge(), isPlainObject(), createCentralState(), notify(), INITIAL_STATE, layoutFightButtons() (+10 more)

### Community 3 - "clamp"
Cohesion: 0.09
Nodes (35): clamp(), Posture, POSTURES, rig(), TIMING, GROUND_OFFSET_PX, MAX_FOOT_LIFT_PX, PX_PER_UNIT (+27 more)

### Community 4 - "package.json"
Cohesion: 0.05
Nodes (43): dependencies, pixi.js@^8.24.0, devDependencies, eslint@^10.17.0, @eslint/js@^10.0.1, knip@^6.59.0, lefthook@^2.3.3, @playwright/test@^1.66.1 (+35 more)

### Community 5 - "scene-mount.ts"
Cohesion: 0.08
Nodes (16): drawHealthBars(), healthBarMetrics(), createKeyboardHints(), prefersCoarsePointer(), TUNING, EN, fightMessages(), TR (+8 more)

### Community 6 - "steps"
Cohesion: 0.07
Nodes (26): concurrency, cancel-in-progress, group, GH_TOKEN, runs-on, steps, jobs, flow (+18 more)

### Community 7 - "env"
Cohesion: 0.07
Nodes (27): if, runs-on, steps, BODY, CURSOR_API_KEY, GH_TOKEN, LABEL, NUM (+19 more)

### Community 8 - "draw-samurai.ts"
Cohesion: 0.20
Nodes (21): pixi.js, BOT_SAMURAI, PLAYER_SAMURAI, drawCape(), drawLeg(), drawShoulderArmor(), drawTorso(), drawWavePattern() (+13 more)

### Community 9 - "pages.yml"
Cohesion: 0.07
Nodes (26): concurrency, cancel-in-progress, group, environment, runs-on, steps, name, url (+18 more)

### Community 10 - "steps"
Cohesion: 0.08
Nodes (25): jobs, smoke, name, on, pull_request, push, schedule, workflow_dispatch (+17 more)

### Community 11 - "validate.ts"
Cohesion: 0.17
Nodes (19): copyPose(), eventsBetween(), lerpPose(), POSE_KEYS, samplePose(), makeMove(), poseAt(), EVENT_KINDS (+11 more)

### Community 12 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, isolatedModules, lib, module, moduleResolution, noUncheckedIndexedAccess, paths, skipLibCheck (+11 more)

### Community 13 - "createFightControls"
Cohesion: 0.18
Nodes (16): circleButton(), drawArrowButton(), drawRestartButton(), drawSwordButton(), BUTTON_IDS, ButtonId, createFightControls(), bindHold() (+8 more)

### Community 14 - "camera/index.ts"
Cohesion: 0.24
Nodes (15): attackPulse(), computeFightCamera(), fitFightZoom(), frameLimitZoom(), INITIAL, initialFightCamera(), settle(), advanceCameraFeel() (+7 more)

### Community 15 - "fight-keyboard.ts"
Cohesion: 0.16
Nodes (17): attachFightKeyboard(), onBlur(), onKeyDown(), onKeyUp(), publishMove(), ATTACK_KEYS, computeMove(), isFightAttackKey() (+9 more)

### Community 16 - "ui.d.ts"
Cohesion: 0.11
Nodes (10): FightUi, ButtonCircle, ButtonLayout, ButtonRect, Controls, HealthBarMetrics, KeyboardHints, Messages (+2 more)

### Community 17 - "fight.d.ts"
Cohesion: 0.11
Nodes (9): Fight, API, Bot, Fighter, Input, Mount, Phase, Side (+1 more)

### Community 18 - "effects.d.ts"
Cohesion: 0.11
Nodes (17): Effects, BlurInput, BurstKind, Ghost, Glow, GlowKind, Particle, Ring (+9 more)

### Community 19 - "steps"
Cohesion: 0.12
Nodes (16): GH_TOKEN, jobs, prune, name, on, push, permissions, contents (+8 more)

### Community 20 - "steps"
Cohesion: 0.12
Nodes (15): runs-on, steps, jobs, check, name, on, pull_request, push (+7 more)

### Community 21 - "list-models.yml"
Cohesion: 0.13
Nodes (14): CURSOR_API_KEY, GH_TOKEN, REPO, jobs, list, runs-on, steps, name (+6 more)

### Community 22 - "draw-background.ts"
Cohesion: 0.22
Nodes (7): drawBamboo(), drawFightBackground(), drawGround(), drawMoon(), Call, lerpColor(), channel()

### Community 23 - "characters.d.ts"
Cohesion: 0.15
Nodes (12): Characters, Definition, DrawInput, Kind, Palette, Point, PoseParams, Rig (+4 more)

### Community 24 - "shared/types/central-state.d.ts"
Cohesion: 0.20
Nodes (6): CentralState, API, Listener, State, DeepPartial, Window

### Community 25 - "İş akışı"
Cohesion: 0.22
Nodes (8): Ajan tetikleme, Akış (direktörün okuduğu), Birleşmiş dallar, Eklenenler ve bekleyenler, GitHub Pages yayını, İş akışı, Roller (etiket = rol), Smoke ekran görüntüleri ve Drive

### Community 26 - "pre-commit"
Cohesion: 0.25
Nodes (7): lint, typecheck, run, pre-commit, commands, parallel, run

### Community 27 - "keyframes.d.ts"
Cohesion: 0.29
Nodes (6): Moves, EventKind, Keyframe, Move, MoveEvent, Pose

### Community 28 - "camera.d.ts"
Cohesion: 0.33
Nodes (5): Camera, Feel, Input, ReactionKind, State

### Community 29 - "AGENTS.md"
Cohesion: 0.40
Nodes (3): Her zaman, Nerede ne var, Yapı

### Community 30 - "pull_request_template.md"
Cohesion: 0.40
Nodes (4): Açık sorular, Doğrulama, Ne yaptım, Neyi yapmadım

### Community 31 - "Mimari (KABUL EDİLDİ — Ömer onayladı)"
Cohesion: 0.50
Nodes (3): Kabul edilen kararlar, Katmanlı klasör yapısı, Mimari (KABUL EDİLDİ — Ömer onayladı)

### Community 33 - "fight/types/central-state.d.ts"
Cohesion: 0.50
Nodes (3): CentralState, FightSlice, State

## Knowledge Gaps
- **19 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `mountFightScene`, `createCentralState`, `clamp`, `package.json`, `scene-mount.ts`, `draw-samurai.ts`, `validate.ts`, `camera/index.ts`, `draw-background.ts`?**
  _High betweenness centrality (0.119) - this node is a cross-community bridge._
- **Should `vitest` be split into smaller, more focused modules?**
  _Cohesion score 0.05411392405063291 - nodes in this community are weakly interconnected._
- **Why does `pixi.js` connect `draw-samurai.ts` to `mountFightScene`, `createCentralState`, `package.json`, `scene-mount.ts`, `createFightControls`, `fight-keyboard.ts`, `draw-background.ts`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **Should `mountFightScene` be split into smaller, more focused modules?**
  _Cohesion score 0.07042253521126761 - nodes in this community are weakly interconnected._
- **Why does `mountFightScene()` connect `mountFightScene` to `vitest`, `createCentralState`, `clamp`, `scene-mount.ts`, `draw-samurai.ts`, `createFightControls`, `camera/index.ts`, `fight-keyboard.ts`, `draw-background.ts`?**
  _High betweenness centrality (0.033) - this node is a cross-community bridge._
- **Should `createCentralState` be split into smaller, more focused modules?**
  _Cohesion score 0.05660377358490566 - nodes in this community are weakly interconnected._
- **Should `clamp` be split into smaller, more focused modules?**
  _Cohesion score 0.08865248226950355 - nodes in this community are weakly interconnected._