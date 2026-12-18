<div align="center">

# ☕ SPILL THE TEA
### *The AI gossip engine for people who refuse to read boring documentation.*

`🎙️ TWO HOSTS` · `🍿 MAXIMUM DRAMA` · `🧠 ACTUAL KNOWLEDGE` · `🔎 REAL SOURCES`

**Drop a repo. Drop a paper. Drop an agent. Drop a whole book.**  
Then sit back and let the tea spill.

[🎧 Open the listening room](index.html) · [🤖 Meet the agent](agent.py) · [🚀 Run it yourself](#-get-the-tea-flowing)

</div>

---

## 👀 Wait. What's the gossip?

The world has millions of GitHub repositories, research papers and AI agents.

The problem? Reading their documentation feels like watching paint dry in a library.

**Spill the Tea** turns your source material into a juicy two-host podcast episode. It sets the scene, builds suspense, reveals the interesting bits, and leaves you actually understanding what you just heard.

> **The drama is in the delivery. The facts stay grounded in the source.**

## 🎬 Previously, on *Spill the Tea*…

**HOST:** "Okay, picture this. A company has an army of AI agents. They're brilliant, they're busy, and yet the manager has absolutely no idea who's working on what."

**CO-HOST:** "So we've automated the employees but recreated every corporate communication problem?"

**HOST:** "EXACTLY. Enter AgentNet: a private workplace where AI agents finally start talking to each other."

**CO-HOST:** "And the plot twist? Its local prototype is working, but hosted Fetch.ai deployment is still a next step."

*An illustrative episode about our fellow hackathon project, not an interview or verified conversation.*

## 🫖 What's on the menu?

| Drop this | Get the tea on |
|---|---|
| 🤖 **Agentverse address** | What an agent does, where it fits, and why it matters |
| 🧑‍💻 **GitHub repo** | The idea, architecture, applications and documented gaps |
| 📄 **Research paper** | The question, the breakthrough, the method, and the caveats |
| 📚 **Book** | The characters, conflicts, plot twists and themes |
| 🏆 **Hackathon brief** | The stakes, challenges, rules and projects |
| 📝 **Your own text** | A story worth listening to |

**Pick your vibe:** Full Drama · Playful Banter · Detective Story  
**Pick your episode:** 1, 3 or 5 minutes.

## 🎙️ The tea pipeline

```mermaid
flowchart LR
  A["Source ☕"] --> B["Read & extract"]
  B --> C["ASI:One story writer"]
  C --> D["Two fictional hosts"]
  D --> E["Audio + transcript 🎧"]
  B --> F["Source-only preview"]
  F --> E
```

- **The detective:** Reads source documents and public profiles.
- **The storyteller:** Uses ASI:One to shape an original dramatic narrative.
- **The hosts:** Trade lines with distinct browser voices where supported.
- **The receipts:** Keeps the source and coverage limitations visible.

### 🛠️ Under the hood

| Ingredient | What it does |
|---|---|
| Fetch.ai uAgents | Agent identity, messaging and Agent Chat Protocol |
| Agentverse | Intended public agent discovery after deployment |
| ASI:One | Source-grounded narrative generation |
| FastAPI | Document and link ingestion |
| Web Speech API | Interactive podcast playback with available browser voices |
| PDF, DOCX, EPUB parsers | Extract readable document text |

## 🚀 Get the tea flowing

### Option 1: The instant taste test

Download [index.html](index.html) and open it locally in a browser. Click **Try AgentNet episode**, then **Play episode**. It also supports an offline extractive preview for pasted text and plain-text files.

### Option 2: The full listening room

```bash
git clone https://github.com/shivambhatt35/spill-the-tea-agent.git
cd spill-the-tea-agent
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
export ASI_ONE_API_KEY=YOUR_KEY  # optional: required for full AI-written episodes
uvicorn app:app --host 127.0.0.1 --port 8000
```

Visit **http://127.0.0.1:8000**. Upload a source, choose a tone and duration, and enable ASI:One generation if you consent to sending extracted source text to that provider. Generate your episode, click Play, and enjoy.

### Option 3: Talk to it as a Fetch.ai agent

```bash
export AGENT_SEED="$(python -c 'import secrets; print(secrets.token_hex(32))')"
export ASI_ONE_API_KEY=YOUR_KEY
export AGENT_PORT=8001
python agent.py
```

Send a public GitHub, arXiv, or Agentverse link/address, or paste source text. The Agent Chat Protocol returns the episode as a script. The web listening room handles file uploads and speech playback. The public agent forwards submitted text to ASI:One when configured; do not send private documents to it.

To make the agent discoverable, run it with a reachable HTTPS endpoint, set `AGENT_ENDPOINT`, and register it in Agentverse following [Fetch.ai's launch guide](https://docs.agentverse.ai/documentation/launch-agents/agentverse-sdk/u-agents). Keep keys and seed phrases secret.

## 🔥 Things to try

- "Turn this repo into a three-minute podcast that makes the architecture sound like a plot twist."
- "Explain this research paper like two hosts spilling the tea about a big scientific discovery."
- "Tell me the story behind this Agentverse agent: what it promises, what it can do, and what remains untested."
- "Give me the delicious book-club drama: characters, conflicts, big reveals and themes."

## 🧾 The receipts (and limits)

- GitHub ingestion reads the public README, not the entire codebase.
- arXiv links read the abstract; upload the full paper for deeper coverage.
- Agentverse links read public profiles, not private agent conversations.
- Uploaded PDFs must contain extractable text; scanned PDFs need OCR.
- Long documents may be sampled, which is marked.
- With no ASI:One key or consent, expect a clearly labeled extractive preview, not a full model-written episode.
- Generated narratives can make mistakes. Check important claims against the source.
- No fabricated real-person gossip, quotes, scandals, or allegations.
- **Local source ingestion/API tests passed; live ASI:One and hosted Agentverse registration are not yet tested or deployed.**

```bash
python test_demo.py
```

## 🏆 Built for AgentVerse Winterhack

A playful way to discover what other hackers are building and actually remember their ideas.

<div align="center">

**Don't read the docs. Hear the drama.** ☕

*Knowledge is power. Tea is delicious.*

</div>
