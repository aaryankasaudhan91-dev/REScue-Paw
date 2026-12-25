<p align="center">
  <img src=".github/repo-card.png" alt="REScue Paw: Report a hurt street animal. AI estimates the injury by photo." width="100%" />
</p>

# REScue Paw

A web app for reporting injured street animals. You take a photo, and Gemini identifies the animal and estimates how serious the injury is.

## Features

- Report an injured animal with a photo, location and notes
- AI estimate of the species, severity and visible injuries
- First-aid chat assistant for while you wait for help
- Suggestions for nearby vets and NGOs
- Case board for responders, and a status page for each report

AI results are estimates and don't replace a vet.

## Built with

React, TypeScript, Vite and the Gemini API.

## Run it locally

You need Node.js and a Gemini API key.

```bash
git clone https://github.com/aaryankasaudhan91-dev/REScue-Paw.git
cd REScue-Paw
npm install
```

Create `.env.local` containing `GEMINI_API_KEY=your_key`, then run:

```bash
npm run dev
```
