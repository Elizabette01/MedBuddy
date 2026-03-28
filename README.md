# MedBuddy – Voice-First Medication Adherence Coach

This project implements a hackathon-ready, voice-first medication adherence coach using:
- **OpenClaw** (agent runtime, WhatsApp integration)
- **ElevenLabs** (TTS/STT)
- **FLock.io** (LLM, OpenAI-compatible)
- **Anyway** (micro-task billing)
- **OpenMail** (email summaries)
- **Lovable** (clinician dashboard)

## Quick Start

### 1. Python Environment (for OpenClaw agent)
```sh
python -m venv .venv
# On Windows:
.venv\Scripts\activate
pip install elevenlabs openai requests
```

### 2. Node.js Environment (for dashboard, skill test)
```sh
npm init -y
npm install elevenlabs openai node-fetch
```

### 3. OpenClaw Setup
- Install OpenClaw CLI (see https://docs.openclaw.ai)
- Create `.openclaw/skills/medreminder/index.js` (already present)
- Register the skill in OpenClaw UI

### 4. Test the Skill
```sh
node test.js
```

### 5. Lovable Dashboard
- Use Lovable.dev to generate the dashboard UI and place it in `lovable-dashboard/`.

## Environment Variables
Set the following in your shell or `.env`:
- `OPENCLAW_HOME=.openclaw`
- `OPENAI_API_KEY` (or `FLOCK_API_KEY`)
- `ELEVENLABS_API_KEY`
- `OPENMAIL_API_KEY`
- `ANYWAY_API_KEY`

## References
See `prompt.md` for the full step-by-step guide and code explanations.
