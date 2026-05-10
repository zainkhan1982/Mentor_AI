# 🧠 MASTER PROMPT — AI Learning OS
### Ehaan's Final Year Project
### Stack: React + Tailwind + shadcn/ui + Node/Express + MongoDB

---

# ⚠️ HOW TO USE THIS DOCUMENT

This is NOT a single paste prompt. It is a **reference system**.

Every Copilot session follows this ritual:
1. Paste **[CONTEXT BLOCK]** — always, every session
2. Paste **[SESSION TASK]** — one task only, from the session list below
3. Paste your **current code** if modifying existing files

Never ask Copilot to build more than one feature per session.
Never skip pasting the context block.

---

---
# ═══════════════════════════════════════
# [CONTEXT BLOCK] — PASTE THIS EVERY SESSION
# ═══════════════════════════════════════
---

```
You are working on an AI-powered Learning OS — a unified study platform for university students.
It replaces Notion + Anki + ChatGPT + Quizlet in one app.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
TECH STACK
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Frontend:
- React 18
- React Router v6
- Tailwind CSS
- shadcn/ui (Radix UI primitives)
- Framer Motion (all animations)
- Zustand (global state)
- TipTap (notes editor)
- Recharts (dashboard charts)
- react-speech-recognition (Voice Recall)
- Axios (API calls)

Backend:
- Node.js + Express
- MongoDB + Mongoose
- JWT + bcrypt (auth)
- Zod (request validation)
- Multer (file uploads)
- pdf-parse (PDF text extraction)
- OpenRouter API (all AI features)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
DESIGN SYSTEM — NON-NEGOTIABLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Aesthetic: Linear.app — ultra clean, dark, minimal, premium.

Colors:
--bg-primary: #0A0A0A
--bg-surface: #111111
--bg-elevated: #1A1A1A
--border: #1F1F1F
--border-subtle: #161616
--accent: #5B6EF5
--accent-hover: #4B5EE5
--accent-cyan: #22D3EE
--text-primary: #F5F5F5
--text-secondary: #6B7280
--text-muted: #3F3F46
--success: #22C55E
--warning: #F59E0B
--danger: #EF4444

Typography:
- UI Font: 'Geist Sans' (import from Google Fonts or use DM Sans as fallback)
- Mono Font: 'JetBrains Mono' (code blocks only)
- Base size: 14px
- Line height: 1.5

Spacing: 4px base unit. Use multiples: 4, 8, 12, 16, 24, 32, 48, 64

Components:
- Card border-radius: 8px
- Button border-radius: 6px
- Input border-radius: 6px
- Cards: bg #111111, border 1px #1F1F1F
- Active nav item: 2px left border in #5B6EF5 + bg #1A1A1A
- Hover states: bg #161616
- Focus rings: 2px solid #5B6EF5 with 2px offset
- Shadows: 0 0 0 1px rgba(91,110,245,0.1), 0 4px 16px rgba(0,0,0,0.4)

Motion (Framer Motion):
- Page mount: { opacity: 0, y: 8 } → { opacity: 1, y: 0 }, duration 0.2s, ease "easeOut"
- Card hover: scale 1.005, duration 0.15s
- Sidebar expand/collapse: width animation, duration 0.2s
- Never use bounce or spring for UI elements — only for playful moments (flashcard flip)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FOLDER STRUCTURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
/client
  /src
    /components
      /ui          ← shadcn components
      /layout      ← Sidebar, Navbar, PageWrapper
      /dashboard
      /tutor
      /flashcards
      /quiz
      /voice-recall
      /workspace
      /knowledge-graph
      /auth
    /pages
      Dashboard.tsx
      Tutor.tsx
      Flashcards.tsx
      Quiz.tsx
      VoiceRecall.tsx
      Workspace.tsx
      KnowledgeGraph.tsx
      Login.tsx
      Signup.tsx
    /store         ← Zustand stores
    /hooks         ← custom hooks
    /lib
      axios.ts     ← configured axios instance
      utils.ts
    /types
      index.ts     ← all TypeScript interfaces

/server
  /routes
    auth.js
    tutor.js
    flashcards.js
    quiz.js
    notes.js
    voice-recall.js
    upload.js
  /models
    User.js
    Flashcard.js
    Deck.js
    Quiz.js
    Note.js
    VoiceSession.js
    StudySession.js
  /middleware
    auth.js        ← JWT verification
    validate.js    ← Zod validation
    rateLimit.js
  /services
    openrouter.js  ← all AI calls
    pdfParser.js
  server.js

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
NAVIGATION STRUCTURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Left sidebar (collapsible, icon-only when collapsed):

  [Logo + App Name]
  ─────────────────
  🏠  Dashboard        /
  🤖  AI Tutor         /tutor
  🎙️  Voice Recall     /voice-recall
  🃏  Flashcards       /flashcards
  📝  Quiz             /quiz
  🗺️  Knowledge Graph  /knowledge-graph
  📁  Workspace        /workspace
        ├── All Notes
        ├── Import
        ├── Recent
        └── Trash
  ─────────────────
  ⌨️  Nexus            (Command Palette — Cmd+K)
  ─────────────────
  ⚙️  Settings         /settings
  [User Avatar]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
MONGODB DATA MODELS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
User: { _id, name, email, passwordHash, subjects[], studyGoalMinutes, streak, createdAt }
Deck: { _id, userId, name, subject, cardCount, masteryAvg, createdAt }
Flashcard: { _id, deckId, userId, question, answer, difficulty, mastery(0-100), interval, repetitions, easeFactor, nextReview, lastReviewed }
Note: { _id, userId, title, content, subject, tags[], sourceType(manual/pdf/ai), createdAt, updatedAt, deleted }
Quiz: { _id, userId, subject, questions[], score, timeTaken, weakTopics[], completedAt }
VoiceSession: { _id, userId, noteId, questions[], responses[], avgScore, weakConcepts[], completedAt }
StudySession: { _id, userId, type(flashcard/quiz/voice/tutor), subject, durationMinutes, date }

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
OPENROUTER API
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Base URL: https://openrouter.ai/api/v1
Model: anthropic/claude-3.5-sonnet
API Key: process.env.OPENROUTER_API_KEY (server only, never client)
All AI calls go through /server/services/openrouter.js
Never call OpenRouter directly from the frontend.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CROSS-FEATURE DATA FLOW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
This is the core architecture. Every feature feeds every other:

Voice Recall session ends
  → AI extracts weak concepts
  → Dashboard weak topics updated
  → AI Tutor pre-loads with weak topic context
  → Tutor session can generate new flashcards
  → Flashcards feed next Voice Recall session

Quiz completed
  → Weak topics saved to user profile
  → Dashboard reflects updated mastery
  → "Study weak topics" button opens Tutor with context

Flashcard session ends
  → Mastery scores updated via SM-2 algorithm
  → Dashboard mastery chart updated
  → Knowledge Graph node colors update

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
NON-NEGOTIABLE CODE RULES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. TypeScript strict mode. No `any` types. Ever.
2. All components in separate files. Named exports only (except pages).
3. Every async function has try/catch with proper error handling.
4. Every data-fetching component has: loading skeleton, empty state, error state.
5. Empty states must be actionable — never just "No data."
6. No inline styles. Tailwind classes only.
7. All API request bodies validated with Zod on the server.
8. JWT token stored in httpOnly cookie — never localStorage.
9. All AI prompts live in /server/services/openrouter.js — not scattered in routes.
10. Mobile responsive. Test every component at 375px, 768px, 1280px.
```

