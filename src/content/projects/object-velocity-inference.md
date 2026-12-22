---
title: Object Velocity Inference
description: YOLOv9, DeepSORT, and physics-informed deep learning for estimating vehicle velocity and surrogate safety metrics at urban intersections.
github: exotisa202/Object-Velocity-Inference
importance: 1
category: research
related_publications:
  - parvez2026velocity
---

A computer vision and physics-informed deep learning pipeline developed as part of an interdisciplinary transportation safety study with RMIT University.

- **Status:** Accepted at ATRF 2026 (Sydney, Australia — Paper 103)
- **Technologies:** Python, YOLOv9, DeepSORT, Physics-Informed Deep Learning (PINN)
- **Metrics:** PET, TTC, DAG (surrogate safety measures)

The pipeline detects and tracks road users from live intersection video, integrates kinematic motion constraints ($v = u + at$) into a deep learning estimator, and compares performance against a standard data-driven baseline.

[View repository on GitHub](https://github.com/exotisa202/Object-Velocity-Inference) · [Publication record](/publications/parvez2026velocity/)
