---
title: Why your website is slow, in the order worth checking
description: Most slow sites are slow for two or three ordinary reasons. The order to check them in, what actually moves Core Web Vitals, and how to measure honestly.
date: 2026-11-30
category: IT
keyword: website speed optimization
read: 6
---

**Short answer:** check images first, then fonts, then third-party scripts, then how much JavaScript your framework ships, and only then the server. On most sites the problem ends at images. Measure on a throttled mobile connection, because that is what your visitors have.

Site speed advice usually arrives as a list of thirty things. In practice a slow
site is slow for two or three reasons, and they are nearly always the same ones.

## 1. Images

The first thing to check and, on most sites, where the problem ends. A single
unoptimised hero photograph can outweigh everything else on the page combined.

Three things matter, in order:

1. **Dimensions.** A 4000px-wide photograph displayed in an 800px slot carries
   25 times more pixels than it needs.
2. **Format.** AVIF or WebP rather than JPEG or PNG, with a fallback.
3. **Loading.** Everything below the fold gets `loading="lazy"`. Everything
   above it must not — lazy-loading your hero image delays the exact thing
   Largest Contentful Paint measures.

Also set explicit width and height attributes. Images without dimensions cause
layout shift as they load, which is the main driver of a poor CLS score.

## 2. Fonts

Custom fonts block text from rendering while they download. The fixes are cheap:

- `font-display: swap`, so text appears immediately in a fallback
- Preload the one weight used above the fold
- Subset the file to the characters actually needed
- Use `size-adjust` to reduce the visible shift when the real font arrives

A full family with every weight and italic is often several hundred kilobytes
for the sake of two or three weights that get used.

## 3. Third-party scripts

Analytics, chat widgets, pixels, embeds, tag managers. Each is a request to
someone else's server, and your page waits.

The test: remove them all locally and measure again. If the page gets
dramatically faster, the problem is not your code. Then add them back one at a
time and keep only the ones earning their cost.

> A chat widget nobody staffs is not free. On a mobile connection it is
> routinely a second of load time.

## 4. What your framework ships

A site that is mostly text and images does not need a megabyte of JavaScript to
display text and images. Worth examining honestly rather than defensively —
plenty of marketing sites ship a full application framework to render what is,
structurally, a brochure.

If you are on a framework, check whether you are shipping client-side
JavaScript for content that could be static HTML.

## 5. The server, last

Hosting and caching matter, but they are rarely the bottleneck people assume. A
CDN in front of a 6MB page gives you a fast 6MB page.

Where the server does matter: time to first byte on dynamic pages, and
unnecessary redirects. A chain of three redirects before the real page is a
cost nobody sees in the markup.

## How to measure honestly

Use Chrome DevTools with network throttling set to **Fast 3G** and CPU set to
**4× slowdown**. That is closer to the device most visitors hold than your
laptop on office wi-fi is.

Then look at field data — real users on real connections — rather than only lab
scores. A perfect lab score and poor field data usually means your test device
is nothing like your audience's.

## Know when to stop

Speed work has sharply diminishing returns. Getting from 6 seconds to 2.5 is
transformative. Getting from 2.5 to 2.3 is usually not worth the week it takes,
and shipping the next thing matters more.

Fix in the order above and stop when the number is good enough.

## FAQ

### What is a good page load time?

Largest Contentful Paint under 2.5 seconds, Interaction to Next Paint under 200 milliseconds, and Cumulative Layout Shift under 0.1, measured on mobile. These are Google's Core Web Vitals thresholds and they are a reasonable target regardless of search considerations, because they approximate the point at which a page stops feeling slow.

### Does site speed affect SEO?

Yes, though less dramatically than often claimed. Core Web Vitals are a ranking signal but a comparatively weak one — relevance and content quality matter more. The larger effect is indirect: slow pages lose visitors before they convert, and that behaviour is itself measurable.

### Will a CDN fix my slow website?

Only if the problem is distance between your server and your visitors. A CDN delivers your assets faster; it does not make them smaller. If the page is heavy, a CDN gives you a heavy page delivered promptly.

### How do I find what is actually slowing my page?

Open DevTools, go to the Network tab, sort by size, and reload with the cache disabled. The largest few items are almost always the answer. Then check the Performance tab for long tasks blocking the main thread, which is where script-related slowness shows up.

---

We do performance work as part of [building and maintaining sites](/services/it/). [Send us a URL](/contact/) and we will tell you what is costing you.