---

---
# ═══════════════════════════════════════
# SESSION TASKS — USE ONE PER SESSION
# ═══════════════════════════════════════
---

## ── WEEK 1: FOUNDATION ──────────────────────────────

### SESSION 1 — Project Setup
```
Task: Initialize the full project structure.

1. Create React app with Vite + TypeScript
2. Install ALL dependencies:
   Frontend: react-router-dom, tailwindcss, @shadcn/ui, framer-motion, zustand,
             @tiptap/react, recharts, react-speech-recognition, axios,
             react-markdown, remark-gfm, lucide-react
   Backend: express, mongoose, bcryptjs, jsonwebtoken, zod, multer,
            pdf-parse, cors, dotenv, express-rate-limit

3. Set up Tailwind config with the exact CSS variables from the design system
4. Set up React Router v6 with all routes defined
5. Create the complete folder structure as specified
6. Create all TypeScript interfaces in /types/index.ts
7. Create the axios instance in /lib/axios.ts with JWT interceptor
8. Set up the Express server with all route files stubbed (empty handlers)
9. Create .env.example with all required variables

Do NOT build any UI yet. Foundation only.
```

---

### SESSION 2 — Auth (Backend)
```
Task: Build complete authentication backend.

Routes: POST /api/auth/register, POST /api/auth/login, POST /api/auth/logout, GET /api/auth/me

Requirements:
- Passwords hashed with bcrypt (12 rounds)
- JWT stored in httpOnly cookie (7 day expiry)
- Zod validation on all request bodies
- /api/auth/me returns user object without passwordHash
- Auth middleware that verifies JWT and attaches req.user
- Return format: { success: boolean, user?: object, message?: string }

User model fields: name, email, passwordHash, subjects(array), studyGoalMinutes(default 60),
                   streak(default 0), lastStudyDate, createdAt
```

