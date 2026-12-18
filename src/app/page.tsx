import { Street, Projects, About, Community, Dogs, Guestbook, Campfire } from "@/components/shared";
import { approvedNotes } from "@/lib/guestbook";
import { latestRepo } from "@/lib/github";
import { createClient } from "@/lib/supabase/server";
import { Database } from "@/types/supabase";

type SiteSettings = Database["public"]["Tables"]["site_settings"]["Row"];

export const revalidate = 60; // Revalidate every minute instead of every hour

export default async function Home() {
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
