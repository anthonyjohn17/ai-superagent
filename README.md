# AI Superagent

# Building an Advanced Web App with Generative AI Integration Tutorial

A **Next.js** web application that demonstrates **Amazon Bedrock**–powered generative AI in three interaction modes: direct foundation-model chat (“God mode”), **knowledge-base** Q&A with document upload and ingestion, and a **Bedrock Agent** with streaming responses, optional trace visibility, and supporting AWS Lambda action groups (including web discovery via Python).

Maintained as a portfolio project by **[John Anthony](https://github.com/anthonyjohn17)**.

---

## Highlights

- **Three chat modes** — Switch between general FM chat, RAG over an uploaded corpus, and a configured Bedrock Agent (with agent trace stream when enabled).
- **Streaming UX** — Chunked responses over **Socket.io** from a small Node relay that bridges Bedrock Agent runtime streaming to the browser.
- **AWS integration** — **API Gateway + Lambda** (`lambda-repo/bedrock_api`) for Claude streaming, knowledge-base retrieve-and-generate, and ingestion job polling; additional Lambdas for agent action groups (e.g. web discovery, preprocessing).
- **S3 multipart uploads** — Large file handling for training/knowledge-base workflows (`app/chat/multipartupload.js`, `server_actions/s3_multipart_upload.js`).
- **Redux** — Centralized UI state for chat streams, training status, sessions, and agent traces.

---

## Repository layout

| Path | Purpose |
|------|---------|
| `app/` | Next.js App Router UI; main experience at **`/chat`** |
| `app/chat/` | Chat UI, training window, ingestion orchestration, Prism-backed formatting |
| `server_actions/` | Server Actions (e.g. authenticated `fetch` to your Bedrock API) |
| `redux/` | Redux store and feature slice for chat and training state |
| `websocket_server/` | Express + Socket.io server; proxies streams to clients, calls Bedrock Agent runtime |
| `lambda-repo/` | Lambda function code: Node Bedrock API handler, Python action groups |

---

## Tech stack

- **Frontend:** Next.js 14, React 18, Ant Design, Redux Toolkit, Font Awesome, Prism.js  
- **Realtime:** Socket.io (client + server)  
- **Cloud (intended):** AWS Bedrock & Bedrock Agents, S3, API Gateway, Lambda (Node & Python), IAM (see `lambda-repo/iam-json-permissions.txt` as a reference)

---

## Prerequisites

- Node.js 18+ and npm  
- AWS account and Bedrock access where required (models, KB, agent, API keys)  
- Python 3.x if you deploy or extend the Python Lambdas  

---

## Local development

### 1. Install dependencies

```bash
npm install
```

### 2. Environment variables

Create a `.env.local` in the project root (or copy from `.env.example`):

```bash
XAPIKEYBEDROCKAPI=your-api-gateway-key
NEXT_PUBLIC_BEDROCK_API_URL=https://your-api-gateway-url/default/bedrock_api
NEXT_PUBLIC_WEBSOCKET_URL=http://localhost:5000
```

For the websocket relay, copy `websocket_server/.env.example` to `websocket_server/.env`:

```bash
PORT=5000
BEDROCK_API_URL=https://your-api-gateway-url/default/bedrock_api
XAPIKEYBEDROCKAPI=your-api-gateway-key
```

### 3. Configure AWS resources

- **`app/gpt_models.js`** — Set `knowledgeBaseId`, `dataSourceId`, `agentId`, `agentAliasId`, S3 bucket/folder, and region values to match your AWS resources.

### 4. Run the Next.js app

```bash
npm run dev
```

Open [http://localhost:3000/chat](http://localhost:3000/chat) for the chat experience.

### 5. Run the Socket.io server (for streaming)

Install dependencies at the **repository root** (`npm install`), then start the relay from `websocket_server/`:

```bash
cd websocket_server
node websocket.js
```

Ensure the URL in the client matches this server’s host and port.

---

## Production build

```bash
npm run build
npm start
```

---

## Learning note

An earlier version of this project followed a public tutorial on integrating generative AI with a web app (“Building an Advanced Web App with Generative AI Integration”). This repository is maintained independently as a **portfolio codebase**; implementation details and AWS wiring reflect ongoing work by the maintainer.

Tutorial reference (optional context): [YouTube — full walk-through](https://youtu.be/RLQ0Snl9X1M)

---

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md). This is primarily a **personal portfolio** repository; suggestions and forks are welcome on a best-effort basis.

---

## Security

If you discover a security issue, please see [SECURITY.md](./SECURITY.md).

---

## License

This project is licensed under the MIT License — see [LICENSE](./LICENSE).

---

## Author

**[John Anthony](https://github.com/anthonyjohn17)**