---

### SESSION 3 — Auth (Frontend)
```
Task: Build Login and Signup pages + auth flow.

Pages: /login and /signup

Design requirements (Linear aesthetic):
- Centered card on dark background
- App logo + name at top
- Clean input fields with labels
- Primary button in accent color #5B6EF5
- "Already have an account?" link
- Error messages shown inline under fields
- Loading state on submit button

Auth store (Zustand):
- State: { user, isAuthenticated, isLoading }
- Actions: login(), logout(), checkAuth()
- checkAuth() called on app mount to restore session

Protected routes: redirect to /login if not authenticated
After login: redirect to /dashboard
```

---

### SESSION 4 — Sidebar + Layout
```
Task: Build the main app layout with left sidebar.

Components: AppLayout, Sidebar, SidebarItem

Sidebar behavior:
- Collapsible: icon-only (56px wide) ↔ full (240px wide)
- Toggle button at bottom of sidebar
- Collapse state persisted in localStorage
- Keyboard shortcut: [ key toggles collapse

Nav items (in order):
Dashboard /  |  AI Tutor /tutor  |  Voice Recall /voice-recall
Flashcards /flashcards  |  Quiz /quiz  |  Knowledge Graph /knowledge-graph
Workspace /workspace (expandable with sub-items)
─ separator ─
Nexus (shows ⌘K shortcut hint, opens command palette on click)
─ separator ─
Settings /settings  |  User avatar + name (bottom pinned)

Active state: 2px left border #5B6EF5 + bg #1A1A1A
Hover state: bg #161616
When collapsed: show only icons, tooltip on hover with page name
Framer Motion: smooth width animation on collapse/expand

PageWrapper component: adds page mount animation (y:8→0, opacity:0→1)
```

---

### SESSION 5 — Dashboard (Layout + Stats)
```
Task: Build the Dashboard page. This is the default landing page at /.

Layout: 3-column grid on desktop, stacked on mobile

Section 1 — Stats Row (4 cards across top):
- Study Streak: days + flame icon
- Quiz Accuracy: % (avg of all quiz scores)
- Cards Mastered: count of flashcards with mastery > 80
- Study Time: total minutes this week formatted as "Xh Ym"
- Animate count-up on mount using Framer Motion
- Fetch from GET /api/dashboard/stats

Section 2 — Mastery Progress Chart (Recharts):
- Line chart, last 7 days
- X axis: day labels. Y axis: 0-100%
- Accent color #5B6EF5 line, no gridlines, minimal axes
- Fetch from GET /api/dashboard/chart

Section 3 — Weak Topics:
- Auto-detected: quiz accuracy < 60% OR flashcard mastery < 40%
- Red-accented cards: topic name + metric shown
- "Start Session" button → opens /tutor with ?topic= param
- Fetch from GET /api/dashboard/weak-topics

Section 4 — Focus Topics:
- Active subjects with mastery progress bars
- Accent-filled bar, % label right-aligned

Section 5 — Recent Activity Feed:
- Last 10 study actions with icon, description, relative time
- Types: quiz_completed, flashcard_session, voice_recall, note_saved, tutor_chat

Section 6 — Quick Actions Row:
- "Ask AI Tutor" | "Study Flashcards" | "Take Quiz" | "Voice Recall"
- Large icon buttons with hover glow

All sections must have: loading skeleton, empty state with actionable CTA, error state.
```

---

