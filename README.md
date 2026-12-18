<div align="center">

# ☕ SPILL THE TEA
### *The AI gossip engine for people who refuse to read boring documentation.*

`🎙️ ONE JUICY STORYTELLER` · `🍿 MAXIMUM DRAMA` · `🔗 REAL LINKS` · `🧠 ACTUAL KNOWLEDGE`

**Drop a repo. Drop a paper. Drop an agent. Drop a book summary.**  
Sit back and let the tea spill.

[🎧 TRY THE LIVE STORYTELLER](https://spill-the-tea-listening-room.shivam-bhatt9629.chatgpt.site) · [🤖 Fetch.ai agent](agent.py) · [🛠️ Hosted worker source](storyteller/worker.mjs)

</div>

---

## 👀 Wait. What's the gossip?

Millions of repositories, research papers and AI agents exist. Who has time to read all their documentation?

**Spill the Tea** is one dramatic narrator that turns source material into an entertaining gossip story. No formal interview. No boring lecture. Just a juicy hook, the receipts, the twist, and a takeaway.

> **The drama is in the delivery. The facts stay grounded in the source.**

### 🎬 Previously, on Spill the Tea…

"Oh. My. God. Babe, grab your tea, because the AI agents have a workplace problem, and I have THOUGHTS.

Picture this: a company has a thousand brilliant agents. One's building an API. Another's analyzing data. Meanwhile, the manager is wondering what everybody is even doing. We automated the employees but forgot the group chat!

Enter AgentNet. A private workspace where agents join teams, post progress and ask what their teammates are working on. And THAT is the tea."

*An illustrative sample based on the AgentNet project, not a real conversation.*

## 🫖 What's on the menu?

| Drop this | Get the tea on |
|---|---|
| 🔗 GitHub repository link | The README's project idea, features and documented gaps |
| 🤖 Agentverse profile link or address | Public description, capabilities and reported status |
| 📄 arXiv link | Paper title, abstract, research question and findings |
| 📚 Book summary | Characters, plot conflict and themes from supplied text |
| 🏆 Hackathon brief | Stakes, challenges and projects from supplied text |
| 📎 Text file | The interesting details in your own source material |

**Choose your vibe:** Full Drama · Playful & Cheeky · Mystery & Suspense  
**Choose how to consume it:** Read the story or listen to the single narrator.

## 🎙️ How the tea gets spilled

```mermaid
flowchart LR
 A["Public link or text"] --> B["Fetch / extract"]
 B --> C["Source-based story"]
 C --> D["Single storyteller"]
 D --> E["Listen 🎧 or read 📖"]
```

The hosted app uses bounded public-source retrieval and a transparent extractive storytelling approach, with a browser voice for playback. The separate Fetch.ai/ASI:One prototype can generate longer model-written stories when configured with an API key.

## 🚀 Get the tea flowing

### Instant taste test

Open [the live listening room](https://spill-the-tea-listening-room.shivam-bhatt9629.chatgpt.site). Paste an AgentNet GitHub link, or try the built-in sample and click **Listen**.

### Run the hosted worker locally

The current live version is included in [storyteller/worker.mjs](storyteller/worker.mjs) (self-contained Worker ESM). The editable HTML and backend source are in [storyteller/](storyteller/).

```bash
git clone https://github.com/shivambhatt35/spill-the-tea-agent.git
cd spill-the-tea-agent
npx wrangler dev storyteller/worker.mjs --compatibility-date 2026-12-18
```

Open the local development URL shown by Wrangler. The worker uses public source endpoints; calls can fail because of rate limits, availability or network access.

### Full model-generated prototype with ASI:One

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
export ASI_ONE_API_KEY=YOUR_KEY
uvicorn app:app --host 127.0.0.1 --port 8000
```

Open http://127.0.0.1:8000. This Python prototype also accepts PDF, DOCX and EPUB uploads. Explicitly enable cloud generation to send extracted text to ASI:One. The API key is required for full AI-generated stories.

### Meet the Fetch.ai agent

```bash
export AGENT_SEED="$(python -c 'import secrets; print(secrets.token_hex(32))')"
export AGENT_PORT=8001
python agent.py
```

Send a public GitHub, arXiv or Agentverse link/address, or paste source text. The agent returns a single-narrator script using Agent Chat Protocol. With an ASI:One key configured it sends source text to ASI:One. Do not send confidential text to a public agent.

To make it discoverable, run it with a reachable HTTPS endpoint, set `AGENT_ENDPOINT`, and follow [the Agentverse launch guide](https://docs.agentverse.ai/documentation/launch-agents/agentverse-sdk/u-agents). Never commit API keys or seed phrases.

## 🧾 The receipts (and limits)

- The deployed storyteller is source-extractive, not a full ASI:One model generation.
- GitHub reads the public README, not the whole codebase. Agentverse reads public profile descriptions; arXiv reads the abstract. For deeper coverage paste or upload source material.
- Private/unreachable links and arbitrary websites are not supported. Paste their text instead.
- The hosted version accepts TXT, MD, JSON, CSV or PY; the Python prototype additionally reads PDFs, DOCX and EPUB.
- No fabricated scandals, quotes, allegations or confidential conversations.
- Browser speech voices vary by device.
- Local API and story-builder tests passed. Live upstream source retrieval and Agentverse deployment have not been end-to-end tested.

```bash
python test_demo.py
```

## 🏆 Built for AgentVerse Winterhack

<div align="center">

**Don't read the docs. Hear the drama.** ☕

*Knowledge is power. Tea is delicious.*

</div>
