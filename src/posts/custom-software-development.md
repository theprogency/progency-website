---
title: Custom software: when it is worth it
description: Most businesses should buy software. For the cases where building is right: how to scope it, what to insist on, and the warning signs.
date: 2026-11-26
category: IT
keyword: custom software development
read: 8
---

**Short answer:** build custom software when the process is a genuine competitive advantage, when no product fits without expensive workarounds, or when integrating several systems is the actual problem. Otherwise buy, and spend the difference on using it properly. Custom software is not a one-time purchase — it is a commitment to maintain something.

## The honest test

Ask three questions in order:

1. **Does a product exist that does 80% of this?** If so, can you change your
   process to fit the remaining 20%? Changing a process is usually cheaper than
   building software, and far cheaper than maintaining it.
2. **Is this process actually a differentiator?** If your competitors all do it
   the same way, it is a commodity, and commodity processes should run on
   commodity software.
3. **Can you fund it for five years?** Software is not finished at launch. If
   there is no budget for the year after, do not start.

If the answer to the first is no and to the second and third yes, building is
reasonable.

## The strongest case is usually integration

In practice the most common genuinely-worth-building project is not a grand new
system. It is the layer that connects the ones you already have: the thing that
takes orders from one system, checks stock in another, and tells a third to
invoice.

This is unglamorous, well-bounded, high-value work, and it rarely has an
off-the-shelf answer because the combination of systems is specific to you.

## Scope it in slices, not phases

The classic failure is a twelve-month build that delivers nothing until month
twelve and then delivers the wrong thing, because requirements moved.

Insist on vertical slices: thin, complete, working pieces of the real thing,
delivered continuously. The first release should be in genuine use within weeks.
It will be embarrassing in scope and that is correct — it proves the pipeline
and starts generating the feedback that makes the rest right.

A proposal structured as *design → build → test → launch*, each a multi-month
phase, is a proposal that will discover its problems too late to fix cheaply.

## What to insist on in any contract

**You own the code, and you have it now.** Not at the end — from the first
commit, in a repository you control. Agencies that hold the code until final
payment are managing their risk by creating yours.

**You own the accounts.** Cloud, domain, databases, monitoring. Under your
billing, with the agency granted access, not the reverse.

**Documentation as a deliverable**, specifically: how to run it locally, how to
deploy it, what the environment variables are, how to restore from backup.
These four things are the difference between a system another developer can pick
up and a system you are hostage to.

**A test suite that runs.** Not comprehensive — just real, and executable with
one command. Without it, nobody will dare change anything after the original
team moves on.

**An exit plan.** How a handover happens, what it costs, and how long it takes.
Agree this while everyone is happy.

## Warning signs in a proposal

- A fixed price for a vague scope. Either the scope will shrink or the change
  requests will begin in week three.
- No mention of hosting, maintenance or support costs after launch.
- An estimate that does not break down into parts you can recognise.
- Heavy emphasis on technology choices and none on your actual process.
- Resistance to giving you repository access from the start.
- "We'll handle the domain and hosting for you" as the default rather than an
  option.

## Budget for the second year

A reasonable planning assumption: ongoing costs — hosting, maintenance,
dependency updates, security patches, small changes — run at a meaningful
fraction of the original build cost every year.

This is not a failure of the build. Software sits on a stack that keeps moving,
and a system nobody updates becomes a security problem within about eighteen
months. If the second-year number makes the project unviable, the project was
unviable; better to learn that now.

## Keep humans in the loop where it matters

Any system that moves money, sends things to customers, or makes decisions with
legal weight should have a human confirmation step. This is the same principle
that applies to [AI automation](/blog/ai-automation-for-business/), and it is
violated most often under deadline pressure.

## FAQ

### How much does custom software cost?

It is priced by the time it takes, which is driven by how many distinct screens and workflows exist, how many external systems must be integrated, and how high the reliability bar is. Integrations are consistently the most under-estimated item, because they depend on systems you do not control. A quote that does not itemise integrations separately has probably not thought about them.

### Should we build or buy?

Buy unless the process is genuinely a differentiator, no product fits without expensive workarounds, or the real problem is connecting systems you already have. The cost of custom software is mostly in the years after launch, and that is the part that gets left out of the comparison.

### How long does a custom build take?

The first genuinely useful version should be in real use within four to eight weeks for most business systems. If the first usable output is more than a quarter away, the scope is too large and should be cut, because requirements will change before it lands.

### What happens if the agency disappears?

That depends entirely on decisions made at the start: whether you hold the code, whether you own the hosting accounts, whether there is documentation for running and deploying it, and whether tests exist. With those four, another team picks it up in days. Without them, you may be rebuilding.

---

We scope this honestly, including telling you when to buy instead — see [IT services](/services/it/) or [describe the problem](/contact/).