### SESSION 6 — Dashboard (Backend)
```
Task: Build all dashboard API routes.

GET /api/dashboard/stats
- Returns: { streak, quizAccuracy, cardsMastered, studyTimeMinutes }
- streak: consecutive days with study sessions
- quizAccuracy: average score across all user's quizzes
- cardsMastered: flashcards where mastery >= 80
- studyTimeMinutes: sum of StudySession durations in last 7 days

GET /api/dashboard/chart
- Returns: [{ date: "Mon", mastery: 72 }, ...] for last 7 days
- mastery: average flashcard mastery score on that day

GET /api/dashboard/weak-topics
- Returns: [{ topic: string, type: "quiz"|"flashcard", score: number }]
- Quiz weak topics: subjects where avg score < 60%
- Flashcard weak topics: decks where avg mastery < 40%

GET /api/dashboard/activity
- Returns last 10 StudySession records for the user
- Populate with relevant details per type

All routes protected by auth middleware.
Seed realistic test data for the authenticated user if collections are empty.
```

---

### SESSION 7 — Nexus (Command Palette)
```
Task: Build the Nexus command palette. Triggered by Cmd+K or clicking Nexus in sidebar.

UI:
- Full screen overlay with dark backdrop (bg black/60 backdrop-blur)
- Centered modal, max-width 560px
- Search input at top with keyboard icon
- Results list below, grouped by category
- Keyboard navigation: arrow keys move selection, Enter executes, Esc closes

Command categories:
NAVIGATE: Go to Dashboard, Tutor, Flashcards, Quiz, Voice Recall, Workspace, Knowledge Graph
ACTIONS: New Note, New Deck, Start Quiz, Start Voice Recall session, Generate Flashcards
RECENT: Last 5 visited pages or actions

Behavior:
- Fuzzy search across all commands as user types
- Selected item highlighted with accent background
- Each command has: icon, label, category badge, keyboard shortcut if applicable
- Framer Motion: scale(0.96)→scale(1) + opacity on open

Global registration:
- useEffect on document.addEventListener('keydown') for Cmd+K
- Zustand store: { nexusOpen, openNexus, closeNexus }
```

---

## ── WEEK 2: VOICE RECALL + AI TUTOR ────────────────

### SESSION 8 — Voice Recall (Backend)
```
Task: Build Voice Recall backend.

POST /api/voice-recall/generate-questions
- Input: { noteId: string, count: number (default 5) }
- Fetches note content from DB
- OpenRouter prompt:
  "You are a study assistant. Generate {count} exam-style questions from these notes.
   Questions should test deep understanding, not surface recall.
   Return ONLY valid JSON array:
   [{ question: string, keyPoints: string[], difficulty: 'easy'|'medium'|'hard' }]"
- Returns question array

POST /api/voice-recall/evaluate
- Input: { question: string, correctKeyPoints: string[], spokenAnswer: string, confidence: number }
- OpenRouter prompt:
  "A student was asked: '{question}'
   Key points that should be in the answer: {keyPoints}
   The student answered (via voice): '{spokenAnswer}'
   Their confidence before answering: {confidence}/5

   Evaluate their answer and return ONLY valid JSON:
   {
     score: number (0-100),
     verdict: 'excellent'|'good'|'partial'|'incorrect',
     whatWasCorrect: string,
     whatWasMissed: string[],
     improvement: string,
     encouragement: string
   }
   Be specific in whatWasMissed. Example: 'Include how cache invalidation affects consistency'"
- Returns evaluation object

POST /api/voice-recall/save-session
- Input: { noteId, questions[], responses[], avgScore, weakConcepts[] }
- Saves VoiceSession to DB
- Updates StudySession record
- Extracts weakConcepts and merges into user's weak topics

GET /api/voice-recall/history
- Returns last 10 VoiceSession records for user
```

---

### SESSION 9 — Voice Recall (Frontend)
```
Task: Build the complete Voice Recall page at /voice-recall.

FLOW:
Step 1 — Setup Screen:
- "Select a note to study from" — searchable dropdown of user's notes
- OR "Enter a topic" — free text input
- "Number of questions" slider: 3, 5, 8, 10
- "Start Session" button

Step 2 — Session Screen:
- Progress bar: Question X of Y
- Question card (large, centered, dark surface)
- Below question: Confidence rating — "How confident are you?" 1-5 stars (user rates BEFORE answering)
- Mic button (large, prominent, glows #5B6EF5 when active)
- When mic active: animated sound wave visualization + live transcript shown below
- "Submit Answer" button appears after speech detected
- Use react-speech-recognition for Web Speech API

Step 3 — Feedback Card (after each answer):
- Score badge: 0-100 with color (red/yellow/green)
- Verdict label: Excellent / Good / Partial / Incorrect
- "What you got right" — green checkmark list
- "What was missed" — specific gaps with red X (e.g. "Include data redundancy concepts")
- "Improvement tip" — one sentence
- "Next Question" button

Step 4 — Session Complete Screen:
- Average score (large, animated count-up)
- Confidence vs Accuracy comparison chart (were they overconfident/underconfident?)
- Weak concepts list extracted by AI
- "Study weak concepts with AI Tutor" → /tutor?topics=...
- "Study these as Flashcards" → creates deck from weak concepts
- "Try Again" button

State management in Zustand voiceRecallStore.
```

