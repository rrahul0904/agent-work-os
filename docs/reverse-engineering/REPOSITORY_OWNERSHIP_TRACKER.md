# Product repository ownership tracker

This tracker records the owning repository for independent products identified in the Agent Work OS branch reconciliation. Agent Work OS may orchestrate these products; it does not own their implementations. Source branch names are normalized for GitHub by replacing `/` with `-` where an independent repository was created. Related branches for one product are retained together as branches in the product repository.

| Product | Source branch family | Canonical repository | Migration status |
|---|---|---|---|
| Context Continuity | `feature/context-continuity*`, `feature/continuity-git-checkpoint` | [feature-context-continuity](https://github.com/rrahul0904/feature-context-continuity) | Migrated; tests passed (21/21) |
| Research Ledger | `build/research-ledger-v0.1`, `feature/research-ledger-v0.3*`, `rea/researchbench-convergence*` | [rea-researchbench-convergence](https://github.com/rrahul0904/rea-researchbench-convergence) | Migrated; product checks passed |
| ReasonPT Lab | `feat/reasonpt-lab` | [feat-reasonpt-lab](https://github.com/rrahul0904/feat-reasonpt-lab) | Migrated; static HTTP smoke passed |
| NightForge | `feat/nightforge-autonomous-game-studio` | [feat-nightforge-autonomous-game-studio](https://github.com/rrahul0904/feat-nightforge-autonomous-game-studio) | Migrated; static HTTP smoke passed |
| Visual Intelligence Platform | `feat/visual-intelligence-platform` | [feat-visual-intelligence-platform](https://github.com/rrahul0904/feat-visual-intelligence-platform) | Migrated; tests passed (42/42) |
| CAD Agent Studio | `rea/cad-agent-studio` | [rea-cad-agent-studio](https://github.com/rrahul0904/rea-cad-agent-studio) | Migrated; core tests passed (6/6); CadQuery worker environment not verified |
| Caseboard Evidence Canvas | `rea/caseboard-evidence-canvas` | [rea-caseboard-evidence-canvas](https://github.com/rrahul0904/rea-caseboard-evidence-canvas) | Migrated; tests passed (9/9) |
| Learn Anything Studio | `re-claudemy-learn-anything`, `learn-anything-deploy-receipt` | [re-claudemy-learn-anything](https://github.com/rrahul0904/re-claudemy-learn-anything) | Migrated; tests passed (3/3) |
| Design Supply Lab | `rea/design-supply-lab-163` | [rea-design-supply-lab-163](https://github.com/rrahul0904/rea-design-supply-lab-163) | Migrated; checks passed (18/18) |
| Graphophone Sonic Math Lab | `reverse/graphophone-sonic-math-lab` | [reverse-graphophone-sonic-math-lab](https://github.com/rrahul0904/reverse-graphophone-sonic-math-lab) | Migrated; tests passed (6/6) |
| HomeQuest | `reverse/homequest-household-game` | [reverse-homequest-household-game](https://github.com/rrahul0904/reverse-homequest-household-game) | Migrated; tests passed (5/5) |
| Companion OS | `reverse/companion-os-abhidu-cleanroom` | [reverse-companion-os-abhidu-cleanroom](https://github.com/rrahul0904/reverse-companion-os-abhidu-cleanroom) | Migrated; tests passed (3/3) |
| Figcraft Collaborative Design | `reverse/figcraft-collaborative-design` | [reverse-figcraft-collaborative-design](https://github.com/rrahul0904/reverse-figcraft-collaborative-design) | Migrated; tests passed (5/5) |
| KnockDeck | `reverse/knockdeck-macos` | [reverse-knockdeck-macos](https://github.com/rrahul0904/reverse-knockdeck-macos) | Migrated; build passed; XCTest blocked because this host lacks XCTest |
| SEO Keyword Intelligence | `reverse/seo-keyword-intelligence-v2` | [reverse-seo-keyword-intelligence-v2](https://github.com/rrahul0904/reverse-seo-keyword-intelligence-v2) | Migrated; tests passed (4/4) |
| Wingbird Dating Copilot | `reverse/wingbird-dating-copilot` | [reverse-wingbird-dating-copilot](https://github.com/rrahul0904/reverse-wingbird-dating-copilot) | Migrated; tests passed (9/9) |
| REBILT Portfolio Factory | `reverse/rebilt-portfolio-factory` | [reverse-rebilt-portfolio-factory](https://github.com/rrahul0904/reverse-rebilt-portfolio-factory) | Migrated; static HTTP smoke passed |
| Mechanism Lab | `reverse/mechanism-lab` | [mechanismlab](https://github.com/rrahul0904/mechanismlab) | Reconciliation PR pending |

## Ownership decisions still required

The approved reconciliation CSV marks uncertain branches individually. Those branches remain in Agent Work OS and are not deleted, migrated, or merged until their ownership is decided. In particular, product-shaped work that is also a platform capability or whose documentation describes it as an Agent Work OS module must be reviewed at the branch level.
