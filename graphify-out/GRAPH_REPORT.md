# Graph Report - samufa  (2026-12-28)

## Corpus Check
- 53 files · ~4,840 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: .mdc 5, (none) 3)

## Summary
- 277 nodes · 298 edges · 41 communities (18 shown, 23 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.5)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `55eeea33`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- validate.ts
- steps
- on
- dispatch-cursor-agent.yml
- flow.yml
- list-models.yml
- scripts
- env
- steps
- steps
- compilerOptions
- clock.ts
- pre-commit
- İş akışı
- AGENTS.md
- pull_request_template.md
- Mimari (KABUL EDİLDİ — Ömer onayladı)
- math.test.ts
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
2. `compilerOptions` - 10 edges
3. `env` - 9 edges
4. `steps` - 9 edges
5. `validateMove()` - 9 edges
6. `fail()` - 8 edges
7. `steps` - 7 edges
8. `vitest` - 7 edges
9. `requireFiniteNumber()` - 6 edges
10. `validateKeyframe()` - 6 edges

## Surprising Connections (you probably didn't know these)
- `run()` --calls--> `createFixedStepper()`  [EXTRACTED]
  src/shared/clock.test.ts → src/shared/clock.ts

## Import Cycles
- None detected.

## Communities (41 total, 23 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.07
Nodes (32): dependencies, pixi.js@^8.24.0, devDependencies, eslint@^10.17.0, @eslint/js@^10.0.1, knip@^6.59.0, lefthook@^2.3.3, @playwright/test@^1.66.1 (+24 more)

### Community 1 - "validate.ts"
Cohesion: 0.24
Nodes (16): Keyframe, Move, MoveEvent, Pose, EVENT_KINDS, fail(), isPlainObject(), MoveValidationError (+8 more)

### Community 2 - "steps"
Cohesion: 0.12
Nodes (15): runs-on, steps, jobs, check, name, on, pull_request, push (+7 more)

### Community 3 - "on"
Cohesion: 0.12
Nodes (15): jobs, smoke, name, on, pull_request, push, schedule, workflow_dispatch (+7 more)

### Community 4 - "dispatch-cursor-agent.yml"
Cohesion: 0.13
Nodes (14): if, runs-on, types, jobs, dispatch, name, on, issues (+6 more)

### Community 5 - "flow.yml"
Cohesion: 0.13
Nodes (11): concurrency, cancel-in-progress, group, name, on, push, permissions, actions (+3 more)

### Community 6 - "list-models.yml"
Cohesion: 0.13
Nodes (14): CURSOR_API_KEY, GH_TOKEN, REPO, jobs, list, runs-on, steps, name (+6 more)

### Community 7 - "scripts"
Cohesion: 0.13
Nodes (15): scripts, build, codemap, dev, format, format:check, knip, lint (+7 more)

### Community 8 - "env"
Cohesion: 0.15
Nodes (13): steps, BODY, CURSOR_API_KEY, GH_TOKEN, LABEL, NUM, PR_URL, REPO (+5 more)

### Community 9 - "steps"
Cohesion: 0.15
Nodes (13): GH_TOKEN, runs-on, steps, jobs, flow, env, if, name (+5 more)

### Community 10 - "steps"
Cohesion: 0.17
Nodes (12): RCLONE_CONF, steps, continue-on-error, env, id, if, name, run (+4 more)

### Community 11 - "compilerOptions"
Cohesion: 0.17
Nodes (11): compilerOptions, isolatedModules, lib, module, moduleResolution, noUncheckedIndexedAccess, skipLibCheck, strict (+3 more)

### Community 12 - "clock.ts"
Cohesion: 0.33
Nodes (5): assertValidStepSeconds(), createFixedStepper(), sanitizeFrameSeconds(), Stepper, run()

### Community 13 - "pre-commit"
Cohesion: 0.25
Nodes (7): lint, typecheck, run, pre-commit, commands, parallel, run

### Community 14 - "İş akışı"
Cohesion: 0.29
Nodes (6): Ajan tetikleme, Akış (direktörün okuduğu), Drive, Eklenenler ve bekleyenler, İş akışı, Roller (etiket = rol)

### Community 15 - "AGENTS.md"
Cohesion: 0.40
Nodes (3): Her zaman, Nerede ne var, Yapı

### Community 16 - "pull_request_template.md"
Cohesion: 0.40
Nodes (4): Açık sorular, Doğrulama, Ne yaptım, Neyi yapmadım

### Community 17 - "Mimari (KABUL EDİLDİ — Ömer onayladı)"
Cohesion: 0.50
Nodes (3): Kabul edilen kararlar, Mimari (KABUL EDİLDİ — Ömer onayladı), Önerilen klasör yapısı (feature-based)

## Knowledge Gaps
- **23 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `package.json` to `validate.ts`, `clock.ts`, `math.test.ts`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06585365853658537 - nodes in this community are weakly interconnected._
- **Why does `scripts` connect `scripts` to `package.json`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **Should `steps` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._
- **Should `on` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._
- **Should `dispatch-cursor-agent.yml` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Should `flow.yml` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._