---

### SESSION 10 — AI Tutor (Backend)
```
Task: Build AI Tutor backend with streaming and session memory.

POST /api/tutor/chat (streaming)
- Input: { messages: [{role, content}][], subject: string, context?: string }
- Builds system prompt dynamically:
  "You are an expert tutor specializing in {subject}.
   {context ? 'The student needs help with: ' + context : ''}
   Teaching style:
   - Explain concepts with clear examples and analogies
   - Break complex topics into digestible steps
   - Use markdown formatting (headers, bullets, code blocks)
   - After explaining, suggest 3 follow-up questions the student might have
   - Format follow-ups as: FOLLOW_UPS: [question1, question2, question3]
   Keep responses focused and structured. Never be condescending."
- Stream response using OpenRouter streaming: true
- Parse FOLLOW_UPS from response before sending to client
- Returns: Server-Sent Events stream

POST /api/tutor/save-flashcard
- Input: { question: string, answer: string, subject: string }
- Creates Flashcard in user's subject deck (creates deck if not exists)
- Returns created flashcard

GET /api/tutor/sessions
- Returns last 10 conversation session summaries
- (Sessions stored client-side in Zustand, summaries saved server-side)
```

---

### SESSION 11 — AI Tutor (Frontend)
```
Task: Build the AI Tutor page at /tutor.

LAYOUT:
- Left panel (280px): Subject selector + conversation history
- Main panel: Chat interface
- Right panel (240px, collapsible): Context panel

LEFT PANEL — Subject Selector:
- Subject chips: Mathematics, Physics, CS, Biology, History, Chemistry, Economics, Custom
- Selecting subject updates system prompt context
- "New Conversation" button
- List of past conversation stubs (title + date)

MAIN PANEL — Chat:
- Messages thread: user messages right-aligned, AI left-aligned
- User message: dark pill, accent text color
- AI message: surface card, full-width, markdown rendered
  - Use react-markdown + remark-gfm for rendering
  - Code blocks: dark bg, JetBrains Mono, copy button
  - Math: render with KaTeX if detected
- Typing indicator: 3 animated dots while streaming
- Streaming: words appear progressively as SSE arrives
- Below each AI message: action row:
  📋 Copy  |  🃏 Save as Flashcard  |  📝 Add to Notes
- Follow-up suggestions: 3 clickable question chips below each response
  (parsed from FOLLOW_UPS in response)
- Input: fixed at bottom, multiline textarea, send on Enter (Shift+Enter = newline)
- If opened with ?topic= param, pre-fill context and send initial message automatically

RIGHT PANEL — Context:
- Shows current subject
- "Weak topics being studied" if opened from dashboard
- Quick stats: messages in session, flashcards saved

State: conversationStore in Zustand — stores full messages array
      (entire array sent to backend each message for session memory)
```

---

## ── WEEK 3: FLASHCARDS + QUIZ + DATA FLOW ──────────

### SESSION 12 — Flashcard SM-2 Algorithm (Backend)
```
Task: Build flashcard backend with SM-2 spaced repetition.

Implement SM-2 algorithm in /server/services/sm2.js:
- Input: { easeFactor, interval, repetitions, grade (0-5) }
- grade mapping: 'missed'→1, 'almost'→3, 'got_it'→5
- If grade < 3: repetitions=0, interval=1
- If grade >= 3:
  - repetitions === 0: interval = 1
  - repetitions === 1: interval = 6
  - repetitions > 1: interval = Math.round(interval * easeFactor)
  - easeFactor = max(1.3, easeFactor + 0.1 - (5-grade)*(0.08 + (5-grade)*0.02))
  - repetitions++
- nextReview = today + interval days
- Returns updated { interval, repetitions, easeFactor, nextReview }

Routes:
GET /api/flashcards/decks — user's decks with stats
POST /api/flashcards/decks — create new deck { name, subject }
GET /api/flashcards/decks/:deckId — deck + all cards
GET /api/flashcards/due — cards due for review today (nextReview <= now)
POST /api/flashcards/review — submit review { cardId, grade }
  → runs SM-2, updates card, returns updated card
POST /api/flashcards/generate — AI generate from text
  Input: { text: string, subject: string, deckId?: string }
  OpenRouter prompt: generate 8-12 flashcards, return JSON array
POST /api/flashcards/generate-from-weak — generate from weak concepts array
DELETE /api/flashcards/decks/:deckId
```

