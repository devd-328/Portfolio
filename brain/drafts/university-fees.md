---
title: I looked up the fees of 283 Pakistani universities
slug: university-fees-pakistan
excerpt: Fewer than half publish a fee you can use. Here is what the rest of the data says, and where to look if you are on a budget.
cover: /projects/scholarship-fee-tracker.jpg
status: waiting for Dev's review
---

If you are choosing a university in Pakistan, two questions come up early. What will it cost, and can I get a scholarship? Both are harder to answer than they should be. Every university publishes its fees in its own way, often as a PDF notice that changes each semester.

For a data science course, I collected fees and scholarships for 283 universities and put them in one table. **[DEV: add one or two sentences on why you picked this. Did you or a friend struggle with fees?]**

## Most universities don't give you a clear number

I could work out a yearly fee for only 124 of the 283. For 31 of them, I found nothing useful online at all.

Where a fee was published, it might be per semester, per credit hour or per year. "Rs. 45,000 per semester" is easy for a person to read and awkward for a program, so a lot of the work was turning sentences into numbers. That also means the yearly fees below are my estimates. They come from notices for different sessions, so check the university's own website before you decide anything.

**[DEV: add one short story here. What was the hardest fee notice to make sense of? No need to name the university.]**

## Private costs about three times as much

A public university costs PKR 109,075 a year on average. A private one costs PKR 323,366.

A few very expensive universities pull those averages up, so I also looked at the middle of each group. The gap stays: PKR 80,050 for public and PKR 251,000 for private.

The full range runs from PKR 20,000 to PKR 1,700,000 a year.

## Where you study changes the price

These are the average yearly fees by region:

- Islamabad: PKR 246,266
- Sindh: PKR 194,521
- Punjab: PKR 184,143
- Balochistan: PKR 38,408

Balochistan has only 12 universities in my data, so treat its figure with some care.

Among the universities with a published fee, the cheapest were Lasbela University of Agriculture, Water and Marine Sciences and the University of Gwadar, at PKR 20,000 each. The Universities of Karachi and Swat came in at PKR 25,410.

## Cheaper universities also mention more scholarships

Of the 283 universities, 168 mention at least one scholarship. Merit and need-based awards are the most common, and 141 universities mention each of them. HEC schemes come next with 120, then sports with 109.

Some groups get much less. I found scholarships for women at 62 universities, for students with disabilities at 43, and for orphans at 28.

On average, public universities list about three types of scholarship and private ones about two. So the cheaper option often comes with more help as well.

## Guessing the missing fees

That left 159 universities without a fee. I trained a model to guess whether each one is low, medium or high cost, using its province, whether it is public or private, and how many types of scholarship it lists.

The best model, a random forest, was right 76% of the time on universities it had not seen. That sounds good, but the test had only about 25 universities in it, so I would not lean on that number. Every guess in the data is marked as predicted, so nobody mistakes it for a real fee.

## If you are applying now

- Look at public universities first. They cost less on average and list more types of aid.
- Ask about need-based aid as well as merit.
- Confirm the fee with the university, and ask if it is per semester or per year.

Next, I want to turn this into a web page where you can search by province, budget and scholarship. Until then, the data, charts and paper are [on GitHub](https://github.com/devd-328/scholarship-fee-tracker).
