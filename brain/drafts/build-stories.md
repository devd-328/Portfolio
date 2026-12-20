# Build stories (not published)

Drafted 2026-12-20 from each project's GitHub README and `brain/` folder. They fill the "The problem / What I built / The result" sections of each project page (the `challenge`, `solution` and `result` columns of `projects`). Plain text, no HTML.

They are not on the site yet. When they are, bring back the street's "How I built it" button: see the `shortcut:` comment in `src/components/shared/Street.tsx`.

## Al Lateef Shinwari (`al-lateef-shinwari`)

**The problem.** A karahi restaurant in Gulshan-e-Iqbal, Karachi took orders by phone and WhatsApp. Customers had no menu with prices online and no way to see where their food was. The owner also wanted to change dishes and prices without calling a developer.

**What I built.** A Next.js site with the full printed menu, a cart and a cash-on-delivery checkout. Each order is saved in Supabase, sent to the restaurant on WhatsApp, and gives the customer a private link to follow it from received to cooking, on the way and delivered. Staff sign in to an order board, a menu editor and a monthly sales report. I first built a 3D karahi for the top of the page, but on a slow phone it took about 15 seconds to appear. The owner asked to remove it, so the page now uses light CSS depth instead.

**The result.** The site is live. Orders still arrive on WhatsApp, so staff didn't have to change how they work, and every order is also stored for the monthly report. Automated tests place an order against a test database before each release.

## Mamasako (`mamasako`)

**The problem.** Mamasako is a Karachi coffee shop that gives a free cookie with every coffee. Its menu lived on a WordPress site, and orders only existed as WhatsApp chats.

**What I built.** I rebuilt it in Next.js with all 57 menu items in Supabase. The cart adds the free cookies and writes the WhatsApp message to the shop for the customer. Before WhatsApp opens, the order is saved by a database function that looks up the prices itself, so an edited request can't lower the total. If saving fails, WhatsApp still opens, so no order is lost. Staff get a dashboard where orders appear live and the menu can be edited. Sign-ups are off, and only staff on the list can change anything. The site also keeps its own copy of the menu, so it keeps working if the database is down.

**The result.** The shop takes orders the same way as before, but every order is now recorded, and a menu change shows on the site as soon as staff save it.

## CouchSync (`couchsync`)

**The problem.** Watching a film with someone in another city usually means counting "3, 2, 1, play" on a call and drifting apart a few minutes later. Most watch-party tools need an extension, an account, or send the video through their own servers.

**What I built.** A browser app where two people open the same room link. The host's player sends its position every 1.5 seconds over Supabase Realtime. The other player only jumps to it when it's more than 1.5 seconds off, so small gaps don't cause constant skipping. Video and voice go straight between the two browsers over WebRTC. You can watch YouTube, share your screen, or play a file from your own computer without uploading it. When the other person talks, the film gets about a third quieter so you can hear them.

**The result.** It needs no accounts, stores nothing, and no server carries the video, so a room costs almost nothing to run.

## Strydex Robotics (`strydex-robotics`)

**The problem.** Strydex makes STRYDER-R, a hip and knee exoskeleton that helps people walk again during rehabilitation. The founder wanted a site where patients, clinics and investors each understand within seconds what the device does and what to do next.

**What I built.** I started with a review of the old site and a static mockup, and the founder approved each design before I wrote any code. The homepage is built in Next.js. It has a gait-analysis readout at the top and a 3D walking exoskeleton that only loads when you scroll to it; I built it from simple shapes because no product model exists yet. There's also a revenue calculator for clinics, and a menu bar that shows which section you're in. Because it's a medical site, it makes no clinical claims without a source, labels example figures as examples, and tones down motion for visitors who have reduced motion turned on.

**The result.** The founder approved the homepage and the menu bar. The homepage is built and checked on desktop and phone, and the inner pages come next.