---

### SESSION 13 — Flashcard (Frontend)
```
Task: Build Flashcards page at /flashcards.

VIEW 1 — Deck Library:
- Grid of deck cards: name, subject, card count, avg mastery progress bar
- "Cards due today" badge on decks with pending reviews
- "New Deck" button + "Generate from Notes" button
- Click deck → enters Study Mode

VIEW 2 — Study Mode:
- Session header: deck name + progress bar (X/Y cards)
- Central flashcard — large, dark surface card (400px × 280px)
- Front: Question text, topic tag, difficulty badge
- Back: Answer text + "Key concepts" bullet list
- 3D flip animation on click or Space key:
  CSS transform: rotateY(180deg), duration 0.5s
  Use Framer Motion with custom variants
- After flip shows answer + 3 response buttons:
  ✓ Got it (green)  |  ~ Almost (yellow)  |  ✗ Missed (red)
  These call POST /api/flashcards/review
- Keyboard: Space=flip, 1=missed, 2=almost, 3=got_it
- Session complete screen:
  - Accuracy %, time taken, cards reviewed
  - Mastery change visualization (was X% → now Y%)
  - Cards to review again (missed ones)

VIEW 3 — Generate Modal:
- Textarea: paste notes
- OR dropdown: select from saved notes
- AI generates cards → preview → confirm → adds to deck

Zustand flashcardStore: currentDeck, sessionCards, sessionResults
```

---

### SESSION 14 — Quiz Engine (Backend)
```
Task: Build Quiz backend.

POST /api/quiz/generate
- Input: { subject: string, topic?: string, count: 5|10|20, difficulty: 'easy'|'medium'|'hard' }
- OpenRouter prompt:
  "Generate {count} multiple choice questions about {subject} {topic ? 'specifically about ' + topic : ''}.
   Difficulty: {difficulty}.
   Requirements:
   - Each question tests conceptual understanding, not just recall
   - Wrong options should be plausible, not obviously wrong
   - Explanations should teach, not just confirm the answer
   Return ONLY valid JSON array:
   [{
     question: string,
     options: [string, string, string, string],
     correctIndex: number (0-3),
     explanation: string,
     concept: string (the specific concept this tests)
   }]"
- Handle JSON parse failure: retry once with stricter prompt
- Cache generated quizzes per subject/difficulty (avoid regenerating same quiz)

POST /api/quiz/submit
- Input: { questions[], answers: number[], timeTaken: number }
- Calculates score, identifies wrong answers
- Extracts weak topics from incorrect questions' concept field
- Saves Quiz record to DB
- Updates StudySession
- Returns: { score, correctCount, weakTopics[], questionResults[] }

GET /api/quiz/history — past 10 quizzes
GET /api/quiz/stats — accuracy by subject
```

---

### SESSION 15 — Quiz (Frontend)
```
Task: Build Quiz page at /quiz.

VIEW 1 — Setup Screen:
- Subject selector (same chips as tutor)
- Topic input (optional, more specific)
- Question count: 5 / 10 / 20 toggle
- Difficulty: Easy / Medium / Hard toggle
- "Generate Quiz" button — shows loading state with progressive text:
  "Analyzing subject... Crafting questions... Almost ready..."

VIEW 2 — Quiz Screen:
- Top bar: Question X/Y dots indicator + timer (countdown, turns red at <10s)
- Question card: large, readable
- 4 option cards — hover: border turns accent color
- On selection: 
  - Correct: green background + checkmark
  - Wrong: red background + X, correct one turns green
  - No submit button — instant feedback
  - Explanation slides down below options
- "Next" button appears after answer selected
- Keyboard: 1/2/3/4 to select option, Enter for next

VIEW 3 — Results Screen:
- Score percentage — large, animated count-up
- Grade badge: A/B/C/D/F with color
- Time taken
- Question-by-question breakdown (expandable)
- Weak Topics section:
  - Topics where you got questions wrong
  - Each has: topic name, # questions missed, "Study with AI" button
  - "Study with AI" → /tutor?topic=...&context=quiz_weakness
- "Retake Quiz" | "New Quiz" buttons

Zustand quizStore: currentQuiz, answers, results
```

