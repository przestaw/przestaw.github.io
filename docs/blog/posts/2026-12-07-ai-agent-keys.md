---
title: "Your AI agent has the keys. Who decides which doors it opens?"
description: Why workctl keeps writes off by default, and how Google, OWASP and Anthropic draw the same line for AI agents.
slug: ai-agent-keys
date: 2026-12-07
---

# Your AI agent has the keys. Who decides which doors it opens?

*Also posted on [LinkedIn](https://www.linkedin.com/posts/przestaw_ai-aiagents-cybersecurity-share-7533617330778480641-CVjG) · Tags: AI, AI agents, cybersecurity, software engineering, open source, OWASP*

An AI agent with a valid token can create issues, modify pull requests or trigger CI pipelines. A misread instruction, the wrong repository or a prompt hidden in a ticket is enough for an unintended change. The token proves access but not intent.

That's why I built workctl, an open-source CLI and MCP server for coding agents: writes off by default, credentials outside the agent's context, changes approved one by one or in batches.

[Continue reading →](/blog/ai-agent-keys/){ .blog-link .blog-link--open } [LinkedIn post ↗](https://www.linkedin.com/posts/przestaw_ai-aiagents-cybersecurity-share-7533617330778480641-CVjG){ .blog-link } [Share on LinkedIn ↗](https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fprzestaw.github.io%2Fblog%2Fai-agent-keys%2F){ .blog-link } [cli-tools-MCP ↗](https://github.com/przestaw/cli-tools-MCP){ .blog-link } [workctl guide](../../workctl/index.md){ .blog-link }
{ .blog-links }

<!-- more -->

Google has just drawn the same line for Workspace. From February 2027, AI agents must reach Gmail and Drive through Google's MCP servers or CLI, not REST APIs. Google's reasoning: for autonomous agents, "a valid token is no longer enough".

OWASP calls this risk Excessive Agency, with three root causes: too much functionality, too many permissions, too much autonomy. The fix: narrow tools instead of an open shell, authorization enforced outside the model, human approval for high-impact actions.

Approval alone won't save you. Anthropic reports that Claude Code users approve 93% of permission prompts. When everything asks, people stop reading – so limit the blast radius up front.

How do you limit what your AI agents can change?

## workctl – open source

- Code: [przestaw/cli-tools-MCP](https://github.com/przestaw/cli-tools-MCP)
- Guide on this site: [workctl](../../workctl/index.md)

## Further reading

- Google – [Workspace MCP servers, CLI and new rules for AI agents](https://workspaceupdates.googleblog.com/2026/11/mcp-servers-cli-standardized-usage-tiers-now-available.html)
- Forbes – [Google Forces AI Agents Onto MCP To Reach Gmail And Drive Data](https://www.forbes.com/sites/janakirammsv/2026/11/30/google-forces-ai-agents-onto-mcp-to-reach-gmail-and-drive-data/)
- OWASP – [LLM06 Excessive Agency](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/)
- Anthropic – [How we built Claude Code auto mode](https://www.anthropic.com/engineering/claude-code-auto-mode)
- Anthropic – [How we contain Claude across products](https://www.anthropic.com/engineering/how-we-contain-claude)

[← Previous post](2026-11-23-robust-training.md){ .blog-link } [All posts](../index.md){ .blog-link } [Next post →](2026-12-14-agent-maintained-project-map.md){ .blog-link }
{ .blog-links .blog-pager }
