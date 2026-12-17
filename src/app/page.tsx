import { Street, Projects, About, Community, Dogs, Campfire } from "@/components/shared";
import { createClient } from "@/lib/supabase/server";
import { Database } from "@/types/supabase";

type SiteSettings = Database["public"]["Tables"]["site_settings"]["Row"];

export const revalidate = 60; // Revalidate every minute instead of every hour

export default async function Home() {
  const supabase = await createClient();
  const { data } = await supabase.from("site_settings").select("*").single();
  const settings = data as SiteSettings | null;

  return (
    <>
      <Street
        photoUrl={settings?.hero_image_url || "/My-Professional-Pic.jpeg"}
        resumeUrl={settings?.resume_url || "/Dev_Das_Resume.pdf"}
      />
      <Projects />
      <About photoUrl={settings?.about_image_url} />
      <Community />
      <Dogs />
      <Campfire email={settings?.email} linkedinUrl={settings?.linkedin_url} githubUrl={settings?.github_url} />
    </>
  );
}
