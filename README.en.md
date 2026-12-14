# Elon OS

ApplePark Lab · [日本語](README.md) · [MIT](LICENSE)

Which problem needs a leader’s attention this week? Elon OS uses ideas from [public interviews and writing](knowledge/sources.md) to test a bottleneck hypothesis, compare interventions and check the outcome next week. Independent project, unaffiliated with Elon Musk or his companies.

## Try the local harness

Use Git and Node.js 22 or newer. No npm installation or API key is needed.

~~~sh
git clone https://github.com/appleparklab/Elon-OS.git ~/.codex/skills/elon-os
cd ~/.codex/skills/elon-os
node --test
node harness/run.mjs decide examples/missing.json
node harness/run.mjs decide examples/setup.json
node harness/run.mjs review examples/setup.json examples/next.json
~~~

In a new Codex session, invoke `$elon-os` with your goal and observations. The skill and CLI output are in Japanese. Codex interprets the evidence. The CLI checks structured JSON for a linear workflow with consistent units and no dropouts. It cannot authenticate the evidence or establish causality.

The fictional example starts with eight contracts and four activations. The first run requests evidence. The second tests a one-week change to onboarding. Activations reach six, but the queue also grows from four to six, so the next review reopens the diagnosis.

Keep real records outside Git. Optional `--save` writes plaintext under `private/history` relative to your working directory. Only this repository’s own private directory is ignored by its Git rules.
