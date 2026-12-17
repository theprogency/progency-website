---
title: What to actually ask for when commissioning a website
description: The decisions that determine whether a website works — scope, stack, content, ownership and handover — and the ones that look important but are not.
date: 2026-12-01
category: IT
keyword: website development
read: 8
---

**Short answer:** the things that decide whether a website succeeds are content readiness, a clear single goal per page, measurable speed, and who owns the code and the accounts afterwards. The things people argue about — the CMS, the framework, the exact shade of the button — matter far less than any of those.

## Decide the goal before the design

A website that tries to do everything converts nobody. Before design begins,
write one sentence per page: *what should a visitor do here, and what do they
need to know first to be willing?*

Most business sites need fewer pages than they build. A clear five-page site
beats a vague twenty-page one, and it is far easier to keep current.

## Content is the long pole, always

The most common cause of a late website is not development. It is that the copy,
photographs, case studies and product information were never written.

Settle this before the project starts:

- Who writes the copy, and by when
- Who supplies photographs, and whether they exist yet
- Who approves, and how many people that is

Design made around placeholder text usually has to change once real content
arrives, because real content is never the length the placeholder was. If the
content is not ready, start with the content.

## Choose the stack for who maintains it

The right technology is mostly a question about the people, not the project.

- **Will non-technical staff update it often?** You need a proper CMS with a
  sane editing experience, and the editing experience should be reviewed by the
  person who will actually use it before you commit.
- **Is it mostly static and rarely changed?** A static site is faster, cheaper
  to host, and has almost no security surface. Most brochure sites are this and
  are built as something heavier.
- **Does it need accounts, payments, or real application behaviour?** That is
  software, and should be scoped as software.

Be suspicious of a recommendation that happens to be the only thing the agency
builds in.

## Insist on measurable performance

"Fast" is not a specification. Agree numbers before the build and test them on
a throttled mobile connection, not on office wi-fi:

- **Largest Contentful Paint** under 2.5 seconds
- **Interaction to Next Paint** under 200 milliseconds
- **Cumulative Layout Shift** under 0.1

These are the Core Web Vitals, they are measurable, and they correlate with
whether people stay. If a build cannot hit them, that is a finding worth having
before launch rather than after. The usual culprits are covered in
[why your website is slow](/blog/why-your-site-is-slow/).

## Accessibility is cheap at build time

Retrofitting accessibility is expensive; building it in costs almost nothing.
The basics that cover most of the ground:

- Real heading structure, one `h1` per page, in order
- Text contrast of at least 4.5:1
- Every image has alt text, or is explicitly marked decorative
- Everything reachable and operable by keyboard, with a visible focus state
- Form fields have labels, not just placeholders

Besides being the right thing, this overlaps almost entirely with what makes a
site legible to search engines and assistants.

## Settle ownership before you pay

Ask directly and get it in writing:

- Who owns the domain, and in whose account is it registered?
- Who owns the code? Is there a repository, and do you have access?
- Who holds the hosting, DNS, analytics and email accounts?
- What happens to all of this if we stop working together?

The pattern to avoid is an agency owning your domain and hosting under their
account. It is common, it is usually not malicious, and it becomes a serious
problem the moment the relationship ends.

Your domain should be registered to you. Always.

## Plan for after launch

A website is not a deliverable, it is a thing that runs. Agree, before launch:

- Who applies security updates, and how often
- Where backups go, and whether a restore has ever been tested
- Who fixes it when it breaks at an inconvenient hour, and at what cost
- How changes are requested

A restore that has never been tested is not a backup. Ask when the last test
was.

## What to skip

- **Carousels on the home page.** Measured engagement with slides past the first
  is close to zero.
- **Entry animations on every section.** They delay content and age badly.
- **Chat widgets nobody staffs.** A chat that goes unanswered is worse than no
  chat.
- **Stock photography of fake teams.** It communicates nothing and visitors
  recognise it instantly.

## FAQ

### How much should a business website cost?

It scales with the number of unique page templates, whether content is supplied or created, whether anything beyond a contact form is interactive, and the maintenance arrangement afterwards. A quote worth trusting itemises those rather than giving a page count and a number. Be most cautious of quotes that exclude content creation without saying so.

### How long does it take to build a website?

For a straightforward marketing site with content ready, a few weeks. The timeline is usually set by content and approvals rather than by development. Projects where copy is still being written during the build routinely take two to three times the estimate.

### Should I use WordPress, a site builder, or a custom build?

Site builders suit simple sites where speed to launch matters most and the team is non-technical. WordPress suits content-heavy sites where editors need familiar tooling, at the cost of ongoing security maintenance. Custom builds suit sites with unusual requirements or high performance demands. All three are legitimate; the wrong answer is choosing based on what sounds most impressive.

### Do I need a blog?

Only if someone will write it. A blog with four posts from two years ago actively signals neglect. If you can commit to a realistic cadence it is one of the better long-term investments in being found; if you cannot, leave it out rather than let it go stale.

---

We build sites as part of [IT services](/services/it/) and hand over everything, including the accounts. [Tell us what you need](/contact/).
