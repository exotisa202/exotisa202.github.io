---
title: BeyondTheSeas
description: Full-stack graduate-study explorer built with React, Express, and PostgreSQL for university discovery, SQL-based Safe/Probable/Ambitious matching, shortlisting, activity tracking, and community Q&A.
img: /assets/img/projects/beyond-the-seas-workflow.png
img_alt: End-to-end architecture and workflow diagram for BeyondTheSeas showing profile analysis, catalogue browsing, Safe/Probable/Ambitious SQL matching, shortlisting with calendar tracking, and the community forum.
github: exotisa202/BeyondTheSeasFinal
importance: 5
category: engineering
---

### Introduction

**BeyondTheSeas** is a full-stack coursework web application built for **CSE 408 (Software Development)** at BUET. It brings graduate-study exploration into a single workspace—connecting academic profiles, university browsing, personalized SQL-based recommendations, shortlisting, application activity tracking, and peer Q&A.

### System Workflow

1. **Account & Academic Profile:** User authentication (`routes/authentication.js`) and profile/academic analysis (`routes/profile.js`, `db/academicAnalysis.js`, `db/userInfo.js`) capture each applicant's background and preferences.
2. **Non-Personalized University Discovery:** A tabular catalogue view (`routes/nonPersonalized.js`, `nonpersonalized_list.jsx`) supports browsing universities with sorting, pagination, and scholarship filtering.
3. **Personalized SQL-Based Matching:** Rule/SQL-based recommendation queries (`routes/personalizedRec.js`) group candidate programs into **Safe**, **Probable**, and **Ambitious** tiers (`safe_university_list.jsx`, `probable_university_list.jsx`, `ambitious_university_list.jsx`). *Matching uses SQL queries rather than an ML admission predictor.*
4. **Shortlisting & Application Tracking:** Applicants save target universities (`shortlisted_university.jsx`) and track application tasks and timelines (`routes/activityManager.js`, `db/activityTracker.js`, `cal.jsx`), alongside legacy Google Calendar integration (`Server/googleAPI/api.js`).
5. **Community Forum:** A peer Q&A board (`routes/forum.js`, `db/forumInfo.js`, `forum.jsx`, `AskQuestionForm.jsx`, `QuestionDialog.jsx`) supports graduate-application discussions.

### Architecture & Tech Stack

- **Frontend:** React 18 and Material UI (`client/`)
- **Backend:** Node.js and Express REST API (`Server/`)
- **Database:** PostgreSQL (`Server/db/*`)
- **Legacy Modules:** Web scraping utilities (`Server/scrapper/`) and Google Calendar API integration (`Server/googleAPI/api.js`)
- **Local Synthetic Demo:** Isolated in-memory demo adapter (`Server/demo.js`) paired with `REACT_APP_DEMO=true` and unit tests (`Server/test/demo.test.js`) for reviewing sorting, pagination, scholarship filtering, and shortlisting without credentials or a live PostgreSQL instance

[View repository on GitHub](https://github.com/exotisa202/BeyondTheSeasFinal)
