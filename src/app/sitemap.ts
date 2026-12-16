// src/app/sitemap.ts
export const dynamic = 'force-dynamic'

import type { MetadataRoute } from 'next'
import { site } from '@/lib/site'
import { work } from '@/lib/work'

export default function sitemap(): MetadataRoute.Sitemap {
    const pages = ['', '/work', '/contact', '/privacy']
    
    return [
        ...pages.map((p) => ({ url: `${site.url}${p}`, changeFrequency: 'monthly' as const })),
        ...work.map((w) => ({ url: `${site.url}/work/${w.slug}`, changeFrequency: 'monthly' as const })),
    ]
}