# AI QA Copilot 🤖

> **Requirement-to-Test Automation Assistant powered by OpenAI**

AI QA Copilot is a practical, production-style application designed to help QA engineers, SDETs, and Product Managers transform vague software requirements and user stories into structured, test-ready QA artifacts.

By leveraging OpenAI, it bridges the gap between requirements and automation, reducing ambiguity, improving test coverage, and accelerating the creation of test cases and Cypress automation skeletons.

---

## 🚀 Features

- **Automated QA Analysis**: Submit a feature title and requirement, and let AI generate a comprehensive suite of QA artifacts.
- **Ambiguity Detection**: Automatically flags vague requirements and generates targeted clarification questions.
- **BDD Acceptance Criteria**: Generates structured `Given-When-Then` scenarios covering happy paths and edge cases.
- **Detailed Test Cases**: Produces risk-prioritized test cases spanning Functional, Negative, Boundary, API, UI, and Security aspects.
- **Risk Assessment**: Highlights High, Medium, and Low risk areas associated with the requirement.
- **Cypress Test Skeleton**: Generates a starting point for Cypress automation using `describe/it` blocks and `data-testid` selectors.
- **API Checklists & Test Data**: Suggests relevant API tests and data payloads.
- **Change Impact Analysis (Compare Mode)**: Compare an old and new requirement to identify impacted test cases, acceptance criteria, and regression risks.
- **Export Options**: Download the full analysis report as JSON or Markdown, or copy specific sections to clipboard.
- **History Tracking**: Automatically saves previous analyses to local storage for quick access.

## 🎯 Scope of the Project

**What it IS:**
AI QA Copilot is a **Requirement-to-Artifact Generator**. The scope of this tool is strictly to accelerate the planning, documentation, and scaffolding phases of the Quality Assurance lifecycle. If a Product Manager hands a QA Engineer a vague 3-sentence user story, this application instantly transforms it into structured Acceptance Criteria, Risk Matrices, API checkpoints, and Automation stubs.

**What it is NOT:**
It is **not a test executor**. The tool does not automatically run tests against a live website, nor does it hook into your actual project’s codebase to find hidden DOM elements. It generates the *skeleton* code and the *planning documents* that an SDET (Software Development Engineer in Test) will take, finalize, and run.

---

## 🏗 Architecture & How it Works (Under the Hood)

The project leverages a modern **React (Frontend)** + **Node.js (Backend)** + **OpenAI API** stack. 

Here is the exact flow of data when you click the "Generate Full Analysis" button:

### 1. The Input (Frontend)
- **Framework:** React 18 + Vite (Custom CSS Design System)
- The user supplies a barebones feature title, a raw text requirement, and optionally selects a Domain (e.g., Healthcare, E-Commerce) and Tech Stack. The React frontend bundles this into a JSON payload and sends it to the Express backend.

### 2. The Orchestration & Prompting (Backend)
- **Framework:** Node.js + Express
- The backend doesn't just pass text blindly to OpenAI. It passes it through highly tuned **Prompt Builders** located in `src/prompts/`. 
- It forces the AI into the persona of a *Senior QA Architect* using system prompts.
- It injects strict JSON schemas that the AI must abide by (e.g., an array of `test_cases` requiring `id`, `title`, and `priority`). 
- It sets a very low temperature (`0.2`) on the model, effectively telling the AI to stop being "creative/hallucinatory" and instead be highly deterministic and analytical. 

### 3. LLM Processing (OpenAI SDK)
- Using its vast knowledge base of software patterns, OpenAI infers the missing edge cases in the user's text. (For instance, if the requirement is for a "Shopping Cart," the AI knows to check for "Out of Stock" race conditions even if the user didn't explicitly mention it).

### 4. The Response Parser (Backend)
- AI models are notorious for sporadically adding conversational text like *"Here is your JSON:* \`\`\`json { ... } \`\`\`* "*. To protect the app from crashing, the backend uses a custom utility (`jsonParser.js`) that robustly extracts just the JSON from markdown fences using Regex and brace fallback scanning strategies.

### 5. The Render (Frontend)
- The resulting pure JSON is sent back to the React app. The React app then parses this JSON tree into the interactive **Output Tabs**: 
  - **Gherkin Blocks** are mapped into Acceptance Criteria cards.
  - **Risk Items** are flagged with internal CSS tokens (Red/Yellow/Green).
  - **Cypress Code** is rendered inside a pre-formatted syntax block for easy copying. 