---

### SESSION 16 — PDF Import + Workspace
```
Task: Build PDF import pipeline and Notes Workspace.

PDF IMPORT BACKEND:
POST /api/upload/pdf (Multer middleware)
- Accepts PDF file (max 10MB)
- Extract text with pdf-parse
- Send to OpenRouter:
  "Extract and structure the content from these lecture notes.
   Return JSON: {
     title: string,
     summary: string,
     sections: [{ heading: string, content: string }],
     keyTerms: [{ term: string, definition: string }],
     suggestedSubject: string
   }"
- Save as Note in DB with sourceType: 'pdf'
- Returns note object

WORKSPACE FRONTEND (/workspace):
Left sidebar (240px):
- Search notes input
- Filter by subject chips
- Note list: title + date + subject tag
- "New Note" button
- "Import PDF" button (triggers file upload)
- Trash section (deleted notes)

Main editor area:
- TipTap editor with toolbar:
  H1, H2, H3, Bold, Italic, Bullet List, Numbered List, 
  Code Block, Blockquote, Divider
- Auto-save every 30s — shows "Saved ✓" / "Saving..." in header
- Note title editable inline at top

Right AI panel (collapsible, 280px):
- "Summarize" → bullet summary appears in panel
- "Generate Quiz" → creates quiz and links to /quiz
- "Create Flashcards" → generates deck from note
- "Translate" → language selector + translated note in panel
Each tool shows result inline in panel, not a new page.
Panel actions call their respective backend routes.

Zustand workspaceStore: notes, activeNote, editorContent
```

---

## ── WEEK 4: KNOWLEDGE GRAPH + POLISH ───────────────

### SESSION 17 — Knowledge Graph
```
Task: Build Knowledge Graph at /knowledge-graph.

CONCEPT:
Visual network where every topic/concept the user has studied is a node.
Nodes connect when concepts are related.
Node color = mastery level (red < 40%, yellow 40-70%, green > 70%).

BACKEND:
GET /api/knowledge-graph
- Aggregates all studied topics from: Quiz records, VoiceSession weak concepts, Flashcard decks, Note subjects
- OpenRouter prompt to generate edges:
  "Given these studied topics: {topics}
   Return a JSON graph showing conceptual relationships:
   { nodes: [{id, label, subject, mastery}], edges: [{source, target, relationship}] }
   Only connect topics that have genuine conceptual overlap."
- Returns { nodes, edges }

FRONTEND:
- Use D3.js force-directed graph
- Nodes: circles, size = study frequency, color = mastery
- Edges: subtle lines with relationship label on hover
- Click node: side panel opens with:
  - Topic name + mastery %
  - Related concepts (connected nodes)
  - "Study this" → opens Tutor with topic context
  - "Take Quiz" → opens Quiz setup with topic pre-filled
  - Recent activity on this topic
- Zoom + pan with mouse
- Legend: Red = needs work, Yellow = learning, Green = mastered
- Filter: show/hide by subject
```

---

### SESSION 18 — Polish Pass 1 (Loading + Empty States)
```
Task: Audit and fix every loading and empty state in the app.

For EVERY page and major component, ensure:

LOADING STATES:
- Use Tailwind animate-pulse skeleton loaders (not spinners)
- Skeleton must match the shape of actual content
- Dashboard stats: 4 grey rectangle skeletons
- Note list: 5 skeleton rows with title + date shape
- Chat: skeleton messages alternating left/right
- Flashcard: skeleton card shape

EMPTY STATES (must be actionable, never just text):
- Dashboard (new user): "Welcome! Start by importing your notes or taking a quiz"
                         + two CTA buttons
- Flashcards (no decks): "No decks yet. Generate flashcards from your notes in 10 seconds"
                          + "Generate Now" button
- Quiz history (none): "You haven't taken any quizzes yet" + "Take your first quiz"
- Workspace (no notes): "Drop a PDF here or start a new note"
                         + drag-and-drop zone visible
- Knowledge Graph (no data): Placeholder graph with blurred nodes
                              "Study more to unlock your knowledge graph"

ERROR STATES:
- All API errors show a toast notification (top-right, 4s duration)
- Toast colors: red for errors, green for success, yellow for warnings
- Network error: "Connection lost. Retrying..." with retry button
- AI error: "AI temporarily unavailable. Please try again." with retry
```

