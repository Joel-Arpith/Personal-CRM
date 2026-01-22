# Personal CRM

A private, self-hosted Personal Relationship Management (CRM) system built with **n8n**, **Docker**, **PostgreSQL**, and **Ollama**.

This project allows you to manage your contacts and relationships with the power of local AI and automation, keeping your data completely private.

## Tech Stack

- **n8n**: Workflow automation tool (The "Brain" of the CRM).
- **PostgreSQL**: Robust relational database for storing contact data.
- **Docker**: Containerization for easy deployment.
- **Ollama**: Local LLM runner for AI features (e.g., summarizing notes, drafting emails) without sending data to the cloud.
- **Frontend**: Custom React UI (located in `frontend/`) - *Work in Progress*

## Project Structure

```
personal-crm/
├── docker-compose.yml   # Defines n8n and Postgres services
├── workflows/           # Exported n8n workflow JSON files
├── frontend/            # React Web UI
├── .gitignore           # Git ignore rules
└── README.md            # You are here
```

## Prerequisites

- **Docker** & **Docker Compose** installed.
- **Ollama** installed locally (running on host).
- **Node.js** (for running the frontend locally).

## Setup & Running

1.  **Start the Backend (n8n & DB)**:
    ```bash
    docker-compose up -d
    ```
    - n8n will be available at [http://localhost:5678](http://localhost:5678).
    - Postgres runs on port `5432`.

2.  **Configure n8n**:
    - Open n8n in your browser.
    - Set up your admin account.
    - **Import Workflows**: Go to the `workflows/` directory in this repo and import the JSON files into n8n to restore your logic.

3.  **Start the Frontend**:
    ```bash
    cd frontend
    npm install
    npm run dev
    ```
    - The UI will be available at [http://localhost:5173](http://localhost:5173).

## Architecture

- **n8n** communicates with **PostgreSQL** to read/write contact data.
- **n8n** makes HTTP requests to **Ollama** (host.docker.internal:11434) for AI tasks.
- **Frontend** talks to **n8n** via Webhooks to trigger actions and fetch data.

## Documentation

- **Workflows**: See `workflows/README.md` for details on how to manage and version control your n8n workflows.
