# Proposal: rebuild the site from the ground up

**Status:** proposed, not started. This branch holds only the plan.

## Why

The site is currently a customized fork of [al-folio](https://github.com/alshedivat/al-folio). It works, but it looks
like a template. The goal is a site designed deliberately end to end, with its own identity, careful typography and
motion, and a codebase small enough to fully understand.

## Toolkit

| Tool                       | Role in the rebuild                                                                               |
| -------------------------- | ------------------------------------------------------------------------------------------------- |
| **Emil Kowalski design skills** | Interaction and motion craft: animation timing, easing, micro-interactions, polish details   |
| **Impeccable skill**       | Design-quality guardrails: typography, spacing, color, layout, and critique of generated UI       |
| **Taste skill**            | Aesthetic direction and judgment, so the result reads as intentional rather than generic          |
| **Figma MCP**              | Source of truth for the design: tokens, components and page layouts pulled directly into code     |
| **Playwright**             | Visual and behavioral checks across pages and viewports, screenshots for design review           |

## High-level phases

1. **Direction.** Decide what the site should feel like and what it must do. Collect references, define the tone,
   and settle the content that carries over (about, publications, projects, news, CV).
2. **Design in Figma.** Build a small design system (type scale, color, spacing, core components) and lay out the key
   pages. Use the taste and impeccable skills to critique and refine.
3. **Choose the stack.** Pick the framework and hosting for the new site. Keep what already works where it fits
   (custom domain, Cloudflare, the hits worker, BibTeX-driven publications).
4. **Build.** Implement the design from Figma via the MCP, component by component. Apply Emil Kowalski's motion and
   interaction principles as pages come together.
5. **Review and verify.** Use Playwright for screenshots across viewports and for core flows, and run a design
   critique pass before calling any page done.
6. **Migrate and launch.** Move content over, keep existing URLs working (or redirect them), then switch the domain
   to the new site. Keep the al-folio version archived on its own branch.

## Non-goals for now

- No code changes on this branch yet.
- No detailed specs, component lists or timelines. Those come once the direction is set.

## Open questions

- Which framework replaces Jekyll, or does Jekyll stay with a custom theme?
- How much of the current content and structure survives the redesign?