---

### SESSION 19 — Polish Pass 2 (Animations + Micro-interactions)
```
Task: Add premium micro-interactions throughout the app.

SPECIFIC ANIMATIONS TO ADD:

1. Sidebar:
   - Active item: accent border slides in from left (x: -8 → 0)
   - Hover: bg fades in, duration 0.1s
   - Collapse/expand: smooth width + text fade

2. Dashboard:
   - Stats cards: staggered mount (0.05s delay between each)
   - Count-up: numbers animate from 0 to final value on mount
   - Progress bars: fill animation on mount, duration 0.6s

3. Flashcard flip:
   - True 3D: CSS perspective(1000px) + rotateY
   - Front exits: rotateY(90deg) opacity fade
   - Back enters: rotateY(-90deg) → 0
   - Duration: 0.4s

4. Voice Recall mic button:
   - Idle: static glow ring
   - Active: pulsing ring animation (scale 1→1.3, opacity 1→0, repeat)
   - Correct answer: green flash + checkmark pop-in
   - Wrong answer: red shake (x: -4, 4, -4, 0)

5. Quiz:
   - Correct option: green background sweep left→right
   - Wrong option: red flash + slight shake
   - Score reveal: number counts up + trophy icon drops in

6. Nexus (Command Palette):
   - Open: backdrop fade + modal scale(0.97)→(1)
   - Close: reverse
   - Selected item: accent bg slides in

7. Page transitions:
   - All pages: opacity 0→1 + y 8→0, duration 0.2s
   - Route change: previous page fades out simultaneously
```

---

### SESSION 20 — Final Integration + Bug Fixes
```
Task: Wire up all cross-feature data flow and fix integration bugs.

CRITICAL INTEGRATIONS TO VERIFY:

1. Dashboard weak topics → AI Tutor:
   - Dashboard "Start Session" button passes topic via URL param
   - Tutor reads ?topic= and ?context= on mount
   - Sends initial message automatically: "Let's work on [topic]. What specifically are you struggling with?"

2. Voice Recall → Dashboard:
   - After session save, POST /api/voice-recall/save-session
   - Dashboard weak topics must reflect new weak concepts immediately
   - Invalidate dashboard cache after session

3. Quiz results → Weak topics:
   - After quiz submit, weak topics from results must appear on dashboard
   - "Study weak topics" button on results page routes to tutor correctly

4. Flashcard mastery → Knowledge Graph:
   - Node colors in knowledge graph must reflect current flashcard mastery
   - Graph data endpoint must query latest mastery scores

5. PDF import → Flashcard generation:
   - After PDF import creates note, show option: "Generate Flashcards from this note?"
   - Clicking yes routes to /flashcards with noteId param
   - Flashcard generation modal auto-opens with note content loaded

6. Auth edge cases:
   - Token expiry: auto-logout + redirect to login
   - Protected routes: redirect preserves intended destination
   - Refresh on any page: session restored correctly

Run through the full user journey:
New user → Signup → Dashboard (empty state) → Import PDF → 
Generate Flashcards → Study → Take Quiz → Voice Recall → 
View Knowledge Graph → Ask AI Tutor about weak topics
```

---

---
# ═══════════════════════════════════════
# QUICK REFERENCE — COPY-PASTE SNIPPETS
# ═══════════════════════════════════════
---

## When fixing a bug:
```
[Paste CONTEXT BLOCK]

I have a bug. Here is the exact error:
[paste error message]

Here is the file causing the issue:
[paste file contents]

Fix ONLY this bug. Do not refactor or change anything else.
```

## When improving UI:
```
[Paste CONTEXT BLOCK]

The [component name] doesn't look right. Specifically:
- [exact problem 1]
- [exact problem 2]

Here is the current component code:
[paste code]

Fix only the visual issues listed. Keep all logic unchanged.
```

## When adding a small feature:
```
[Paste CONTEXT BLOCK]

Already built: [list what exists]

Add this specific feature to [page/component]:
[describe feature precisely]

Here is the current code for this component:
[paste code]
```

## End of session checklist (ask Copilot this):
```
List every file you created or modified in this session,
with a one-line description of what changed in each.
```
