AI Headshot Studio — Turn your selfies into LinkedIn-ready headshots using the Gemini API.

## Getting Started

1) Install dependencies

```powershell
npm install
```

2) Add your Gemini API key

Copy `.env.local.example` to `.env.local` and set:

```ini
GEMINI_API_KEY=your_api_key_here
```

3) Run the dev server

```powershell
npm run dev
```

Open http://localhost:3000 to use the app.

## Features
- `/` — Landing page with hero and before/after preview
- `/upload` — Upload a selfie and choose a style
- `/result` — View and download the generated headshot
- `/api/generate` — Server route that calls the Gemini API

Notes:
- Uses `@google/genai` to call the Gemini 2.5 Flash Image Preview model.
- shadcn/ui for UI components and Tailwind CSS for layout.
- All generated images include a SynthID watermark per Google policy.
