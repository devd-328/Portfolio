---
title: I turned my portfolio into a street you can walk
slug: portfolio-street-you-can-walk
excerpt: Every shop on the street is something I built. Here is how it works, from live weather to a postcard you can share, and what I fixed after measuring it.
cover: /og-street.png
tags: Next.js, Supabase, Pixel art, Portfolio
status: written by Claude from what was built, waiting for Dev's review
---

Most developer portfolios look the same: a big headline, a grid of project cards, a contact form. Mine did too. It listed my work, but it didn't say anything about me.

So I rebuilt it as a street. You start in Umerkot, where I went to school, and walk towards Karachi, where I study computer science. Every shop on the way is a project I built and you can open: a restaurant you can order from, a coffee shop, a cinema for friends who live far apart. The street ends at a campfire, which is where the contact form lives.

## The street is pixel art drawn by code

I didn't draw the street by hand. Small Python scripts draw every building, tree and dog, then save them as images. One pixel of art is three pixels on screen, which keeps everything sharp and in the same style.

You walk with the arrow keys, by tapping the street, or with the buttons underneath. Night falls as you walk towards the campfire. There are five street dogs along the way. I don't have a dog of my own, so I say hello to every one I meet, and on the street you can pet them too.

## It changes depending on who is visiting

I wanted the street to feel alive, so a few things depend on you:

- **Weather.** Vercel already knows a visitor's rough location from their connection, so there is no "allow location" popup. The site asks Open-Meteo, a free weather service, for the weather there. Visitors within about 10 km share one cached answer for 15 minutes, so it stays fast and cheap. If it's raining where you are, it rains on the street.
- **Seasons.** Winter brings string lights, spring brings petals, summer has butterflies and autumn drops leaves. If you visit from the southern hemisphere, the seasons flip.
- **Time.** If it's evening on your clock, the street starts at night.

## Small things for curious people

Some of my favourite parts are hidden:

- A street passport with seven stamps to collect, for things like walking the whole street, meeting every dog or finding the cat.
- An anime corner with my top eight shows, plus five nods only fans will spot. They are drawn as everyday objects, like a black notebook on a bench, not as anyone's characters, because those belong to the studios.
- A food cart that only comes out at night. Good day, bad day, deadline day: it ends at KFC.

## A postcard you can share

There's a "Take a postcard" button. It turns the street, exactly as you see it right now, into a 1200 by 630 image with the date and your weather on a stamp. You can download it, or share it from your phone.

I didn't want to add a screenshot library for this. The postcard is drawn on a canvas from the page's own pictures and colours, so it stays pixel-sharp and the site doesn't get heavier. The code that draws it only loads when you tap the button.

## The fun can't get in the way

This is still a portfolio, and most people who open it have a job to fill and not much time. So right under the headline there's a button called "The 30-second version". It shows who I am, three projects and my resume, without walking anywhere.

I also checked the site the way a keyboard or screen reader user would. Someone pressing Tab had to pass 16 dogs, signs and hidden objects before reaching that button. Now it's the first thing after the menu.

## What measuring it taught me

I ran Google's Lighthouse on the live site. Accessibility, best practices and SEO all scored 100. Speed on a phone scored 65, which surprised me.

The cause was my own night mode. At night, the street only turned dark after all the JavaScript had loaded, so phones showed the day sky first and the night sky arrived late. Now a tiny script decides it's night before the page appears and starts downloading the night pictures straight away. I also stopped loading things the public pages never use, like the pop-up notifications that only my admin pages need.

The other lesson was about safety. The site has an admin area where I add projects and blog posts. While checking it, I found that the database would accept changes from any signed-in account, not just mine. Sign-ups were already off, but I rewrote the rules anyway so only my account can change anything. Visitors can still read everything and leave a note on the guestbook wall.

## Built with

Next.js, React, TypeScript and Tailwind CSS, with Supabase for the database and Vercel for hosting.

If you're hiring, or have something you want built, come and sit by the fire. [The contact form is at the end of the street](/contact).
