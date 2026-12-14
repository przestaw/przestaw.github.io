---
title: "AI models are good at sounding right. Being confidently wrong shouldn't be this easy."
description: Robust training of tree models, with updated open-source implementations for scikit-learn and XGBoost.
slug: robust-training
date: 2026-11-23
---

# AI models are good at sounding right. Being confidently wrong shouldn't be this easy.

*Also posted on [LinkedIn](https://www.linkedin.com/feed/update/urn:li:activity:7528105294321836032/) · Tags: machine learning, AI, data science, Python, open source*

<figure class="blog-figure" markdown="0">
  <figcaption><span>Standard training</span><span>Robust training</span></figcaption>
  <img src="/blog/img/robust-training-plots.png" width="2936" height="1576" loading="lazy" alt="Decision regions of a standard and a robust tree model on a two-class problem: the standard model builds narrow regions around single points, the robust model one simpler region that ignores lone outliers.">
</figure>

A model can score well on a test set and still change its prediction when an input shifts slightly. Rounding, measurement errors, or deliberate manipulation can be enough. A strong test score alone won't reveal that fragility.

That's the problem robust training addresses. Standard training minimizes prediction error on the training data. Robust training accounts for worst-case changes within a defined limit, aiming to keep predictions reliable under small perturbations. This can come at the cost of accuracy on clean data.

[Continue reading →](/blog/robust-training/){ .blog-link .blog-link--open } [LinkedIn post ↗](https://www.linkedin.com/feed/update/urn:li:activity:7528105294321836032/){ .blog-link } [Share on LinkedIn ↗](https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fprzestaw.github.io%2Fblog%2Frobust-training%2F){ .blog-link } [scikit-learn-robustDT ↗](https://github.com/przestaw/scikit-learn-robustDT){ .blog-link } [xgboost-robust ↗](https://github.com/przestaw/xgboost-robust){ .blog-link }
{ .blog-links }

<!-- more -->

The image shows the difference on a simple classification problem. The standard model creates narrow regions around individual points. The robust model produces a less fragmented decision region, making it harder for a small input change to flip the prediction.

In credit scoring, fraud detection, and other decisions affecting people, that distinction matters. "Accurate on the test set" is not the same as "safe to rely on".

A few years ago, while working on my master's thesis at Warsaw University of Technology, Faculty of Electronics and Information Technology, I studied robust training methods. The original implementations depended on old library versions, so I adapted them to run with more recent Python and libraries.

The updated code is available as open source. If you work on model robustness or want to explore how training changes a model's decision boundaries, try them out. Feedback and contributions are welcome.

When evaluating a model, do you test how easily its predictions change under small input perturbations?

## Updated implementations

- Robust decision trees & random forests (scikit-learn): [przestaw/scikit-learn-robustDT](https://github.com/przestaw/scikit-learn-robustDT)
- Robust gradient-boosted trees (XGBoost): [przestaw/xgboost-robust](https://github.com/przestaw/xgboost-robust)

[← Previous post](2022-11-10-optical-map-assembly.md){ .blog-link } [All posts](../index.md){ .blog-link } [Next post →](2026-12-07-ai-agent-keys.md){ .blog-link }
{ .blog-links .blog-pager }
