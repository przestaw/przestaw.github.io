---
title: "It's alive! My AI agents now maintain their own map of the project"
description: A failed attempt to teach an AI code reviewer from past review comments turned into an agent-maintained knowledge graph of the project.
slug: agent-maintained-project-map
date: 2026-12-14
---

# It's alive! My AI agents now maintain their own map of the project

*Also posted on [LinkedIn](https://www.linkedin.com/posts/przestaw_agenticai-aiagents-rag-share-7538277876719042561-49Nu) · Tags: agentic AI, AI agents, RAG, software engineering, knowledge graph*

<figure class="blog-figure" markdown="0">
  <figcaption><span>Review history</span><span>Project map</span></figcaption>
  <img src="/blog/img/review-history-vs-project-map.svg" width="1200" height="620" loading="lazy" alt="Left: an AI reviewer guesses from a pile of old merge requests and review comments, with dead ends and question marks. Right: the same reviewer starts from a knowledge graph of the project and proposes an update to the graph after the merge.">
</figure>

It's alive! **My AI agents now maintain their own map of the project, with almost no effort on my side.** And the whole thing fits in a database.

Funny enough, this started with a completely different idea.
I wanted an AI code reviewer that learns from years of human review comments. Many large C++ projects have thousands of historical MRs, full of remarks like "don't copy that here" or "this breaks on reconnect". Years of team judgement, written down. Feed it in, get a reviewer that thinks like the team. Right?

[Continue reading →](/blog/agent-maintained-project-map/){ .blog-link .blog-link--open } [LinkedIn post ↗](https://www.linkedin.com/posts/przestaw_agenticai-aiagents-rag-share-7538277876719042561-49Nu){ .blog-link } [Share on LinkedIn ↗](https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fprzestaw.github.io%2Fblog%2Fagent-maintained-project-map%2F){ .blog-link }
{ .blog-links }

<!-- more -->

A week of evenings and 500 MRs later: nope.

Review patterns distilled from past comments. Adaptive memory. Piles of candidate remarks. Full repo access. One version looked promising, and I was drafting this post in my head. Then I ran it on MRs and the advantage disappeared. Back to the beginning.

But the failures helped discover something interesting. Similar-looking changes rarely receive the same comment for the same reason. Much of the "why" behind a review comment lives in the project itself.
Maybe the agent just needed to understand the project better?

That's how I ended up building something different: an agent-maintained map. Similar idea to RAG or Cognee memory - just simplified to make it easier to audit.

So. A knowledge graph of the project. Components, dependencies, contracts, architectural decisions and the reasons behind them. A source for every entry.
The great thing is it practically maintains itself. After every merge to main, an agent checks whether the graph needs updating. If yes, I get a proposed change to approve. If not, nothing happens. Initial deployment used around 1200 MRs - selected based on size and amount of comments.

And it works:

- 🔹 MR reviews: around 45% fewer tokens.
- 🔹 Everyday engineering tasks: around 20% fewer tokens.
- 🔹 Better output, in our initial experience.

What excites me most is that the same knowledge helps agents write code, investigate bugs, design tests and review changes.
The review history wasn't useless after all!

Now I'm curious to see how far this can go.

## Further reading

- Retrieval-Augmented Code Review Comment Generation – Hong & Baik, 2025 (measures writing a comment, not finding issues across a whole MR): [arXiv:2506.11591](https://arxiv.org/abs/2506.11591)
- When More Retrieval Hurts – Meng et al., 2025 (one retrieved example works best, more can hurt): [arXiv:2511.05302](https://arxiv.org/abs/2511.05302)
- SWE-PRBench – Kumar, 2026, preprint (models find 15–31% of human-flagged issues from the diff alone): [arXiv:2603.26130](https://arxiv.org/abs/2603.26130)
- Agentic RAG: A Survey, 2025: [arXiv:2501.09136](https://arxiv.org/abs/2501.09136)
- From Local to Global: A Graph RAG Approach – Edge et al., 2024: [arXiv:2404.16130](https://arxiv.org/abs/2404.16130)
- Optimizing the Interface Between Knowledge Graphs and LLMs, 2025 (Cognee, which inspired my graph): [arXiv:2505.24478](https://arxiv.org/abs/2505.24478)

[← Previous post](2026-12-07-ai-agent-keys.md){ .blog-link } [All posts](../index.md){ .blog-link }
{ .blog-links .blog-pager }
