---
title: Sentiment Analysis of Anonymous Online Reports (uReporter)
description: Multilingual emotion analysis of 124 anonymous crisis reports from Bangladesh using GPT-4o translation, the NRC Emotion Lexicon, and six Hugging Face transformers.
img: /assets/img/publication_preview/ureporter-sentiment.png
img_alt: Three-stage uReporter emotion analysis pipeline and cross-model distress signal counts from Table 2
importance: 4
category: research
related_publications:
  - disa2024sentiment
---

Research study examining collective public emotion across **124 anonymous online reports** submitted to **uReporter** (`https://ureporter.cse.buet.ac.bd`) during a national outburst period in Bangladesh (*Manuscript submitted to ACM CSCW*).

### Abstract

> Our tale began several years back, when we designed and developed an anonymous online reporting system (uReporter) for the people of Bangladesh – the first of its kind to the best of our knowledge. It took years to catch attention of the people, until a student in the top engineering university of the country was brutally killed. This event ignited an outburst among the people, and our developed system (which remained mostly dormant before the event) became a sudden online hub for anonymous reporting of the outburst and checking the reports from different corners of the world. It became so popular with no time that it caught attention of regulatory authorities leading to a temporary suspension of the system, which quickly got widespread in national and international media.
>
> This paper digs into the sentiments over the online anonymous reports submitted during the outburst period. Here, our findings highlight nuanced shifts in dominant emotions, thematic trends, and evolving public discourse over time. By revealing complex emotional responses and social patterns during periods of the societal distress and outbursts, this research perhaps newly contributes to CSCW by demonstrating the potential of sentiment analysis on large-scale platform-driven data. Moreover, our study paves the path to enable CSCW inferring community resilience and collective sentiment during outburst events in similar socio-political environment of the Global South.

### Overview & Research Questions

This study builds on the uReporter anonymous reporting workflow (anonymous submission with optional evidence files, reviewer moderation assigning responsible authorities, public tabular browsing, and anonymous *Public Opinion* commenting) to analyze emotional signals during a crisis:

- **RQ1:** How can we analyze an outburst of the people in the cyber domain — specifically in the case of Bengali-speaking people in the Global South?
- **RQ2:** What are the prevalent sentiments expressed by the Bengali-speaking people in the Global South during an outburst in the cyber domain?
- **Dataset:** **124** submitted anonymous reports (**74** published after moderation; **3** test entries removed during pre-processing), written across **English**, **Bangla**, and **Romanized Bangla** (Bengali in Latin script).

### Tools, Models & Development Stack

- **Data Pipeline & Pre-processing:** Python extraction, filtering non-report/test entries, and script normalization.
- **Translation:** **OpenAI GPT-4 / GPT-4o** to translate Bangla and Romanized Bangla submissions into English while preserving crisis context.
- **Lexicon Baseline:** **NRC Emotion Lexicon** (word-level count matching across 8 emotions: *anger, fear, anticipation, trust, surprise, sadness, joy, disgust*).
- **Visualization:** Bar and pie distribution charts generated per analyzer to compare emotion skew across models.
- **Transformer Models (Table 1):**

| # | Model (Hugging Face) | Base Architecture / Training Data | Emotion Labels |
| :-: | :--- | :--- | :--- |
| 1 | [`SamLowe/roberta-base-go_emotions`](https://huggingface.co/SamLowe/roberta-base-go_emotions) | RoBERTa-base fine-tuned on GoEmotions | 28 (incl. neutral) |
| 2 | [`arpanghoshal/EmoRoBERTa`](https://huggingface.co/arpanghoshal/EmoRoBERTa) | RoBERTa-base fine-tuned on GoEmotions | 28 (incl. neutral) |
| 3 | [`j-hartmann/emotion-english-distilroberta-base`](https://huggingface.co/j-hartmann/emotion-english-distilroberta-base) | DistilRoBERTa-base across 6 emotion datasets | 7 (*anger, disgust, fear, joy, sadness, surprise, neutral*) |
| 4 | [`bhadresh-savani/distilbert-base-uncased-emotion`](https://huggingface.co/bhadresh-savani/distilbert-base-uncased-emotion) | DistilBERT-base-uncased on CARER | 6 (no neutral) |
| 5 | [`michellejieli/emotion_text_classifier`](https://huggingface.co/michellejieli/emotion_text_classifier) | DistilRoBERTa fine-tuned on *F.R.I.E.N.D.S.* transcripts | 7 (incl. neutral) |
| 6 | [`MilaNLProc/xlm-emo-t`](https://huggingface.co/MilaNLProc/xlm-emo-t) | Multilingual XLM-T on XLM-EMO (19 languages) | 4 (*anger, fear, joy, sadness*) |

### Key Empirical Findings (Table 2 Highlights)

| Emotion | NRC Lexicon | Model 1 (GoEmo) | Model 2 (EmoRoBERTa) | Model 3 (DistilRoBERTa) | Model 4 (DistilBERT) | Model 5 (Emotion Clf) | Model 6 (XLM-EMO-T) |
| :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| **Anger** | 13 | 1 | 1 | 15 | **62** | 18 | **44** |
| **Disgust** | 4 | 1 | 1 | 28 | — | 21 | — |
| **Fear** | 9 | 3 | 7 | **22** | 10 | 9 | 17 |
| **Joy** | 7 | 0 | 1 | 2 | 25 | 3 | 21 |
| **Sadness** | 11 | 7 | 14 | 14 | 24 | 1 | **39** |
| **Surprise** | 5 | 0 | 1 | 4 | 0 | 1 | — |
| **Neutral** | — | **73** | **43** | **36** | — | **68** | — |
| **Trust** *(lexicon)* | **45** | — | — | — | — | — | — |
| **Anticipation** *(lexicon)* | 16 | — | — | — | — | — | — |
| **Realization** *(GoEmo)* | — | 1 | **12** | — | — | — | — |
| **Disappointment** *(GoEmo)* | — | **12** | 9 | — | — | — | — |
| **Undetectable** *(lexicon)* | 11 | — | — | — | — | — | — |

### Hands-On Experience, Challenges & Lessons Learned

- **Multilingual & Code-Mixed Scripts:** Real-world submissions blended English, Bangla, and Romanized Bangla. Relying on GPT-4/GPT-4o translation enabled English transformer inference, but highlighted nuance loss — underscoring the need for native Bangla and Romanized-Bangla fine-tuning.
- **Cross-Model Disagreement & Label Bias:** Every single analyzer flagged non-zero *anger*, *fear*, and *sadness*, yet dominant predictions varied dramatically by pretraining corpus (e.g., *neutral* dominated GoEmotions/F.R.I.E.N.D.S.-tuned models while *anger* dominated DistilBERT and XLM-EMO-T).
- **Lexicon vs. Contextual Transformers:** The NRC lexicon surfaced **trust** (45) and **anticipation** (16) as unexpected signs of collective hope, but left **11** reports undetectable due to vocabulary limits and lack of contextual understanding.
- **Cultural Context & Privacy Safeguards:** Western-trained classifiers can miss local idioms and socio-political framing; emotion analytics on anonymous platforms must also avoid re-identification risks by analyzing aggregate distributions rather than individual profiles.
- **Future Directions:** Fine-tuning a hybrid multilingual model directly on Bangla + Romanized Bangla text, building urgency-based report prioritization, and adding spatiotemporal emotion tracking.

[Publication record](/publications/disa2024sentiment/) · [All research](/publications/)
