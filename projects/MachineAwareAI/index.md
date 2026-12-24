---
title: "MachineAware AI"
description: "Context-Aware Industrial Assistant for Smart Machinery"
---

# MachineAware AI

## Context-Aware Industrial Assistant for Smart Machinery

MachineAware AI is a local research prototype of a troubleshooting assistant for machine operators. It combines the technical manual with the **current machine state** and **past incidents**.

![Python](https://img.shields.io/badge/Python-3776AB) ![RAG](https://img.shields.io/badge/RAG-4F46E5) ![FAISS](https://img.shields.io/badge/FAISS-0467DF) ![Sentence Transformers](https://img.shields.io/badge/Sentence_Transformers-F3BF3A) ![Ollama](https://img.shields.io/badge/Ollama-111111) ![Qwen2.5 1.5B](https://img.shields.io/badge/Qwen2.5_1.5B-6C63FF) ![Streamlit](https://img.shields.io/badge/Streamlit-FF4B4B) ![SQLite](https://img.shields.io/badge/SQLite-003B57)

![MachineAware AI conversational interface](assistant-conversation.png){: .cover}

---

## The Problem

A documentation-only assistant can explain what a manual says, but it does not know what is happening on the machine at that moment. An operator also looks at active alarms, sensor states and previous incidents.

> Does combining technical documentation with current machine context and historical incidents improve the grounding and usefulness of industrial troubleshooting assistance compared with documentation-only RAG?

---

## What I Built

I built one assistant with two modes, so that both can answer the same question with different evidence:

- **Manual RAG** uses the question and the retrieved manual sections.
- **Context-Aware RAG** also uses the current machine state and similar past incidents.

![Manual RAG versus Context-Aware RAG evidence paths](manual-vs-context-aware.svg)

To avoid confidential data, I created a fictional machining and inspection cell called **MA-200**. It has a technical manual, 13 machine states, 30 past incidents and 24 evaluation scenarios.

---

## How It Works

`Question → Embedding → FAISS retrieval → Evidence → Qwen through Ollama → Answer`

Both modes share the same manual search and language model. The Context-Aware mode adds two sources before the answer is generated:

1. **Current machine state:** alarms, sensors, network, drive, axis, job and safety conditions.
2. **Similar incidents:** a few past cases, ranked by alarm, machine state, symptoms, meaning and validation.

![MachineAware AI system architecture](machineaware-architecture.svg)

The operator can open the evidence behind each answer.

![Context-aware evidence view](context-aware-evidence.png)

### Learning from Operators

Operators can mark an answer as useful or not useful. A solved case enters the incident history only after a person confirms the root cause, the action and the outcome. The language model itself is not retrained.

![Human feedback to validated case memory](feedback-memory.svg)

---

## Results

I tested both modes on the same 24 synthetic scenarios, which gave 48 answers per run. I ran the test twice: once with the first version, and again after improving the answer structure and safeguards.

| Metric | Manual RAG, first run | Context-Aware, first run | Manual RAG, second run | Context-Aware, second run |
| --- | ---: | ---: | ---: | ---: |
| Diagnostic score | 0.542 | 0.667 | 0.521 | 0.667 |
| Next-action score | 0.396 | 0.625 | 0.375 | 0.667 |
| Invented facts | 4/24 | 0/24 | 3/24 | 0/24 |
| Mean response time | 46.7 s | 73.9 s | 46.4 s | 64.4 s |

The machine context helped most when several signals were involved. It also made answers slower and sometimes too confident: in the second run I confirmed 4 overconfident answers out of 24.

![Manual RAG versus Context-Aware RAG](mode-comparison.png)

*The same question answered by both modes.*

---

## What I Learned

- Machine context makes answers more specific than the manual alone.
- A similar past incident is a clue. The current machine state has to come first when the two disagree.
- An assistant for operators should be judged on response time, uncertainty and safety as well as on correct answers.

---

## Limits and Next Steps

The prototype only gives advice. It is not connected to a PLC or a real machine, and a person has to verify every answer. The data is synthetic and the test set is small.

The next steps would be real technical manuals, read-only PLC or OPC-UA data, better uncertainty estimates, and validation in a real industrial environment.

---

## Project Details

**Author:** Mehrab Fajar  
**GitHub Repository:** [MachineAware AI](https://github.com/mehrabfajar/MachineAware-AI)
