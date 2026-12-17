---
title: When to build custom AI instead of buying a tool
description: Off-the-shelf AI covers most needs. The cases where custom is genuinely better, what it involves, and the cheaper middle option.
date: 2026-12-02
category: IT
keyword: custom AI solutions
read: 7
---

**Short answer:** buy the tool unless your data, your workflow or your constraints are genuinely unusual. Custom AI is worth building when the value depends on your own data, when the process does not match any product's assumptions, or when the data cannot leave your control. Everything else is a tool you have not found yet.

## The honest default is: buy

Most AI needs in a business are met by something that already exists. Writing
assistance, transcription, document search, meeting notes, customer support
triage — all have mature products, and a product has absorbed thousands of edge
cases you have not thought of.

Building the same thing yourself means owning those edge cases, the
infrastructure, the monitoring, the model upgrades and the maintenance, in
exchange for a result that is usually worse for the first year.

So the question is not "could we build this?" It is "is there a reason the
bought version cannot work?"

## Three reasons that are genuinely good

### 1. The value is in your data

A general tool knows general things. If the useful answer depends on your
contracts, your product catalogue, your support history, your internal
documentation or your past projects, no product has that.

This is the most common legitimate case, and it usually does not require a
custom *model* — it requires a custom *system* around an existing model, which
is far cheaper. More on that below.

### 2. The workflow does not fit the product's shape

Products encode assumptions about how work happens. When your process is
genuinely different — a specialised regulatory flow, an unusual approval chain,
an industry-specific document type — bending the product can cost more than
building something that fits.

Be honest here. "Our process is unique" is often "our process is undocumented."

### 3. The data cannot leave

Confidentiality obligations, client contracts or regulatory requirements can
make sending data to a third party impossible. That is a real constraint and it
genuinely forces custom work, usually self-hosted.

## The middle option most people miss

Between "buy a product" and "build an AI system" sits the option that fits most
real needs: **a thin custom application on top of an existing model API.**

You are not training a model. You are building:

- Connectors to your own data sources
- A retrieval layer that finds the relevant material
- Prompts and structure specific to your task
- A review interface for your team
- Logging, evaluation and guardrails

This is ordinary software development with a model as one component. It costs a
fraction of training anything, it can be built in weeks rather than months, and
it covers the "value is in our data" case almost completely.

If someone proposes training or fine-tuning a model as the first step, ask what
retrieval-based approaches were ruled out and why.

## When fine-tuning is actually warranted

Fine-tuning earns its cost in narrower situations than the marketing suggests:

- You need a consistent, specific output *format* that prompting cannot hold
- You have a specialised style or domain language, with enough examples to teach
  it — usually hundreds of good pairs, not dozens
- You need a smaller, cheaper model to perform a narrow task as well as a large
  one, at volume

Note that none of those is "the model does not know about our business."
Knowledge is a retrieval problem. Fine-tuning changes behaviour, not facts.

## What a custom build actually involves

If you proceed, the work breaks down roughly like this, and the proportions
surprise people:

- **Data access and cleaning** — typically the largest share. Getting at your
  own data is usually harder than anything involving a model.
- **Retrieval and context** — deciding what information the model sees for a
  given request. This is where quality is won.
- **Evaluation** — a test set of real cases with known-good answers, so changes
  can be measured rather than guessed at. Skipping this is the single most
  common reason custom AI projects cannot be improved after launch.
- **Interface** — usually a review surface, because almost everything should be
  checkable.
- **Operations** — monitoring, cost control, logging, fallbacks.

The model call itself is a small fraction of the effort.

## Questions to ask before committing

1. What does this cost us today, measured, not estimated?
2. What is the cheapest existing tool that gets us 70% of the way?
3. What does correct look like, and how will we test it?
4. Who maintains this in a year?
5. What happens when the underlying model changes or is retired?

That last one matters more than people expect. Building tightly against one
provider's specific behaviour creates a dependency that can break without
warning. Keep the model swappable.

## FAQ

### Do we need our own model to use AI with our own data?

No. Retrieval-based systems — where your documents are searched and the relevant pieces are given to a general model at query time — cover the great majority of "use our data" requirements, cost far less than training, and update instantly when your data changes. Training a model on your documents is both more expensive and harder to keep current.

### How much does a custom AI solution cost?

It is priced like software development rather than like a subscription, because that is what it is. The main drivers are how accessible your data is, how many systems need integrating, and how high the accuracy bar sits. The honest answer to a request for a figure is a discovery conversation first — anyone quoting before seeing your data layout is guessing.

### Can we keep our data private?

Yes, with deliberate design. Options range from contractual arrangements with providers that exclude training use, through redaction before anything is sent, to self-hosted open models where nothing leaves your infrastructure. Each has a cost and capability trade-off, and the choice should be made before building rather than after.

### How long before it is useful?

A narrow first version should be in real use within a few weeks. Projects scoped for a six-month build before anyone touches it usually ship something that no longer matches what the business needs.

---

We build these as part of [IT services](/services/it/), and we will tell you when a product would serve you better. [Describe the problem](/contact/).
