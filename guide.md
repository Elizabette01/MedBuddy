# MedBuddy – Manual Steps Guide

This guide lists the steps you need to perform manually to complete the MedBuddy setup, based on the hackathon instructions.

---

## 1. Lovable Dashboard
- Go to https://lovable.dev
- Use the prompt:
  > Create a simple dashboard that shows a list of patients, each with: name, today’s medication times, adherence % for the last 7 days, and a button to email today’s summary to the clinician.
- Download the generated zip.
- Extract its contents into the `lovable-dashboard/` folder in this repo.
- Run:
  ```sh
  cd lovable-dashboard
  npm install
  npm run dev
  ```
- (Optional) Deploy the dashboard to GitHub Pages, Vercel, or another static host.

---

## 2. OpenClaw Agent
- Install OpenClaw CLI:
  - On Windows PowerShell:
    ```powershell
    iwr https://get.openclaw.ai/install.ps1 -useb | iex
    ```
- Register the skill:
  - Open the OpenClaw Web UI (http://127.0.0.1:59062)
  - Go to **Skills → Load from folder**
  - Select `.openclaw/skills/medreminder`
  - Enable the skill for your WhatsApp channel
- Connect WhatsApp:
  - In the OpenClaw UI, choose WhatsApp and follow the pairing steps

---

## 3. Environment Variables
- Copy `.env.example` to `.env` and fill in your real API keys:
  - `OPENCLAW_HOME=.openclaw`
  - `OPENAI_API_KEY` or `FLOCK_API_KEY`
  - `ELEVENLABS_API_KEY`
  - `OPENMAIL_API_KEY`
  - `ANYWAY_API_KEY`

---

## 4. Start Everything
- Start OpenClaw:
  ```sh
  openclaw start
  ```
- (Optional) Run the test script:
  ```sh
  node test.js
  ```
- Check OpenClaw logs and the Anyway trace for results.

---

## 5. Email Summaries
- To enable daily summary emails, ensure your OpenMail API key is set and the skill or a scheduled job calls the email endpoint as shown in `prompt.md` step 8.

---

## 6. (Optional) Data Persistence
- For hackathon demo, the skill uses in-memory storage. For real use, persist patient data to a file or database (e.g., SQLite).

---

## References
- See `prompt.md` for full step-by-step details and code explanations.
