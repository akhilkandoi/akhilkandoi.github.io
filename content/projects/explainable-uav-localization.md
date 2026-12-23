---
title: "Explainable UAV localization"
tech: ["PyTorch", "Scikit-learn", "SHAP", "Ollama"]
result: "4.29 m mean position error (5 seeds) under mixed LOS/NLOS conditions, 0.3 m better than mean pooling."
---

#### Background

In search and rescue, drones must locate a survivor even when obstacles block their signals.

#### Solution

Several drones estimate the position together, predict their own error and explain it in plain language. Unpublished research.

#### Build notes

- Permutation-invariant attention pooling over groups of 4 drones.
- Error-prediction model: 2.72 m MAE, 0.66 Pearson. Two-stage pretraining gave no gain over direct training.
- Removed a label leak, using a random-forest LOS classifier (85.6% accuracy, 0.92 AUC) as input instead.
- Rule-constrained LLM explanations (200 groups): supported claims 57.4% → 76.4%, invented causes 96.5% → 0%, error-driver identification 29% → 85%.
