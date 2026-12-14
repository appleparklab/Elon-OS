# Elon OS

[ApplePark Lab](https://github.com/appleparklab) · [日本語](README.md) · English · [MIT](LICENSE)

**Which decision needs your attention this week?** Elon OS is a Codex skill for leaders who want to find the one decision that will help their team move forward.

Suppose you ask, “Customers wait too long for quotes. Should we hire someone?” First, find out **whether the team spent that time preparing the quote or waiting for you to approve it**.

If completed quotes sit in your inbox, the decision becomes “Which quotes really need my approval?” If the cause is unclear, the first question is “When was the last quote ready, and when was it approved?”

## Where the harness runs and what it checks

| Open | Responsibility |
|---|---|
| [SKILL.md](SKILL.md) → [skills/](skills/) | Codex interprets the request, investigates causes and prepares the input. |
| [harness/run.mjs](harness/run.mjs) | Entry point. Reads the files, dispatches the command and prints the result. |
| [harness/decision.mjs](harness/decision.mjs) · `decide()` | Checks counts, competing explanations, options, authority and stop conditions. Returns a question at the first gap. |
| [harness/decision.mjs](harness/decision.mjs) · `review()` | Compares the trial with the previous proposal. When comparable, calls `decide()` again without recycling the old hypothesis. |

```mermaid
sequenceDiagram
    participant U as Leader
    participant C as Codex
    participant H as Harness
    U->>C: Question and records
    loop Only while new evidence is available
        C->>H: Run decide
        H-->>C: Evidence gaps or decision
        opt Evidence missing
            C-->>U: Ask for a specific record
            U->>C: New evidence
        end
    end
    C-->>U: Proposal or reason to pause
    U->>C: Trial results
    C->>H: Run review
    H->>H: If comparable, run decide again
    H-->>C: Outcome and next check
    C-->>U: What to reconsider
```

**During a conversation**　Codex looks for missing evidence and reruns the check when it finds some. The `skills` list names the relevant procedures. The program does not call a model or verify the truth of the records.

**After a trial**　A person supplies the results. A breach prompts a rollback recommendation. Incomparable evidence puts the review on hold. There is no weekly scheduler.

### Trace the quote example

```sh
node harness/demo.mjs
```

Run from the installed project folder. The [demo](harness/demo.mjs) feeds fictional records into the actual decision functions, printing each stage in Japanese.

| Evidence added | Result |
|---|---|
| Initial question | Ask where the delay occurred. |
| Preparation and approval records | Investigate approval delays and rule out late preparation. |
| Timely preparation and competing options | Pause to check who may change the approval policy. |
| Authority and stop rules | Ask the CEO to authorize a trial of department approval for standard quotes. |
| Next week’s deliveries | The trial met its target. The backlog still grew, so investigate again. |


## What is included

[Elon OS](SKILL.md) is a single entry point. It includes [notes on Musk’s public remarks](knowledge/sources.md), [six procedures for Codex](skills/) and a [Node.js harness](harness/decision.mjs) that checks whether a proposal meets the required conditions.

**The following tools informed the design.** Their original skills are neither bundled nor called at runtime. No separate installation of those tools is required.

| Design reference | Procedure adapted for Elon OS | File |
|---|---|---|
| Musk on time allocation, metric-diagnostics | Define the outcome and locate the stage limiting progress | [Bottleneck](skills/bottleneck.md) |
| First principles, gstack office-hours | Separate essential requirements from habits | [First principles](skills/first-principles.md) |
| Founder Studio, gstack investigate | Separate observations from hypotheses and test another explanation | [Challenge](skills/challenge.md) |
| Musk’s process improvement method, gstack plan-ceo-review | Consider removing work and compare the consequences of alternatives | [Algorithm](skills/algorithm.md) |
| AI Native Founder Orchestrator | Check whether the founder is holding up work and who can decide | [Time allocation](skills/time-allocation.md) |
| Edge Pipeline Orchestrator | Return incomplete proposals for evidence and reassess them | [Review](skills/review.md) |

## How a decision reaches you

```mermaid
flowchart TD
    A["Question and records"] --> B["Codex examines causes and options"]
    B --> C{"Harness checks counts and required fields"}
    C -->|Missing evidence| D["Ask a specific question"]
    D -->|New evidence| B
    C -->|Approval needed| E["Propose one decision"]
    C -->|Team has authority| F["Delegate"]
    C -->|Goal met| M["Monitor"]
    E --> G["Human decision, trial and review"]
    F --> G
    G -->|Next review| A
```

If approval gets faster but customers still receive quotes just as late, the problem remains. At the next review, check what happened after approval.

## Getting started

Use Git and preferably Node.js 22 or newer. Run once to install.

```sh
git clone https://github.com/appleparklab/Elon-OS.git ~/.codex/skills/elon-os
cd ~/.codex/skills/elon-os
node --test
```

Start a new Codex chat. The procedures and command-line output are in Japanese.

```text
$elon-os Customers wait too long for quotes. What should I check before hiring? Please answer in English.
```

You can start with a description. Without figures, expect a question first. Automated checks cover sequential workflows with consistent counts and periods. People verify the evidence and authority. The tool cannot approve changes or contact staff.

<details>
<summary>For developers · Run the harness on sample data</summary>

These fictional test files cover customer onboarding, a separate workflow from the quote example.

```sh
node harness/run.mjs decide examples/missing.json
node harness/run.mjs decide examples/documents.json
node harness/run.mjs decide examples/setup.json
node harness/run.mjs review examples/setup.json examples/next.json
```

## Use your own records

1. Copy an example outside Git. Replace the metric, period, actual count, goal and source. The CLI accepts JSON. Use Codex to interpret prose.
2. Set `linear` to true only for sequential stages with matching periods, identical units and no dropouts. Each stage must balance `start + in = out + end`. Output must match the next input. Estimate `capacity` independently.
3. A candidate has a growing queue or a residual queue at full capacity. For one candidate, the estimate is the minimum of goal minus its completions, its ending queue and spare capacity at each downstream stage. It does not model time lags or demand changes.
4. Fill `analysis` from actual evidence. The option’s `phase` ranges from 0 for questioning requirements to 4 for automation. The harness cannot verify claims or safety. Set `verified` and `safe` only after checking.
5. Populate `followup` with the previous period, action, execution status, stop-rule breach, comparability and record. Pass the previous and current input files to `review` in that order.

**Privacy**　The CLI sends no data over the network. Optional `--save` stores plaintext inputs and results under `private/history` in the current directory. Git exclusions apply inside this repository. Redact records before sharing. Data sent to Codex is subject to your environment’s data policies.

</details>

## Sources and implementation

The time-allocation approach draws on the [Dwarkesh Podcast](https://www.dwarkesh.com/p/elon-musk) and the improvement sequence on the [Lex Fridman Podcast at 44:08](https://lexfridman.com/elon-musk-and-neuralink-team-transcript). The weekly limit, consistency checks and approval rules are project design choices.

[Source notes in Japanese](knowledge/sources.md) · [Codex](SKILL.md) · [CLI](harness/run.mjs) · [Decision rules](harness/decision.mjs) · [Tests](tests/decision.test.mjs)

Independent project. No affiliation with Elon Musk or his companies.
