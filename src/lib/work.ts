import type { ComponentType } from 'react'
import WebSM, { metadata as websm } from '@/content/work/websm.mdx'
import IntrusionDetection, { metadata as intrusion } from '@/content/work/intrusion-detection.mdx'
import AppliedResearch, { metadata as research } from '@/content/work/applied-ml-research.mdx'

export type WorkMeta = {
    title: string
    category: string
    year: number
    status: string
    summary: string
    tags: string[]
}

export type WorkEntry = WorkMeta & { slug: string; Body: ComponentType }

export const work: WorkEntry[] = [
    { slug: 'websm', ...(websm as WorkMeta), Body: WebSM },
    { slug: 'intrusion-detection', ...(intrusion as WorkMeta), Body: IntrusionDetection },
    { slug: 'applied-ml-research', ...(research as WorkMeta), Body: AppliedResearch },
]

export function getWork(slug: string) {
    return work.find((w) => w.slug === slug)
}