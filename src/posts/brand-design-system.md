---
title: Building a brand design system you will actually use
description: What to put in a brand design system so it survives real work: tokens, spacing, states, motion rules and the parts teams usually skip.
date: 2026-12-06
category: Creative
keyword: brand design system
read: 7
---

**Short answer:** a design system is only useful if it answers questions people actually have while working. Colour, type and logo rules are the easy part. The parts that decide whether it gets used are spacing, states, motion timings and a clear rule for what to do when something is not covered.

Most brand guidelines are a beautiful PDF that nobody opens twice. The reason is
simple: they document what the brand looks like, but not how to make new things
with it.

## Start with decisions, not pages

A design system is a set of answers to recurring questions. Before designing
anything, write the questions down:

- What colour is a disabled button?
- What does an error state look like?
- How much space goes between a heading and its paragraph?
- What is the type size on a phone?
- How long does a transition take?
- What do we do when a logo has to go on a photograph?

If your guidelines do not answer these, your team is improvising, and
improvisation is where consistency goes to die.

## Tokens before components

A token is a named decision: `accent`, `space-4`, `radius-m`, `duration-fast`.
Components are built from tokens. This ordering matters because it is what makes
a system changeable — adjust one token and everything downstream follows.

A workable starter set:

- **Colour:** two or three brand colours, a neutral ramp of five or six steps,
  and semantic names for success, warning and error. Name them by *role*
  (`ink-1`, `surface`, `accent`) rather than by appearance (`dark-grey`,
  `blue`), because appearance changes and roles do not.
- **Spacing:** a single scale, usually multiples of 4 or 8. Every gap in every
  layout comes from this scale. Nothing is ever 13px.
- **Type:** a small set of sizes with line heights attached. Three or four sizes
  is usually enough; a scale with eleven steps means eleven arguments.
- **Radius and elevation:** two or three values each.
- **Motion:** two or three durations and one or two easing curves.

## Document the states, not just the default

This is the most commonly skipped section and the one that causes the most
inconsistency. Every interactive element has states: default, hover, focus,
active, disabled, loading, error. Every data display has states too: empty,
loading, partial, error, too much.

An empty state is a design problem, and if the system does not define one,
somebody will invent a different one each time.

## Contrast is not optional

Specify minimum contrast for text and check it. Body text should meet at least
4.5:1 against its background, large text 3:1. This is an accessibility
requirement, and it is also just legibility — a brand palette that fails
contrast will be quietly overridden by whoever has to make something readable.

If a brand colour cannot carry body text, say so in the system and give the
accessible alternative. Do not leave it to be discovered.

## Include motion rules

Covered in more depth in [motion design for brands](/blog/motion-design-for-brands/),
but the system needs its own short section: which durations exist, which easing
curves, what should animate and what should not, and the rule for reduced-motion
preferences.

Without this, motion is the first thing to go inconsistent, because it is the
thing people are least confident specifying.

## Say what to do when the system runs out

Every system has gaps. The difference between one that survives and one that
does not is whether it says what happens next.

A single line is enough: *"If a pattern is not covered here, use the closest
existing one and raise it with [owner] rather than inventing a new one."*

Name an owner. A system without an owner stops being updated within a quarter
and becomes actively misleading, which is worse than having none.

## Keep it where the work happens

A PDF on a shared drive is not a design system; it is an archive. The system
should live where people are working — as styles and components in the design
tool, as variables in the codebase, as templates in the editing project.

For video and graphics work, that means shipping the actual assets: project
templates with the lower thirds built, export presets, the title safe zones, the
thumbnail grid. The moment someone has to rebuild a lower third from a
specification, they will build it slightly differently.

## Start small and let it grow

The most common failure is trying to document everything before anything ships.
Systems that last usually start as a one-page definition of colour, type and
spacing, and grow a component at a time as real work demands them.

Document what you have actually used twice. Anything you have used once is still
an experiment.

## FAQ

### What is the difference between brand guidelines and a design system?

Brand guidelines describe how a brand should look and feel — logo usage, tone, palette. A design system is operational: reusable tokens, components and rules that people build with directly. Guidelines tell you what the brand is; a system lets you make new things that fit it without asking.

### How small can a company be and still need one?

Very small. A single person making content for one brand benefits from a documented palette, type scale and template set, because it removes a dozen micro-decisions per piece and makes the output look deliberate. The system scales down to a single page.

### Who should own the design system?

One named person, with time allocated for it. Shared ownership in practice means no ownership. The owner does not have to make every change, but they decide what enters the system and keep it current.

### How often should it be updated?

Whenever real work reveals a gap, rather than on a schedule. The useful discipline is a quick review each quarter to delete things nobody uses — systems rot from accumulation more often than from neglect.

---

We build design systems alongside the work that uses them — see [creative services](/services/creative/) or [get in touch](/contact/).
