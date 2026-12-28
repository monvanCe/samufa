# Graph Report - samufa  (2026-12-28)

## Corpus Check
- 72 files · ~8,110 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: .mdc 5, (none) 3)

## Summary
- 390 nodes · 480 edges · 39 communities (21 shown, 18 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.5)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `43025c9b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- rules.ts
- package.json
- steps
- env
- steps
- validate.ts
- compilerOptions
- steps
- steps
- list-models.yml
- scripts
- deepMerge
- fight.d.ts
- central-state.d.ts
- İş akışı
- pre-commit
- createFixedStepper
- keyframes.d.ts
- AGENTS.md
- pull_request_template.md
- Mimari (KABUL EDİLDİ — Ömer onayladı)
- timing.d.ts
- task.md
- verify.md
- format.sh
- CODEMAP.md
- 0001-stack-and-guards.md
- task-card-template.md
- task-card.md
- README.md

## God Nodes (most connected - your core abstractions)
1. `scripts` - 15 edges
2. `vitest` - 13 edges
3. `compilerOptions` - 11 edges
4. `createInitialState()` - 10 edges
5. `advance()` - 10 edges
6. `env` - 9 edges
7. `createFight()` - 9 edges
8. `validateMove()` - 9 edges
9. `steps` - 8 edges
10. `fail()` - 8 edges

## Surprising Connections (you probably didn't know these)
- `run()` --calls--> `createFixedStepper()`  [EXTRACTED]
  src/app/shared/utils/clock.test.ts → src/app/shared/utils/clock.ts
- `lerpPose()` --calls--> `lerp()`  [EXTRACTED]
  src/shared/moves/services/sample.ts → src/app/shared/utils/math.ts
- `near()` --calls--> `createInitialState()`  [EXTRACTED]
  src/features/fight/services/bot.test.ts → src/features/fight/services/rules.ts
- `facing()` --calls--> `createInitialState()`  [EXTRACTED]
  src/features/fight/services/rules.test.ts → src/features/fight/services/rules.ts
- `run()` --calls--> `advance()`  [EXTRACTED]
  src/features/fight/services/rules.test.ts → src/features/fight/services/rules.ts

## Import Cycles
- None detected.

## Communities (39 total, 18 thin omitted)

### Community 0 - "rules.ts"
Cohesion: 0.10
Nodes (26): vitest, clamp(), lerp(), createRng(), EPSILON, TUNING, createBot(), near() (+18 more)

### Community 1 - "package.json"
Cohesion: 0.08
Nodes (29): dependencies, pixi.js@^8.24.0, devDependencies, eslint@^10.17.0, @eslint/js@^10.0.1, knip@^6.59.0, lefthook@^2.3.3, @playwright/test@^1.66.1 (+21 more)

### Community 2 - "steps"
Cohesion: 0.07
Nodes (26): concurrency, cancel-in-progress, group, GH_TOKEN, runs-on, steps, jobs, flow (+18 more)

### Community 3 - "env"
Cohesion: 0.07
Nodes (27): if, runs-on, steps, BODY, CURSOR_API_KEY, GH_TOKEN, LABEL, NUM (+19 more)

### Community 4 - "steps"
Cohesion: 0.08
Nodes (25): jobs, smoke, name, on, pull_request, push, schedule, workflow_dispatch (+17 more)

### Community 5 - "validate.ts"
Cohesion: 0.17
Nodes (19): copyPose(), eventsBetween(), lerpPose(), POSE_KEYS, samplePose(), makeMove(), poseAt(), EVENT_KINDS (+11 more)

### Community 6 - "compilerOptions"
Cohesion: 0.08
Nodes (19): compilerOptions, isolatedModules, lib, module, moduleResolution, noUncheckedIndexedAccess, paths, skipLibCheck (+11 more)

### Community 7 - "steps"
Cohesion: 0.12
Nodes (16): GH_TOKEN, jobs, prune, name, on, push, permissions, contents (+8 more)

### Community 8 - "steps"
Cohesion: 0.12
Nodes (15): runs-on, steps, jobs, check, name, on, pull_request, push (+7 more)

### Community 9 - "list-models.yml"
Cohesion: 0.13
Nodes (14): CURSOR_API_KEY, GH_TOKEN, REPO, jobs, list, runs-on, steps, name (+6 more)

### Community 10 - "scripts"
Cohesion: 0.13
Nodes (15): scripts, build, codemap, dev, format, format:check, knip, lint (+7 more)

### Community 11 - "deepMerge"
Cohesion: 0.20
Nodes (6): app, deepMerge(), isPlainObject(), createCentralState(), notify(), INITIAL_STATE

### Community 12 - "fight.d.ts"
Cohesion: 0.14
Nodes (8): Fight, API, Bot, Fighter, Input, Phase, Side, State

### Community 13 - "central-state.d.ts"
Cohesion: 0.20
Nodes (6): CentralState, API, Listener, State, DeepPartial, Window

### Community 14 - "İş akışı"
Cohesion: 0.25
Nodes (7): Ajan tetikleme, Akış (direktörün okuduğu), Birleşmiş dallar, Eklenenler ve bekleyenler, İş akışı, Roller (etiket = rol), Smoke ekran görüntüleri ve Drive

### Community 15 - "pre-commit"
Cohesion: 0.25
Nodes (7): lint, typecheck, run, pre-commit, commands, parallel, run

### Community 16 - "createFixedStepper"
Cohesion: 0.48
Nodes (4): assertValidStepSeconds(), createFixedStepper(), sanitizeFrameSeconds(), run()

### Community 17 - "keyframes.d.ts"
Cohesion: 0.29
Nodes (6): Moves, EventKind, Keyframe, Move, MoveEvent, Pose

### Community 18 - "AGENTS.md"
Cohesion: 0.40
Nodes (3): Her zaman, Nerede ne var, Yapı

### Community 19 - "pull_request_template.md"
Cohesion: 0.40
Nodes (4): Açık sorular, Doğrulama, Ne yaptım, Neyi yapmadım

### Community 20 - "Mimari (KABUL EDİLDİ — Ömer onayladı)"
Cohesion: 0.50
Nodes (3): Kabul edilen kararlar, Katmanlı klasör yapısı, Mimari (KABUL EDİLDİ — Ömer onayladı)

## Knowledge Gaps
- **18 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `rules.ts` to `package.json`, `validate.ts`, `deepMerge`, `createFixedStepper`?**
  _High betweenness centrality (0.116) - this node is a cross-community bridge._
- **Should `rules.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10048309178743961 - nodes in this community are weakly interconnected._
- **Why does `scripts` connect `scripts` to `package.json`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.08021390374331551 - nodes in this community are weakly interconnected._
- **Should `steps` be split into smaller, more focused modules?**
  _Cohesion score 0.06666666666666667 - nodes in this community are weakly interconnected._
- **Should `env` be split into smaller, more focused modules?**
  _Cohesion score 0.07142857142857142 - nodes in this community are weakly interconnected._
- **Should `steps` be split into smaller, more focused modules?**
  _Cohesion score 0.07692307692307693 - nodes in this community are weakly interconnected._