# Elon OS

**Where would a leader’s time make the biggest difference this week?**

[ApplePark Lab](https://github.com/appleparklab) · [日本語](README.md) · English · [MIT](LICENSE)

Eight companies sign each week. Four go live. Should you hire more salespeople? Elon OS first asks what customers are waiting for. It helps you identify one decision that needs leadership, delegate work the team can handle, or ask for the missing evidence.

An independent project inspired by Elon Musk’s public remarks. No affiliation with Musk or his companies.

## Same numbers, different decisions

```mermaid
flowchart TD
    A["8 signed · 4 live"] --> Q{"Where is the queue?"}
    Q -->|A| D["4 submitted · 4 configured"]
    Q -->|B| S["8 submitted · 4 configured"]
    D --> X["4 waiting for documents<br/>Ask what prevents submission"]
    S --> Y["4 waiting for setup<br/>Check start dates and labor time"]
    classDef probe fill:#e0f2fe,stroke:#0284c7,color:#0c4a6e
    class X,Y probe
```

These fictional examples start with an empty queue and have no dropouts. In practice, signings and activations can involve different customers. Subtracting the totals alone cannot establish backlog or cause.

## What the leader sees in case B

> **Decision this week — Allow a one-week trial of default colors for customers who have agreed to them.**
>
> Company policy requires the business lead to approve exceptions. The onboarding team runs the trial and reviews it on December 21.

| Decision factor | Fictional evidence and reasoning |
|---|---|
| Alternative | All four waiting customers requested immediate access, weakening the scheduled-start explanation. |
| Estimate | 360 minutes per week ÷ 90 minutes per setup gives 4 activations. Removing 30 minutes could bring that to 6. |
| Option deferred | Borrowing 180 minutes could also add two activations but would delay another team. |
| What would change the decision | Revisit the estimate if setup takes over 60 minutes. Stop and restore custom settings on the first contract mismatch or color complaint. |

**Next week, six go live and six are still waiting.** The trial reached its target, but 4 carried over + 8 arrivals − 6 completions leaves 6 in the queue. The business goal is still 8 per week. The next review reopens the diagnosis. A before-and-after change alone cannot prove causation.

## How the decision loop works

Codex reads the records and uses the relevant skills to develop hypotheses and compare options. The Node.js harness checks counts and required evidence fields. A person decides whether to act.

```mermaid
flowchart TD
    A["Goal, period and outcome"] --> B{"Business goal met?"}
    B -->|Yes| M["Monitor"]
    B -->|No| C{"One plausible constraint?"}
    C -->|No| Q["Ask for evidence"]
    C -->|Yes| D["Separate requirements and test alternatives"]
    D --> E{"Options, authority and stop rules ready?"}
    E -->|No| Q
    E -->|Leadership| L["Request approval"]
    E -->|Team| T["Delegate"]
    L --> R["Review execution and outcomes"]
    T --> R
    R -->|Comparable| A
    R -->|Breach or missing data| Z["Recommend stopping or defer evaluation"]
    classDef decision fill:#d1fae5,stroke:#059669,color:#064e3b
    classDef waitNode fill:#fef3c7,stroke:#d97706,color:#78350f
    class L,T decision
    class Q,Z waitNode
```

When the run asks a question, add evidence and rerun. The tool does not contact staff, change operations or schedule reviews automatically.

### Six skills

| Skill | Question |
|---|---|
| [Bottleneck](skills/bottleneck.md) | Would clearing one more item increase final completions? |
| [First principles](skills/first-principles.md) | What does the customer need, and what is just convention? |
| [Challenge](skills/challenge.md) | Which record distinguishes competing explanations? What would disprove the hypothesis? |
| [Algorithm](skills/algorithm.md) | Question requirements → delete → simplify → accelerate → automate. Have earlier steps been considered before the chosen one? |
| [Time allocation](skills/time-allocation.md) | Can the team decide? Whose approval is needed? |
| [Review](skills/review.md) | Was the trial run? Did quality suffer? How did completions and queues change? |

## Install and run

Use Git and preferably Node.js 22 or later. The CLI needs no npm packages or API keys. If already installed, run the tests from the existing folder.

```sh
git clone https://github.com/appleparklab/Elon-OS.git ~/.codex/skills/elon-os
cd ~/.codex/skills/elon-os
node --test
```

In a new Codex session, try the following. The skill instructions, example data and CLI output are in Japanese.

```text
$elon-os Eight companies sign each week, but only four go live. Should I hire more salespeople? Please explain in English.
```

### Reproduce the example with the CLI alone

```sh
node harness/run.mjs decide examples/missing.json
node harness/run.mjs decide examples/documents.json
node harness/run.mjs decide examples/setup.json
node harness/run.mjs review examples/setup.json examples/next.json
```

| Input | Expected output |
|---|---|
| [missing.json](examples/missing.json) | 確認 · Ask for stage records. |
| [documents.json](examples/documents.json) | 確認 · Documents are pending. The cause remains unknown. |
| [setup.json](examples/setup.json) | 経営判断 · Seek approval for the default-color trial. |
| [setup.json](examples/setup.json) → [next.json](examples/next.json) | 検証目標達成 · Trial target reached, delta +2. The next status is 確認. |

## Use your own records

1. Copy an example outside Git. Replace the metric, period, actual count, goal and source. The CLI accepts JSON. Use Codex to interpret prose.
2. Set `linear` to true only for sequential stages with matching periods, identical units and no dropouts. Each stage must balance `start + in = out + end`. Output must match the next input. Estimate `capacity` independently.
3. A candidate has a growing queue or a residual queue at full capacity. For one candidate, the estimate is the minimum of goal minus its completions, its ending queue and spare capacity at each downstream stage. It does not model time lags or demand changes.
4. Fill `analysis` from actual evidence. The option’s `phase` ranges from 0 for questioning requirements to 4 for automation. The harness cannot verify claims or safety. Set `verified` and `safe` only after checking.
5. Populate `followup` with the previous period, action, execution status, stop-rule breach, comparability and record. Pass the previous and current input files to `review` in that order.

**Privacy**　The CLI sends no data over the network. Optional `--save` stores plaintext inputs and results under `private/history` in the current directory. Git exclusions apply inside this repository. Redact records before sharing. Data sent to Codex is subject to your environment’s data policies.

## Sources and implementation

The time-allocation approach draws on the [Dwarkesh Podcast](https://www.dwarkesh.com/p/elon-musk) and the improvement sequence on the [Lex Fridman Podcast at 44:08](https://lexfridman.com/elon-musk-and-neuralink-team-transcript). The weekly limit, consistency checks and approval rules are project design choices.

[Source notes in Japanese](knowledge/sources.md) · [Codex](SKILL.md) · [CLI](harness/run.mjs) · [Decision rules](harness/decision.mjs) · [Tests](tests/decision.test.mjs)
