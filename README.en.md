# Elon OS

[ApplePark Lab](https://github.com/appleparklab) · [日本語](README.md) · English · [MIT](LICENSE)

**Which decision needs your attention this week?**

A team asks for another hire because customers are waiting for quotes. If finished quotes sit in the CEO’s inbox, another employee could simply add to the queue.

Elon OS is a Codex skill for leaders deciding where to spend time, money and authority. It examines operating records, tests competing explanations and compares options. It identifies one decision for leadership, delegates within existing authority, or asks for evidence that could change the recommendation.

## Why Elon OS?

In a [Dwarkesh Podcast interview](https://www.dwarkesh.com/p/elon-musk), Elon Musk described spending two to three hours twice a week reviewing an AI chip while holding no regular meetings with a business making steady progress. The guiding question is **where would my involvement change the outcome for the whole business?**

“Elon” acknowledges the inspiration. “OS” describes a repeatable routine for making and revisiting decisions.

| Publicly described principle | Application | Decision it informs |
|---|---|---|
| [Focus on the limiting factor](https://www.dwarkesh.com/p/elon-musk) | Check where work accumulates and whether downstream teams have capacity | Where to invest time |
| [First principles and negative feedback](https://www.ted.com/blog/transforming-transportation-elon-musk-at-ted2013/) | Separate requirements from habits and seek records that contradict the leading explanation | Which rules to challenge |
| [Question, delete, simplify, accelerate, automate](https://lexfridman.com/elon-musk-and-neuralink-team-transcript) | Examine whether work can be removed before speeding it up | Whether automation is worth funding |

ApplePark Lab designed the weekly focus, comparison rules and conditions for withholding a recommendation. See the [source notes](knowledge/sources.md). This independent project has no affiliation with Musk or his companies.

## When to use it

- **Hiring.** Separate time spent working from time spent waiting for approval.
- **Automation.** Identify what would actually break if a step disappeared.
- **Operational reviews.** Check whether faster processing in one team improved delivery to customers.

## A decision in practice

In the [fictional quote example](examples/quote.json), the team completed drafts on time. Standard quotes still waited for CEO approval. Policy allows the CEO to delegate standard pricing while retaining discount review.

![Both options project four quotes per week. Delegation requires ten minutes of CEO time versus forty for extra review.](docs/brief-en.png)

**Decision requested** — Authorize a one-week trial of department approval for standard quotes.

Both options could raise weekly deliveries from three to four at the same cost. Delegation requires 30 fewer minutes of CEO time. If additional CEO review could deliver five quotes within budget, it would win instead. Restore the previous policy on any unauthorized quote.

In the [following week](examples/quote-next.json), four quotes went out. The trial hit its target, but the queue grew and the business still needed five deliveries a week. Investigate the remaining queue and check actual customer wait times before claiming success.

## How the system works

![Codex frames the question, the local harness checks evidence and compares options, and a person decides. New evidence and trial results trigger separate reviews.](docs/system-en.png)

**Before a decision**, Codex develops explanations and alternatives from the records. The [harness](harness/engine.mjs) runs local procedures, rejects contradicted predictions and returns a question if it cannot proceed. Add new evidence and rerun.

**After a trial**, provide the results. The harness checks stop conditions and comparability, then reopens the diagnosis without assuming the previous cause still holds. It does not authorize operational changes, contact staff or schedule recurring jobs.

| Procedure | Question |
|---|---|
| [Decision framing](skills/frame/SKILL.md) | What outcome would make the proposed change worthwhile? |
| [Constraint analysis](skills/bottleneck/SKILL.md) | Would faster processing increase final deliveries? |
| [First principles](skills/first-principles/SKILL.md) | What must stay protected? |
| [Hypothesis testing](skills/challenge/SKILL.md) | Which observation would overturn the leading explanation? |
| [Option design](skills/algorithm/SKILL.md) | What can we remove before automating? |
| [Selection](skills/selection/SKILL.md) | Which feasible option delivers the most, and what would reverse the ranking? |
| [Decision rights](skills/time-allocation/SKILL.md) | Who has the authority to act? |
| [Review](skills/review/SKILL.md) | Did the outcome improve, and at what cost? |

[Decision flow](docs/loop-en.png) · [CLI and walkthrough](harness/README.md) · [Input fields in Japanese](references/input.md)

## Install and run

Use Git and Node.js 22 or later. No additional skills or npm packages are required. The structured demo runs without Codex.

```sh
git clone https://github.com/appleparklab/Elon-OS.git ~/.codex/skills/elon-os
cd ~/.codex/skills/elon-os
node harness/walkthrough.mjs
```

In a new Codex chat, ask in your preferred language.

```text
$elon-os Customers wait too long for quotes. What should I check before hiring?
Identify the one decision I need to make. Answer in English.
```

The procedure notes and CLI output are in Japanese. Codex can discuss qualitative questions. Automated ranking requires comparable counts over a linear workflow without dropouts. Do not rely on volume ranking when profit or service quality takes precedence. Verify the records, estimates and decision rights yourself.

The standalone CLI processes structured JSON locally without network calls. Codex data policies depend on your environment. Redact sensitive information and keep real records outside Git.
