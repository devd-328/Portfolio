-- Adds 16 projects to the portfolio. Run it once in the Supabase SQL editor.
--
-- Safe to run again: a project whose slug already exists is skipped.
-- It does not change or delete the projects that are already there.
-- Pictures are left empty here. The site uses public/projects/ until one is uploaded in admin.
-- Note: the live site reads this table too, so these projects appear there straight away.

begin;

insert into public.projects (
    title, slug, category, created_at, short_description, full_description, technologies, live_url, github_url,
    challenge, solution, result, image_url, gallery_urls, featured, year, duration, role
)
select
    v.title, v.slug, v.category, v.created_at, v.short_description, v.full_description, v.technologies,
    v.live_url, v.github_url,
    '', '', '', '', '{}'::text[], false, to_char(v.created_at, 'YYYY'), '', 'Developer'
from (values
    (
        'Scholarship and Fee Tracker', 'scholarship-fee-tracker', 'Data', '2026-12-13'::timestamptz,
        'Fees and scholarships at 283 Pakistani universities, cleaned, compared and put in a dashboard.',
        '<p>I collected fees and scholarship details for 283 Pakistani universities, so students can find one that fits their budget. Most of it sat in fee notices and on separate websites.</p><ul><li>Cleans messy fee text into yearly amounts and groups universities into low, medium and high cost</li><li>Predicts the cost group where no fee is published. The best model, a random forest, was right on 76% of the test data</li><li>A four-page Power BI dashboard, including a page that helps students find a match</li><li>Written up as a research paper in IEEE format</li></ul>',
        array['Python', 'pandas', 'scikit-learn', 'Power BI', 'Google Colab'],
        null,
        'https://github.com/devd-328/scholarship-fee-tracker'
    ),
    (
        'Strydex Robotics', 'strydex-robotics', 'Web App', '2026-12-04'::timestamptz,
        'Website for a Pakistani robotics startup that builds walking-assist devices for rehabilitation.',
        '<p>Strydex builds powered lower-limb exoskeletons that help patients walk again. The site explains the product to patients and clinics, with interactive 3D.</p>',
        array['Next.js', 'React', 'Three.js', 'React Three Fiber', 'Motion'],
        'https://strydex-rose.vercel.app',
        'https://github.com/devd-328/strydex-robotics'
    ),
    (
        'Mamasako', 'mamasako', 'Web App', '2026-11-29'::timestamptz,
        'A Karachi coffee shop site with WhatsApp orders and a live dashboard for staff.',
        '<p>Customers browse the menu and send their order through WhatsApp. Staff work from a dashboard.</p><ul><li>Staff can change the menu themselves</li><li>Orders show up on the dashboard live</li></ul>',
        array['Next.js', 'React', 'TypeScript', 'Supabase', 'Tailwind CSS', 'GSAP'],
        'https://mamasakocafe.vercel.app',
        'https://github.com/devd-328/mamasako_cafe'
    ),
    (
        'Al Lateef Shinwari', 'al-lateef-shinwari', 'Web App', '2026-11-18'::timestamptz,
        'A restaurant website you can order from, with live order tracking.',
        '<p>Customers order online and pay cash on delivery. The order is saved and sent to the restaurant on WhatsApp, and the customer gets a link to follow it.</p><ul><li>Order tracking from received to cooking, on the way and delivered</li><li>An order board for staff</li><li>A menu editor for dishes, prices, photos and availability</li><li>A monthly report with daily sales and best sellers</li></ul>',
        array['Next.js', 'React', 'TypeScript', 'Supabase', 'Tailwind CSS', 'GSAP', 'Playwright'],
        'https://allateefshinwari.vercel.app',
        'https://github.com/devd-328/AlLateefShinwari'
    ),
    (
        'DailyArc', 'dailyarc', 'Web App', '2026-10-06'::timestamptz,
        'Turns daily habits into quests, with XP, ranks and an anime identity card.',
        '<p>DailyArc has two halves. One turns your habits into daily and weekly quests. The other makes a card from your public AniList profile that shows what kind of anime watcher you are.</p><ul><li>Quests raise five stats and take you from rank E to S</li><li>Streaks, with a reminder before the daily reset</li><li>Cards you can save or share with a link</li></ul>',
        array['Next.js', 'React', 'TypeScript', 'Supabase', 'Tailwind CSS', 'AniList API'],
        'https://dailyarc-livid.vercel.app',
        'https://github.com/devd-328/DailyArc'
    ),
    (
        'Multi-Agent Orchestration', 'multi-agent-orchestration', 'AI', '2026-10-04'::timestamptz,
        'An open-source system where AI agents plan a goal, research it and review the answer.',
        '<p>You give it a goal. One agent splits it into tasks, another researches them on the web, and a reviewer checks the result before you see it.</p><ul><li>Answers come with numbered sources</li><li>Works from a web page or the command line</li><li>Can run on a local model through Ollama</li></ul>',
        array['Python', 'FastAPI', 'LangGraph', 'Pydantic', 'Ollama', 'pytest'],
        null,
        'https://github.com/devd-328/Multi-agent-orchestration'
    ),
    (
        'CouchSync', 'couchsync', 'Web App', '2026-09-12'::timestamptz,
        'Watch films in sync with friends who live far away, with video calls and live chat.',
        '<p>CouchSync is a watch party that runs in the browser. Video and voice go straight from one person to the other, and nobody needs an account.</p><ul><li>Play YouTube, a shared screen or a file from your own computer</li><li>Live chat, reactions, polls and film trivia</li><li>Lowers the film when someone talks</li></ul>',
        array['Next.js', 'React', 'TypeScript', 'WebRTC', 'Supabase', 'hls.js'],
        'https://couchsync.vercel.app',
        'https://github.com/devd-328/CouchSync'
    ),
    (
        'Between Us', 'between-us', 'Web App', '2026-05-04'::timestamptz,
        'A question game for deeper and funnier conversations.',
        '<p>Between Us gives friends and couples better things to ask each other. You can browse questions alone or play with someone in a private room.</p><ul><li>Questions sorted by mood, from fun to late night</li><li>A two-player mode where you take turns</li><li>Voice calls and chat inside the room</li></ul>',
        array['Next.js', 'React', 'TypeScript', 'Firebase', 'Agora', 'Tailwind CSS'],
        'https://between-us-game-nine.vercel.app',
        'https://github.com/devd-328/Between-Us'
    ),
    (
        'Finance Dashboard', 'finance-dashboard', 'Web App', '2026-01-23'::timestamptz,
        'Income, spending and savings goals in one set of charts.',
        '<p>A personal finance dashboard for seeing where the money goes each month.</p><ul><li>Savings goals and monthly budgets by category</li><li>Warnings when budgets add up to more than the monthly limit</li><li>A list of upcoming bills</li></ul>',
        array['Next.js', 'React', 'TypeScript', 'Supabase', 'Recharts', 'Tailwind CSS'],
        null,
        'https://github.com/devd-328/Finance-Dashboard'
    ),
    (
        'ProDraft AI', 'prodraft-ai', 'AI', '2025-12-06'::timestamptz,
        'Turns rough drafts into clean emails, posts, reports and summaries.',
        '<p>You paste a rough draft and choose what it should become. It can be tried once without an account.</p><ul><li>Saves drafts and keeps a history</li><li>Downloads the result as text or PDF</li><li>Limits requests so the AI service cannot be abused</li></ul>',
        array['Next.js', 'React', 'Groq API', 'Supabase', 'Tailwind CSS'],
        'https://pro-draft-ai.vercel.app',
        'https://github.com/devd-328/ProDraft_AI'
    ),
    (
        'Streakly', 'streakly', 'Web App', '2025-12-06'::timestamptz,
        'A habit tracker with streaks and a heatmap calendar.',
        '<p>Streakly keeps your habits on your own device, so it still works without internet.</p><ul><li>Add a task by typing it the way you would say it, date included</li><li>Shows your activity in one heatmap calendar</li></ul>',
        array['React', 'TypeScript', 'Vite', 'Zustand', 'Dexie', 'Tailwind CSS'],
        'https://streakly-five.vercel.app',
        'https://github.com/devd-328/Streakly'
    ),
    (
        'StorySmith AI', 'storysmith-ai', 'AI', '2025-11-16'::timestamptz,
        'Writes book outlines, murder mysteries and game stories.',
        '<p>StorySmith is a set of writing tools for people who make up stories. It has free and paid plans.</p><ul><li>Book outlines with chapters, characters and plot</li><li>Murder mysteries with suspects, clues and a solution</li><li>Game stories with quests and characters</li><li>Monthly limits on the free plan, and subscriptions through Stripe</li></ul>',
        array['Next.js', 'React', 'Supabase', 'Groq API', 'Gemini API', 'Stripe'],
        'https://storysmithai.vercel.app',
        null
    ),
    (
        'FitNova', 'fitnova', 'AI', '2025-09-18'::timestamptz,
        'An AI coach you can ask about workouts and food.',
        '<p>FitNova gives workout and meal suggestions through a chat. I started it with Lovable, an AI app builder.</p>',
        array['React', 'TypeScript', 'Vite', 'Capacitor', 'Tailwind CSS', 'Lovable'],
        null,
        'https://github.com/devd-328/FitNova'
    ),
    (
        'Chat Application', 'chat-application', 'Web App', '2025-08-30'::timestamptz,
        'Real-time chat rooms built on Socket.IO.',
        '<p>A chat app with several rooms, where messages arrive as they are sent.</p><ul><li>Shows who is online and who is typing</li><li>Keeps the message history</li></ul>',
        array['React', 'TypeScript', 'Node.js', 'Express', 'Socket.IO', 'Supabase'],
        null,
        'https://github.com/devd-328/Chat_Application'
    ),
    (
        'Grabbly', 'grabbly', 'Web App', '2025-08-27'::timestamptz,
        'The front end of an online fashion store.',
        '<p>A shop design with sections for women, men, accessories and sale items. It is the interface only, without a checkout.</p>',
        array['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
        null,
        'https://github.com/devd-328/Grabbly_E-Commerce_Website'
    ),
    (
        'Simple Banking System', 'simple-banking-system', 'Other', '2024-03-31'::timestamptz,
        'Bank accounts in the command line, written in Java.',
        '<p>One of my first projects. It handles deposits and withdrawals for a current and a savings account, and stops you from overdrawing.</p>',
        array['Java'],
        null,
        'https://github.com/devd-328/Simple-Banking-System-in-Java'
    )
) as v (title, slug, category, created_at, short_description, full_description, technologies, live_url, github_url)
where not exists (select 1 from public.projects p where p.slug = v.slug);

commit;
