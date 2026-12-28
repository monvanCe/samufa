# Graph Report - samufa  (2026-12-28)

## Corpus Check
- 104 files · ~14,400 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: .mdc 5, (none) 3)

## Summary
- 575 nodes · 851 edges · 47 communities (27 shown, 20 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 6 edges (avg confidence: 0.79)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9cd3935b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scene-mount.ts
- main.ts
- rules.ts
- vitest
- package.json
- steps
- env
- pages.yml
- steps
- validate.ts
- mount.ts
- fight.d.ts
- compilerOptions
- steps
- steps
- list-models.yml
- scripts
- shared/types/central-state.d.ts
- İş akışı
- characters.d.ts
- pre-commit
- keyframes.d.ts
- AGENTS.md
- pull_request_template.md
- Mimari (KABUL EDİLDİ — Ömer onayladı)
- timing.d.ts
- FightSceneMount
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
1. `vitest` - 26 edges
2. `mountFightScene()` - 21 edges
3. `scripts` - 15 edges
4. `clamp()` - 15 edges
5. `mountFight()` - 14 edges
6. `pixi.js` - 12 edges
7. `createFight()` - 12 edges
8. `createInitialState()` - 12 edges
9. `createCentralState()` - 11 edges
10. `lerp()` - 11 edges

## Surprising Connections (you probably didn't know these)
- `run()` --calls--> `createFixedStepper()`  [EXTRACTED]
  src/app/shared/utils/clock.test.ts → src/app/shared/utils/clock.ts
- `lerpPose()` --calls--> `lerp()`  [EXTRACTED]
  src/shared/moves/services/sample.ts → src/app/shared/utils/math.ts
- `layoutFightButtons()` --calls--> `clamp()`  [EXTRACTED]
  src/features/fight/components/button-layout.ts → src/app/shared/utils/math.ts
- `applyInput()` --calls--> `clamp()`  [EXTRACTED]
  src/features/fight/services/rules.ts → src/app/shared/utils/math.ts
- `keepApart()` --calls--> `clamp()`  [EXTRACTED]
  src/features/fight/services/rules.ts → src/app/shared/utils/math.ts

## Import Cycles
- None detected.

## Communities (47 total, 20 thin omitted)

### Community 0 - "scene-mount.ts"
Cohesion: 0.07
Nodes (31): pixi.js, ButtonCircle, FightButtonLayout, layoutFightButtons(), drawFightBackground(), lerpChannel(), drawHealthBars(), ControlState (+23 more)

### Community 1 - "main.ts"
Cohesion: 0.07
Nodes (24): attachFightKeyboard(), onBlur(), onKeyDown(), onKeyUp(), publishMove(), ATTACK_KEYS, computeMove(), isFightAttackKey() (+16 more)

### Community 2 - "rules.ts"
Cohesion: 0.10
Nodes (24): createRng(), EPSILON, TUNING, IDLE, createBot(), near(), createFight(), NONE (+16 more)

### Community 3 - "vitest"
Cohesion: 0.12
Nodes (26): vitest, clamp(), lerp(), computeFightCamera(), INITIAL, initialFightCamera(), worldUnitScale(), BOT_SAMURAI (+18 more)

### Community 4 - "package.json"
Cohesion: 0.08
Nodes (28): dependencies, pixi.js@^8.24.0, devDependencies, eslint@^10.17.0, @eslint/js@^10.0.1, knip@^6.59.0, lefthook@^2.3.3, @playwright/test@^1.66.1 (+20 more)

### Community 5 - "steps"
Cohesion: 0.07
Nodes (26): concurrency, cancel-in-progress, group, GH_TOKEN, runs-on, steps, jobs, flow (+18 more)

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

### Community 10 - "mount.ts"
Cohesion: 0.13
Nodes (12): assertValidStepSeconds(), createFixedStepper(), sanitizeFrameSeconds(), run(), combineMove(), createDefaultSlice(), FightSummary, mountFight() (+4 more)

### Community 11 - "fight.d.ts"
Cohesion: 0.11
Nodes (9): Fight, API, Bot, Fighter, Input, Mount, Phase, Side (+1 more)

### Community 12 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, isolatedModules, lib, module, moduleResolution, noUncheckedIndexedAccess, paths, skipLibCheck (+10 more)

### Community 13 - "steps"
Cohesion: 0.12
Nodes (16): GH_TOKEN, jobs, prune, name, on, push, permissions, contents (+8 more)

### Community 14 - "steps"
Cohesion: 0.12
Nodes (15): runs-on, steps, jobs, check, name, on, pull_request, push (+7 more)

### Community 15 - "list-models.yml"
Cohesion: 0.13
Nodes (14): CURSOR_API_KEY, GH_TOKEN, REPO, jobs, list, runs-on, steps, name (+6 more)

### Community 16 - "scripts"
Cohesion: 0.13
Nodes (15): scripts, build, codemap, dev, format, format:check, knip, lint (+7 more)

### Community 17 - "shared/types/central-state.d.ts"
Cohesion: 0.20
Nodes (6): CentralState, API, Listener, State, DeepPartial, Window

### Community 18 - "İş akışı"
Cohesion: 0.22
Nodes (8): Ajan tetikleme, Akış (direktörün okuduğu), Birleşmiş dallar, Eklenenler ve bekleyenler, GitHub Pages yayını, İş akışı, Roller (etiket = rol), Smoke ekran görüntüleri ve Drive

### Community 19 - "characters.d.ts"
Cohesion: 0.22
Nodes (8): Characters, Definition, Kind, Palette, Point, PoseParams, SkeletonInput, SkeletonTiming

### Community 20 - "pre-commit"
Cohesion: 0.25
Nodes (7): lint, typecheck, run, pre-commit, commands, parallel, run

### Community 21 - "keyframes.d.ts"
Cohesion: 0.29
Nodes (6): Moves, EventKind, Keyframe, Move, MoveEvent, Pose

### Community 22 - "AGENTS.md"
Cohesion: 0.40
Nodes (3): Her zaman, Nerede ne var, Yapı

### Community 23 - "pull_request_template.md"
Cohesion: 0.40
Nodes (4): Açık sorular, Doğrulama, Ne yaptım, Neyi yapmadım

### Community 24 - "Mimari (KABUL EDİLDİ — Ömer onayladı)"
Cohesion: 0.50
Nodes (3): Kabul edilen kararlar, Katmanlı klasör yapısı, Mimari (KABUL EDİLDİ — Ömer onayladı)

### Community 27 - "fight/types/central-state.d.ts"
Cohesion: 0.50
Nodes (3): CentralState, FightSlice, State

### Community 28 - "camera.d.ts"
Cohesion: 0.50
Nodes (3): Camera, Input, State

## Knowledge Gaps
- **20 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `scene-mount.ts`, `main.ts`, `rules.ts`, `package.json`, `validate.ts`, `mount.ts`?**
  _High betweenness centrality (0.095) - this node is a cross-community bridge._
- **Should `scene-mount.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0734006734006734 - nodes in this community are weakly interconnected._
- **Why does `pixi.js` connect `scene-mount.ts` to `main.ts`, `vitest`, `package.json`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **Should `main.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07293868921775898 - nodes in this community are weakly interconnected._
- **Why does `compilerOptions` connect `compilerOptions` to `mount.ts`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **Should `rules.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1024390243902439 - nodes in this community are weakly interconnected._
- **Should `vitest` be split into smaller, more focused modules?**
  _Cohesion score 0.11666666666666667 - nodes in this community are weakly interconnected._