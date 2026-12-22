---
title: Augmenting Transformer Architecture with External Knowledge (KEAR)
description: Integrates ConceptNet, Wiktionary, and training-set knowledge into ELECTRA-base (110M), lifting CommonsenseQA accuracy from 75.0% to 79.19% without adding parameters.
img: /assets/img/publication_preview/kear-commonsense.png
img_alt: KEAR external-attention pipeline and CommonsenseQA accuracy results (75.0% to 79.19%)
github: exotisa202/kear-commonsense-reasoning
importance: 3
category: research
related_publications:
  - disa2024commonsense
---

BUET CSE undergraduate research investigating **Knowledgeable External Attention for Commonsense Reasoning (KEAR)** coupled with an **ELECTRA-base (110M)** discriminator — authored by Zarin Tasnim, Kowsar Mahmud Pappu, Afroza Parvin Disa, and Muhammad Masroor Ali.

- **Affiliation:** Department of Computer Science & Engineering, BUET
- **Backbone:** ELECTRA-base (110M parameters, Replaced Token Detection discriminator)
- **External Knowledge:** ConceptNet 5.5 triples, Wiktionary definitions, and CommonsenseQA training Q&A pairs
- **Training:** AdamW optimizer, batch size ≤ 48, 10 epochs on a single GPU
- **Result:** **79.19%** CommonsenseQA dev accuracy (up from **75.0%** baseline, **+4.19 pp**)

### Method Overview

Instead of modifying transformer internals or increasing parameter count, retrieved knowledge tokens ($K$) are concatenated directly with the tokenized question and five answer choices ($X$) to form $H_0 = [X ; K]$. Scaled dot-product attention then reasons jointly over both the question context and external world knowledge, allowing knowledge sources to be updated independently of model weights.

1. **ConceptNet 5.5:** Extracts English concept pairs, filters purposeful relation types using confidence weights, and retrieves top-weighted subject–relation–object triples linking question and choice concepts.
2. **Wiktionary:** Supplies concise lexical definitions for key concepts appearing in the question and options.
3. **Training Data:** Retrieves related CommonsenseQA training questions and answers as analogous context.

### Retrieved Knowledge Examples

| Question | Selected Answer | ConceptNet KG | Wiktionary | Training Example |
| :--- | :--- | :--- | :--- | :--- |
| *What has a surface with many sides?* | **Tetrahedron** | `surface AtLocation {Tetrahedron}` | *Tetrahedron:* Object with four sides/faces | *What has 4 equal smooth surfaces?* → Tetrahedron |
| *What does a dog like?* | **Bone** | `dog Desires {Bone}` | *Bone:* A rigid organ, constitutes skeletons | *What do dogs like to eat?* → Bone |

### CommonsenseQA Dev Set Results

| Model | Parameters | External Knowledge | Accuracy (%) |
| :--- | :---: | :---: | :---: |
| Fine-tuned GPT-3 *(cited in paper)* | 175B | — | 73.00% |
| ELECTRA-base (baseline) | 110M | None | 75.00% |
| **ELECTRA-base + KEAR** | **110M** | **ConceptNet + Wiktionary + CSQA** | **79.19%** |

### Error Analysis & Future Work

Observed errors stem primarily from ambiguous multiple-choice questions and coverage gaps in external knowledge graphs and dictionaries. Future directions include applying KEAR to additional NLP tasks, ensembling diverse backbones, expanding knowledge coverage, and adapting external attention to multilingual tasks.

[View overview on GitHub](https://github.com/exotisa202/kear-commonsense-reasoning) · [Publication record](/publications/disa2024commonsense/)