- It automatically saves the complete analysis into `localStorage` so the user never loses their generated data if they close the browser.

---

## 📂 Project Structure

```text
c:\Users\mvsar\Projects\AIQACopilotwithOpenAI\
├── client/                     # React Frontend Application
│   ├── src/
│   │   ├── components/         # React UI Components
│   │   │   ├── panels/         # Individual Output Tabs (Clarification, TestCases, Cypress, etc.)
│   │   │   └── ExportPanel.jsx # Handles downloading JSON/MD files
│   │   ├── services/
│   │   │   └── api.js          # Handles fetching endpoints from the Express backend
│   │   ├── styles/
│   │   │   ├── global.css      # Core CSS Design System (variables, glassmorphism)
│   │   ├── utils/
│   │   │   ├── sampleRequirements.js # Built-in demo stories (Banking, Healthcare, etc.)
│   │   │   └── exportHelpers.js      # Client-side Markdown rendering and Blob downloads
│   │   ├── App.jsx             # Main Application Routing and State
│   │   └── main.jsx            # React Entry Point
│   ├── index.html              # HTML Shell
│   └── vite.config.js          # Vite configuration (Proxies /api to 3001)
│
├── server/                     # Node.js + Express Backend Services
│   ├── src/
│   │   ├── controllers/
│   │   │   └── copilot.controller.js # Maps logic between Routes and Services
│   │   ├── prompts/
│   │   │   ├── promptBuilders.js   # Generates strict JSON templates for AI context mapping
│   │   │   └── systemPrompts.js    # Defines the SDET / AI Architect Agent Persona
│   │   ├── routes/
│   │   │   └── copilot.routes.js   # POST endpoints for AI analysis logic
│   │   ├── services/
│   │   │   ├── copilot.service.js  # Orchestrates AI calls per each prompt builder
│   │   │   └── openai.service.js   # Interacts directly with OpenAI Python/JS SDK
│   │   ├── utils/
│   │   │   ├── jsonParser.js       # Core security fallback: Strips hallucinated markdown/text from JSON wrappers
│   │   │   ├── errorMiddleware.js  # Global exception handling
│   │   │   └── validators.js       # Validates the request schemas
│   │   ├── app.js              # Express App setup (CORS, Rate Limiting)
│   │   └── server.js           # Server listen bindings
│   ├── .env.example            # Template for defining your OPENAI_API_KEY
│   └── package.json
│
└── README.md                   # Project Documentation
```

---

## 🛠 Tech Stack

- **Frontend**: React, Vite, CSS
- **Backend**: Node.js, Express, `openai`, `express-rate-limit`, `cors`
- **AI**: OpenAI API
- **Testing**: Designed to output Cypress & Gherkin standard formats.

---

## ⚙️ Setup & Installation

### Prerequisites
- Node.js (v18+ recommended)
- An OpenAI API Key

