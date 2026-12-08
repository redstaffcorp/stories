---
title: "ShelfLife"
app: "ShelfLife"
order: 2
package: "hu.rsc.shelflife"
summary: "Keeping the pantry and the fridge in order, for one"
description: "I had to do something about food waste. I could say I'm an extremely responsible, eco-conscious person, but that wouldn't be true. The reason was more…"
ready: true
---

[I got divorced last spring.]({{ '/en/intro/' | relative_url }}) From then on the pantry and the fridge were mine to manage too, and I had to relearn everything for one person.

I had to do something about food waste. I could say I'm an extremely responsible, eco-conscious person, but that wouldn't be true. The reason behind it was more mundane. Financially I'd been knocked a little off balance, and in that situation it's a really bad idea to spend money on food that I then throw out because it went off. At the time, it simply didn't fit into the budget.

When I'm on my own I can live on anything, I'm not picky, but my kid is here a lot, and I can't serve my kid rubbish. So I have to buy quality ingredients, but unfortunately they didn't always get used in time. I simply forgot about them, or didn't feel like cooking them because it was too much hassle.

I go shopping once a week, because I hate shopping. I tried lining up the food in the fridge, organizing the pantry and following the FIFO principle (first in, first out), but somehow every week I got to the point where whatever I wanted to cook had already gone off and ended up in the bin.

As a programmer, once again I wrote what I was missing: ShelfLife scans the barcode and the expiry date, and warns me before something goes off. Things without a barcode, like bread, eggs or leftovers, I add with one tap and an estimated date.

For me the most important features were camera-based product recognition and reading the expiry date. Without them, with purely manual data entry, I think an app like this would be doomed: who has the energy, after a shopping trip, to spend another hour on admin? Camera recognition works surprisingly well. When I started development, I was afraid it would either be a huge amount of work or very hit-and-miss. My fears turned out to be unfounded: most of the time it recognizes both the product and the expiry date.

In the early days, thanks to the app, I bombarded the internet with countless "what can I cook with x and y?" questions. Then, slowly, the system settled in. I kept up the FIFO arrangement; I didn't log everything in the app precisely, but I did log the more perishable things. Mostly my shopping habits changed and adapted to my weekly routine.

Fortunately, the change in how I handle food now clearly shows in my budget too. We eat a varied, reasonably healthy diet, and much more cheaply than before. To actually prove that, I need another app of mine: [Plainly]({{ '/en/plainly/' | relative_url }}), which can show how the budget improved.

ShelfLife is free, ad-supported, works without an account, and all data stays on the phone.
