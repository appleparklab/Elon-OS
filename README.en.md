# Elon OS

[ApplePark Lab](https://github.com/appleparklab) · [日本語](README.md) · English · [MIT](LICENSE)

**What needs your decision this week, and what can your team handle?**

Elon OS is a Codex skill for leaders weighing a new hire, automation or a change in approval authority. It traces where work stalls, compares options and identifies **one decision that needs your sign-off**.

If the team already has authority, it names the owner and the limits. If the records leave room for competing explanations, it asks one question that could change the decision.

<picture>
  <source media="(max-width: 680px)" srcset="docs/system-en-mobile.png">
  <img src="docs/system-en.png" alt="Set the goal, locate the delay, compare options and check authority. Decide, delegate or ask for evidence. Reassess after the trial.">
</picture>

[Install for Codex](#install) · [Eight procedures](#steps) · [Sources](#principles) · [CLI walkthrough](harness/README.md)

## Before hiring, find out where customers are waiting

When quotes go out late, compare the time spent drafting them with the time finished quotes spend awaiting approval. A backlog of drafts makes a case for hiring. A pile of completed quotes in the CEO’s inbox points to a different question. Which quotes actually require the CEO’s approval?

The same test applies to automation and executive time. **Would the proposed change shorten the customer’s wait?** Look for the records that would change the answer.

<picture>
  <source media="(max-width: 680px)" srcset="docs/decisions-en-mobile.png">
  <img src="docs/decisions-en.png" alt="Five decisions and their key checks: hiring and downstream capacity, automation and necessary controls, delegation and authority, executive time and impact, and trial outcomes and quality.">
</picture>

<details>
<summary>Walk through the bundled quote approval example</summary>

In the [fictional operating records](examples/quote.json), drafts are ready on time. Even standard quotes wait for the CEO. Two ways to shorten that wait are compared with the current process.

| Option | Projected quotes sent per week | Extra CEO time |
| --- | ---: | ---: |
| Keep the current process | 3 | 0 min |
| Let the department head approve standard prices | 4 | 10 min |
| Add CEO review time | 4 | 40 min |

**The CEO decides whether to try department approval for standard prices for one week.** Discounts still need CEO review. Restore the old process if anyone sends an unauthorized quote.

Both changes have the same cost and projected volume. Delegating saves 30 minutes of CEO time. If extra CEO review could deliver five quotes within budget, it would win under the volume-first rule.

[The following week](examples/quote-next.json), four quotes went out. That met the trial target, but the business needed five. Look at the remaining queue and measure actual customer wait times before claiming the problem is solved.

</details>

<a id="steps"></a>
## Eight steps behind the decision

Codex reads the question and proposes explanations and options. For workflows with comparable counts, the [local engine](harness/engine.mjs) checks the evidence and authority, compares proposals with the current process, and stops at the first missing fact.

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

**People authorize trials.** Elon OS does not approve changes or contact staff. Supply the results to check stop conditions and side effects. If the periods are comparable, the engine looks for the current constraint without carrying over the previous explanation.

[Decision flow](docs/loop-en.png) · [CLI and walkthrough](harness/README.md) · [Input fields in Japanese](references/input.md)

<a id="principles"></a>
## Why Elon OS?

Would spending time here change the outcome for the whole business? The question draws on [Elon Musk’s account of how he allocates his time](https://www.dwarkesh.com/p/elon-musk). The skill translates that idea and other public remarks into checks a team can run against its own records.

| Publicly described principle | Application | Decision it informs |
|---|---|---|
| [Focus on the limiting factor](https://www.dwarkesh.com/p/elon-musk) | Check where work accumulates and whether downstream teams have capacity | Where to invest time |
| [First principles and negative feedback](https://www.ted.com/blog/transforming-transportation-elon-musk-at-ted2013/) | Separate requirements from habits and seek records that contradict the leading explanation | Which rules to challenge |
| [Question, delete, simplify, accelerate, automate](https://lexfridman.com/elon-musk-and-neuralink-team-transcript) | Examine whether work can be removed before speeding it up | Whether automation is worth funding |

ApplePark Lab designed the weekly focus, comparison rules and conditions for withholding a recommendation. See the [source notes](knowledge/sources.md). This independent project has no affiliation with Musk or his companies.

<a id="install"></a>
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
