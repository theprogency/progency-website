---
title: Getting useful answers out of your business data
description: Most businesses have more data than insight. How to pick questions worth answering, avoid the dashboard trap, and tell a real finding from a coincidence.
date: 2026-11-25
category: IT
keyword: data analysis for business
read: 7
---

**Short answer:** start from a decision you need to make, not from the data you happen to have. A dashboard nobody acts on is a cost. The useful sequence is: name the decision, define the metric, check whether the data can actually answer it, then build the smallest thing that does.

## Start from the decision

The question that makes data work useful is not "what does our data show?" It
is "what would we do differently if we knew?"

If the answer is "nothing", the analysis is entertainment. This sounds harsh,
and it eliminates most requested reports.

Good starting questions look like:

- Which service line actually makes money after delivery time is counted?
- Which clients are we losing, and at what point in the relationship?
- Where do projects slip, and is it the same stage every time?
- Which marketing channel produces customers who stay?

Each has an action attached.

## Define the metric before you measure it

"Revenue" seems obvious until you ask whether it is booked, invoiced or
collected, and whether it includes tax, and when it is recognised for a
multi-month project.

Write the definition down. Most disagreements about data are actually
disagreements about definitions, discovered late and expensively. A short
documented glossary — one line per metric — prevents more trouble than any
tool.

## Check the data can answer the question

Before building anything, check honestly:

- **Is it recorded at all?** A surprising number of questions die here.
- **Is it recorded consistently?** A field people fill in differently each time
  is worse than no field, because it looks authoritative.
- **Is it complete enough?** If a third of records are missing the key field,
  any conclusion is about the two-thirds who filled it in, which is a different
  population.
- **Does it go back far enough?** Seasonal patterns need more than one season.

If the answer is no, the first project is fixing collection, not analysis. That
is a legitimate and valuable outcome of a discovery conversation.

## Avoid the dashboard trap

The default deliverable is a dashboard. The default fate of a dashboard is to
be looked at enthusiastically for two weeks and then never again.

Dashboards work for a small set of numbers that genuinely need monitoring, where
someone has a defined response when a number moves. They fail when they are
built to display everything available.

For most questions, a one-off analysis with a written conclusion is more useful
than a permanent dashboard — because it ends in a recommendation rather than a
chart.

A reasonable rule: if nobody can say what they would do when a number turns red,
that number does not belong on a dashboard.

## Distinguishing a finding from a coincidence

Three checks that catch most false conclusions:

**Is the sample big enough?** A 40% conversion difference between two groups of
twelve is noise. This is the most common error in small-business analytics.

**Did you decide what you were looking for first?** Slicing data many ways until
something looks significant will always eventually find something. If the
hypothesis came after the pattern, treat it as a question to test, not a
finding.

**Is there an obvious confound?** The channel with the best conversion rate is
often the one receiving people who already decided — branded search being the
classic example. Being good at capturing existing intent is not the same as
creating it.

## Start with a spreadsheet

The instinct to begin with a warehouse, a pipeline and a BI tool is usually
premature. Most businesses can answer their first ten important questions with
exported data in a spreadsheet or a short script.

Build infrastructure when manual work becomes the bottleneck — which you will
know because you will be doing the same export for the fourth time. Building it
first means building for questions you have not asked yet.

## Charts that do not mislead

If the analysis is going to be shared, the presentation matters:

- Bar charts start at zero. Always.
- Label axes with units
- Show the sample size alongside any percentage
- Prefer the simplest chart that carries the point
- Show uncertainty where it exists, rather than implying precision you do not have

A chart that overstates a finding is worse than no chart, because it is
convincing.

## FAQ

### What data should a small business track?

Start with the handful of numbers tied to decisions you actually make: revenue by service line, cost of delivery, where enquiries come from, conversion rate at each stage, and client retention. That set answers most of what a small business needs. Add more only when a specific question demands it.

### Do I need a data warehouse?

Not until manual exports become the bottleneck. For most businesses under a certain size, exported data in a spreadsheet answers the important questions faster and cheaper. Infrastructure is justified by repetition and volume, not by ambition.

### How do I know if a change actually caused an improvement?

Ideally by testing it against a control group. Where that is not practical, compare like-for-like periods, check whether the pattern holds across segments, and look for an alternative explanation before accepting yours. A single before-and-after comparison is weak evidence, especially in a seasonal business.

### Can AI analyse my business data?

It is useful for exploration, writing queries and summarising findings, and genuinely saves time there. It is unreliable for arithmetic on raw data and will state confident conclusions without flagging that the sample was too small. Use it to move faster, verify the numbers yourself.

---

We do this alongside the systems that produce the data — see [IT services](/services/it/) or [tell us the question](/contact/).
