import { Suspense } from "react";
import { Street, Projects, About, Community, Dogs, Guestbook, Campfire } from "@/components/shared";
import { approvedNotes } from "@/lib/guestbook";
import { latestRepo } from "@/lib/github";
import { createClient } from "@/lib/supabase/server";
import { Database } from "@/types/supabase";

type SiteSettings = Database["public"]["Tables"]["site_settings"]["Row"];

export const revalidate = 60; // Revalidate every minute instead of every hour

// Each band is as tall as its real section (mobile, tablet, desktop), so a reload restores to the right spot instead of the footer
const BANDS = [
  "bg-road h-[1378px] md:h-[1072px] lg:h-[1035px]",
  "bg-sand h-[2947px] md:h-[2156px] lg:h-[1837px]",
  "bg-marigold h-[1441px] md:h-[1139px] lg:h-[719px]",
  "bg-sunset h-[1409px] md:h-[1214px] lg:h-[967px]",
  "bg-meadow h-[1004px] md:h-[930px] lg:h-[506px]",
  "bg-road h-[879px] md:h-[798px] lg:h-[749px]",
  "bg-night h-[674px] md:h-[529px] lg:h-[544px]",
];

function HomeSkeleton() {
  return (
    <div role="status">
      <span className="sr-only">Loading</span>
      {BANDS.map((band, i) => (
        <div key={i} className={`${band} py-24`}>
          <div className="mx-auto max-w-6xl space-y-6 px-6 motion-safe:animate-pulse">
            <div className="h-10 w-2/3 max-w-md bg-black/10" />
            <div className="h-4 w-full max-w-xl bg-black/10" />
            <div className="h-64 w-full bg-black/10" />
          </div>
        </div>
      ))}
    </div>
  );
}

async function HomeContent() {
  const supabase = await createClient();
  const { data } = await supabase.from("site_settings").select("*").single();
  const settings = data as SiteSettings | null;
  const [building, notes] = await Promise.all([latestRepo(), approvedNotes()]);

  return (
    <>
      <Street
        photoUrl={settings?.hero_image_url || "/dev-das.jpeg"}
        resumeUrl={settings?.resume_url || "/Dev_Das_Resume.pdf"}
        building={building}
      />
      <Projects />
      <About photoUrl={settings?.about_image_url} />
      <Community />
      <Dogs />
      <Guestbook notes={notes} />
      <Campfire email={settings?.email} linkedinUrl={settings?.linkedin_url} githubUrl={settings?.github_url} />
    </>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<HomeSkeleton />}>
      <HomeContent />
    </Suspense>
  );
}