### 1. Clone the repository
\`\`\`bash
git clone <your-repo-url>
cd AIQACopilotwithOpenAI
\`\`\`

### 2. Setup the Backend (Server)
\`\`\`bash
cd server
npm install

# Setup Environment Variables
cp .env.example .env
\`\`\`
Edit `server/.env` and add your `OPENAI_API_KEY`.

### 3. Setup the Frontend (Client)
\`\`\`bash
cd ../client
npm install
\`\`\`

---

## 🏃‍♂️ Running the Application

You need to run both the server and the client simultaneously.

**Terminal 1 (Backend):**
\`\`\`bash
cd server
npm run dev
\`\`\`
*Server runs on http://localhost:3001*

**Terminal 2 (Frontend):**
\`\`\`bash
cd client
npm run dev
\`\`\`
*Client runs on http://localhost:5173* (Vite proxies `/api` to the backend).

---

## 📸 Screenshots & Usage

### 1. Analyze a Requirement
1. Go to the **Analyze** tab.
2. Select a demo requirement from the dropdown or paste your own.
3. Click "Generate Full Analysis".
4. Review the generated tabs for Summary, Clarification, Test Cases, Cypress, etc.

### 2. Compare Requirements
1. Switch to the **Compare** tab.
2. Paste the original requirement and the updated version.
3. Click "Analyse Impact" to see affected areas, impacted test cases, and regression risks.

### 3. Export
- Use the **Copy** buttons on individual panels to copy specific artifacts (like Gherkin criteria or Cypress code).
- Use the **Export JSON / Markdown** buttons at the top of the Analyze results to download the complete report.

---

## 🌍 How to Use AI QA Copilot for Your Own Projects

While this repository is a standalone tool, its primary purpose is to accelerate QA and Development workflows in **any other software project**. Here is a step-by-step guide on how to integrate AI QA Copilot into your daily software development lifecycle:

### Step 1: Shift-Left Requirement Analysis
Before a Jira ticket or user story is approved for development, paste it into the **AI QA Copilot**. 
- Look at the **Clarification Questions** and **Ambiguities** generated.
- Bring these points back to your Product Manager or Business Analyst. *Do not start coding until the ambiguities are resolved.*

### Step 2: Establish Acceptance Criteria
- Use the generated **Acceptance Criteria (Gherkin format)** as the literal Definition of Done (DoD) for the ticket.
- Paste the `Given-When-Then` blocks directly into the Jira ticket or GitHub Issue so developers know exactly what must pass.

### Step 3: Scaffold Test Automation
- Once the requirement is clear, navigate to the **🤖 Cypress** tab on the results screen.
- Click the **"📋 Copy Code"** button (or export the full JSON and extract the `cypress_skeleton` key).
- In your IDE, create a new file like `login.cy.js` inside your target project's `/cypress/e2e/` folder and paste the copied code.
- Notice the `TODO` comments left by the AI. You must manually replace the mocked `[data-testid]` values with the actual selectors implemented by your developers.
- Use the suggested **Test Data** JSON blocks to create robust Cypress `cy.fixture()` files.

### Step 4: Execute API & Exploratory Checks
- Share the **API Test Checklist** with backend developers or use it to scaffold Postman/RestAssured tests.
- Use the **Risk Summary** to guide manual exploratory testing. For example, if the AI flags "Race condition risk" as a High Risk, ensure you manually throttle network speeds when testing that feature.

### Step 5: Handle Changing Requirements
- If the Product Manager unexpectedly changes the ticket mid-Sprint, paste the *old* requirement and the *new* requirement into the **Compare** tab.
- Review the **Change Impact Analysis** to instantly see which test cases need to be rewritten and what new regression risks have been introduced.

---

## ⚖️ How AI QA Copilot Differs from ChatGPT & GitHub Copilot

If you already use ChatGPT or GitHub Copilot, you might wonder why a dedicated tool is necessary. Here is why AI QA Copilot is fundamentally different:

**Vs. Standard ChatGPT (Web Interface)**
- **Strict Enforcement of Standards:** If you paste a requirement into ChatGPT, you get a conversational wall of text that varies wildly in format. AI QA Copilot uses hidden, deeply engineered system prompts to force the model into a deterministic JSON schema. This means you get a consistent, predictable, tabular output (BDD Gherkin, Prioritized Test Cases, Risk Matrices) every single time, ready to be immediately exported or copied into a Jira ticket without manual re-formatting.
- **Workflow-Specific Features:** AI QA Copilot specifically separates concerns. For instance, the "Compare Mode" acts as a standalone Change Impact Analyzer for shifting requirements—something that is difficult to consistently prompt in a standard chat interface.

**Vs. GitHub Copilot (IDE Integration)**
- **Phase Targeting:** GitHub Copilot sits in your IDE and excels at *code completion* once you actually start typing `cy.get(...)`. It does **not** help you figure out *what* to test during the Sprint Planning phase.
- **Strategic vs. Tactical:** AI QA Copilot operates at the *Strategic* and *Planning* level. It parses business requirements into a test strategy and risk analysis *before* a single line of code is written by the developers. GitHub Copilot operates at the *Tactical* level, helping you write the actual code logic faster once the strategy is decided.

---

## 💡 Why this matters for Modern QA

Modern QA is shifting from manual test writing to AI-assisted test engineering. This tool demonstrates:
- **Speed**: Automates the boilerplate of test design.
- **Consistency**: Enforces standard formats (Gherkin, structured test cases).
- **Shift-Left Quality**: Identifies ambiguities *before* development begins.
- **Coverage**: Reduces the chance of missing edge cases and negative scenarios by leveraging AI's extensive contextual knowledge.

---

## 🔮 Future Enhancements (Ideas)

- **Jira Integration**: Push generated test cases directly to Jira/Zephyr.
- **GitHub Integration**: Create PRs with the generated Cypress skeleton.
- **Vector Database (RAG)**: Feed the AI existing project documentation or previous test cases for better context.
- **Custom Prompts**: Allow users to edit the system prompts directly from the UI.

---
*Developed as a portfolio project showcasing AI-driven QA automation.*
