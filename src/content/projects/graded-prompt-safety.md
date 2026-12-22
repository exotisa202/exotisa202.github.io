---
title: Graded Prompt-Safety Classifiers
description: LoRA-tuned 14B–32B language models and ensembles for classifying Bangla and code-mixed prompts across safety levels.
importance: 2
category: research
related_publications:
  - disa2026promptsafety
---

Ongoing NLP safety research targeting graded classification of Bangla and code-mixed inputs for BLP 2027 and LangCode 2027.

- **Status:** Active research (Nov 2026 – Present)
- **Technologies:** Python, LoRA, Gemma, Qwen, Model Ensembles
- **Results:** 0.809 development score (Bangla 4-level classifier); ranked 2nd (96.14) on the LangCode development leaderboard

Combines LoRA-tuned 14B–32B models, source-aware training, teacher-guided learning, and a six-model ensemble for Bangla prompt safety. For unsafe code-mixed coding prompts, a Gemma–Qwen ensemble with 2,048-token context and ASCII decoding achieved 96.14 on the LangCode development leaderboard.

[Publication record](/publications/disa2026promptsafety/)
