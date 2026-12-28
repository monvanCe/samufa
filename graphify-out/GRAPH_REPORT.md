# Graph Report - samufa  (2026-12-28)

## Corpus Check
- 63 files · ~6,077 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: .mdc 5, (none) 3)

## Summary
- 322 nodes · 357 edges · 38 communities (20 shown, 18 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.5)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a282175b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- env
- steps
- compilerOptions
- vitest
- validate.ts
- steps
- flow.yml
- list-models.yml
- scripts
- sample.ts
- steps
- central-state.d.ts
- pre-commit
- İş akışı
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
2. `compilerOptions` - 11 edges
3. `vitest` - 10 edges
4. `env` - 9 edges
5. `steps` - 9 edges
6. `validateMove()` - 9 edges
7. `fail()` - 8 edges
8. `paths` - 8 edges
9. `steps` - 7 edges
10. `deepMerge()` - 7 edges

## Surprising Connections (you probably didn't know these)
- `run()` --calls--> `createFixedStepper()`  [EXTRACTED]
  src/app/shared/utils/clock.test.ts → src/app/shared/utils/clock.ts
- `lerpPose()` --calls--> `lerp()`  [EXTRACTED]
  src/shared/moves/services/sample.ts → src/app/shared/utils/math.ts

## Import Cycles
- None detected.

## Communities (38 total, 18 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.08
Nodes (28): dependencies, pixi.js@^8.24.0, devDependencies, eslint@^10.17.0, @eslint/js@^10.0.1, knip@^6.59.0, lefthook@^2.3.3, @playwright/test@^1.66.1 (+20 more)

### Community 1 - "env"
Cohesion: 0.07
Nodes (27): if, runs-on, steps, BODY, CURSOR_API_KEY, GH_TOKEN, LABEL, NUM (+19 more)

### Community 2 - "steps"
Cohesion: 0.07
Nodes (27): RCLONE_CONF, jobs, smoke, name, on, pull_request, push, schedule (+19 more)

### Community 3 - "compilerOptions"
Cohesion: 0.08
Nodes (19): compilerOptions, isolatedModules, lib, module, moduleResolution, noUncheckedIndexedAccess, paths, skipLibCheck (+11 more)

### Community 4 - "vitest"
Cohesion: 0.14
Nodes (9): vitest@^5.1.2, vitest, app, deepMerge(), isPlainObject(), createCentralState(), notify(), INITIAL_STATE (+1 more)

### Community 5 - "validate.ts"
Cohesion: 0.29
Nodes (12): EVENT_KINDS, fail(), isPlainObject(), MoveValidationError, POSE_KEYS, requireFiniteNumber(), requireNonEmptyString(), validPose (+4 more)

### Community 6 - "steps"
Cohesion: 0.12
Nodes (15): runs-on, steps, jobs, check, name, on, pull_request, push (+7 more)

### Community 7 - "flow.yml"
Cohesion: 0.13
Nodes (11): concurrency, cancel-in-progress, group, name, on, push, permissions, actions (+3 more)

### Community 8 - "list-models.yml"
Cohesion: 0.13
Nodes (14): CURSOR_API_KEY, GH_TOKEN, REPO, jobs, list, runs-on, steps, name (+6 more)

### Community 9 - "scripts"
Cohesion: 0.13
Nodes (15): scripts, build, codemap, dev, format, format:check, knip, lint (+7 more)

### Community 10 - "sample.ts"
Cohesion: 0.25
Nodes (9): clamp(), lerp(), copyPose(), eventsBetween(), lerpPose(), POSE_KEYS, samplePose(), makeMove() (+1 more)

### Community 11 - "steps"
Cohesion: 0.15
Nodes (13): GH_TOKEN, runs-on, steps, jobs, flow, env, if, name (+5 more)

### Community 12 - "central-state.d.ts"
Cohesion: 0.20
Nodes (6): CentralState, API, Listener, State, DeepPartial, Window

### Community 13 - "pre-commit"
Cohesion: 0.25
Nodes (7): lint, typecheck, run, pre-commit, commands, parallel, run

### Community 14 - "İş akışı"
Cohesion: 0.29
Nodes (6): Ajan tetikleme, Akış (direktörün okuduğu), Drive, Eklenenler ve bekleyenler, İş akışı, Roller (etiket = rol)

### Community 15 - "createFixedStepper"
Cohesion: 0.48
Nodes (4): assertValidStepSeconds(), createFixedStepper(), sanitizeFrameSeconds(), run()

### Community 16 - "keyframes.d.ts"
Cohesion: 0.29
Nodes (6): Moves, EventKind, Keyframe, Move, MoveEvent, Pose

### Community 17 - "AGENTS.md"
Cohesion: 0.40
Nodes (3): Her zaman, Nerede ne var, Yapı

### Community 18 - "pull_request_template.md"
Cohesion: 0.40
Nodes (4): Açık sorular, Doğrulama, Ne yaptım, Neyi yapmadım

### Community 19 - "Mimari (KABUL EDİLDİ — Ömer onayladı)"
Cohesion: 0.50
Nodes (3): Kabul edilen kararlar, Katmanlı klasör yapısı, Mimari (KABUL EDİLDİ — Ömer onayladı)

## Knowledge Gaps
- **18 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `vitest` to `package.json`, `validate.ts`, `sample.ts`, `createFixedStepper`?**
  _High betweenness centrality (0.109) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.08333333333333333 - nodes in this community are weakly interconnected._
- **Why does `scripts` connect `scripts` to `package.json`?**
  _High betweenness centrality (0.034) - this node is a cross-community bridge._
- **Should `env` be split into smaller, more focused modules?**
  _Cohesion score 0.07142857142857142 - nodes in this community are weakly interconnected._
- **Should `steps` be split into smaller, more focused modules?**
  _Cohesion score 0.07142857142857142 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.08 - nodes in this community are weakly interconnected._
- **Should `vitest` be split into smaller, more focused modules?**
  _Cohesion score 0.1380952380952381 - nodes in this community are weakly interconnected._