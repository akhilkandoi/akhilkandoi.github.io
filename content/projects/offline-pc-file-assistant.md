---
title: "Offline PC file assistant"
tech: ["Python", "Ollama", "ChromaDB", "SQLite", "FastAPI", "Docker"]
result: "Hit@1 rose from 36% to 48% and recall@10 from 86% to 100% on 25 labeled queries."
github: "https://github.com/akhilkandoi/local-pc-agent"
---

#### Background

Finding a file is hard when you remember what it is about but not its name.

#### Solution

An offline agent that searches 3,100+ files by name, content or topic, using a local 4B model on a 6 GB GPU. Nothing goes to the cloud.

#### Build notes

- Fuses vector, keyword, filename and file-summary retrieval with reciprocal rank fusion.
- Resumable indexing re-embeds only changed text.
- On a 75-question eval: 96% correct tool choice, 100% accuracy on “not found” queries, 11.5 s average reply.
- Read-only SQL, an allowlisted no-network Docker shell and scrypt login with lockout.
