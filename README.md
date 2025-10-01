# Cloudflare AI Resume Reviewer

This project is an AI-powered application deployed on Cloudflare that helps users improve their resumes.

## Features
- **LLM:** Llama 2 via Workers AI (`@cf/meta/llama-2-7b-chat-fp16`)
- **Workflow / coordination:** Worker API routes requests to a Durable Object
- **User input:** Resume text submitted through a Pages React frontend
- **Memory / state:** Durable Object stores past resume versions and feedback
- **Input Validation:** Client-side and AI-powered validation for quality feedback

## Architecture
Frontend (Pages React app) → Worker API (`/api/review`) → Durable Object (resume history) → Workers AI (Llama 2)

## Setup Instructions

### Prerequisites
- Node.js (v18 or later)
- Cloudflare account with Workers AI enabled

### Cloudflare Authentication

1. **Sign in to Cloudflare:**
   ```bash
   npx wrangler login
   ```
   This will open your browser to authenticate with Cloudflare.

2. **Enable Workers AI:**
   - Go to [Cloudflare Dashboard](https://dash.cloudflare.com/)
   - Navigate to **Workers & Pages** → **AI**
   - Enable Workers AI for your account
   - Note: Workers AI may have usage limits and costs

3. **Verify Authentication:**
   ```bash
   npx wrangler whoami
   ```
   You should see your account information and permissions including `ai (write)`.

### Installation

1. **Install dependencies:**
   ```bash
   # Install wrangler locally
   npm install wrangler

   # Install frontend dependencies
   cd frontend
   npm install
   ```

2. **Configure Cloudflare:**
   - The AI binding is already configured in `wrangler.toml`
   - No additional configuration needed if you're authenticated

### Running Locally

1. **Start the Worker:**
   ```bash
   npx wrangler dev
   ```

2. **Start the Frontend (in a separate terminal):**
   ```bash
   cd frontend
   npm run dev
   ```

3. **Access the application:**
   - Frontend: http://localhost:5173
   - Worker API: http://localhost:8787

### Deployment

1. **Deploy the Worker:**
   ```bash
   npx wrangler deploy
   ```

2. **Deploy the Frontend:**
   ```bash
   cd frontend
   npm run build
   # Upload the dist/ folder to Cloudflare Pages
   ```

## Project Structure
- `workers/api.js` - Main worker entry point
- `workers/session.js` - Durable Object for session management
- `frontend/` - React application
- `wrangler.toml` - Cloudflare Worker configuration