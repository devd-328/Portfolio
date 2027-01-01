import { MetadataRoute } from 'next'
import { createClient } from '@/lib/supabase/server'
import { Database } from '@/types/supabase'

type Project = Database['public']['Tables']['projects']['Row']
type Blog = Database['public']['Tables']['blogs']['Row']

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const baseUrl = 'https://devdas-portfolio.vercel.app'
    const supabase = await createClient()

    // Fetch all projects
    const { data: projects } = await supabase
        .from('projects')
        .select('slug, created_at')

    // Fetch all published blogs
    const { data: blogs } = await supabase
        .from('blogs')
        .select('slug, created_at')
        .eq('published', true)

    const projectUrls = (projects as Project[] || []).map((project) => ({
        url: `${baseUrl}/projects/${project.slug}`,
        lastModified: new Date(project.created_at),
        changeFrequency: 'monthly' as const,
        priority: 0.7,
    }))

    const blogUrls = (blogs as Blog[] || []).map((blog) => ({
        url: `${baseUrl}/blog/${blog.slug}`,
        lastModified: new Date(blog.created_at),
        changeFrequency: 'weekly' as const,
        priority: 0.6,
    }))

    return [
        {
            url: baseUrl,
            changeFrequency: 'monthly',
            priority: 1,
        },
        {
            url: `${baseUrl}/about`,
            changeFrequency: 'monthly',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/projects`,
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/skills`,
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/community`,
            changeFrequency: 'monthly',
            priority: 0.7,
        },
        {
            url: `${baseUrl}/life`,
            changeFrequency: 'monthly',
            priority: 0.5,
        },
        {
            url: `${baseUrl}/blog`,
            changeFrequency: 'weekly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/contact`,
            changeFrequency: 'yearly',
            priority: 0.7,
        },
        ...projectUrls,
        ...blogUrls,
    ]
}
