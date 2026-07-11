import fs from 'fs'
import path from 'path'

export interface ChapterMeta {
  slug: string
  title: string
  order: number
}

export interface PhaseMeta {
  id: string
  title: string
  subtitle: string
  order: number
  color: string
  chapters: ChapterMeta[]
}

export function getPhaseId(phaseNum: number): string {
  return `phase-${phaseNum}`
}

export function phases(): PhaseMeta[] {
  return [
    {
      id: 'phase-0',
      title: 'Networking Foundations',
      subtitle: 'What you need to know before Tailscale',
      order: 0,
      color: '#7c1dff',
      chapters: [
        { slug: 'what-is-a-network', title: 'What Is a Network?', order: 0 },
        { slug: 'subnets-cidr', title: 'Subnets & CIDR Notation', order: 1 },
        { slug: 'nat-ports', title: 'NAT, Ports & Firewalls', order: 2 },
        { slug: 'vpn-concepts', title: 'VPN Concepts', order: 3 },
        { slug: 'wireguard-primer', title: 'WireGuard Primer', order: 4 },
      ],
    },
    {
      id: 'phase-1',
      title: 'Tailscale Architecture & Setup',
      subtitle: 'How Tailscale works and getting started',
      order: 1,
      color: '#5020B0',
      chapters: [
        { slug: 'architecture', title: 'The Tailscale Architecture', order: 0 },
        { slug: 'tailscale-ips', title: 'Tailscale IP Addresses', order: 1 },
        { slug: 'connection-lifecycle', title: 'The Connection Lifecycle', order: 2 },
        { slug: 'install-setup', title: 'Install & Authentication', order: 3 },
        { slug: 'auth-keys', title: 'Auth Keys & Key Expiry', order: 4 },
      ],
    },
    {
      id: 'phase-2',
      title: 'Subnet Routing & Exit Nodes',
      subtitle: 'Extending your network beyond Tailscale nodes',
      order: 2,
      color: '#0ea5e9',
      chapters: [
      { slug: 'subnet-problem', title: 'What Problem Does Subnet Routing Solve?', order: 0 },
        { slug: 'subnet-setup', title: 'Setting Up a Subnet Router', order: 1 },
        { slug: 'client-config', title: 'Client Configuration & AllowedIPs', order: 2 },
        { slug: 'advanced-routing', title: 'Multiple & Overlapping Subnets', order: 3 },
        { slug: 'high-availability', title: 'High Availability for Subnet Routers', order: 4 },
        { slug: 'site-to-site', title: 'Site-to-Site Networking', order: 5 },
        { slug: 'exit-nodes', title: 'Exit Nodes', order: 6 },
      ],
    },
    {
      id: 'phase-3',
      title: 'DNS in Tailscale',
      subtitle: 'MagicDNS, Split DNS, and everything in between',
      order: 3,
      color: '#10b981',
      chapters: [
        { slug: 'how-dns-works', title: 'How Tailscale DNS Works', order: 0 },
        { slug: 'magicdns', title: 'MagicDNS', order: 1 },
        { slug: 'global-nameservers', title: 'Global Nameservers', order: 2 },
        { slug: 'split-dns', title: 'Split DNS', order: 3 },
        { slug: 'search-domains', title: 'Search Domains', order: 4 },
        { slug: 'dns-advanced', title: 'DNS + Subnets + Exit Nodes', order: 5 },
        { slug: 'debugging-dns', title: 'Debugging DNS', order: 6 },
      ],
    },
    {
      id: 'phase-4',
      title: 'Access Control',
      subtitle: 'ACLs, Grants, and Tags',
      order: 4,
      color: '#f59e0b',
      chapters: [
        { slug: 'security-model', title: 'The Security Model', order: 0 },
        { slug: 'acls', title: 'ACLs — The Legacy Syntax', order: 1 },
        { slug: 'grants', title: 'Grants — The Modern Syntax', order: 2 },
        { slug: 'tags', title: 'Tags — Device Identity', order: 3 },
        { slug: 'testing-acls', title: 'Testing ACLs & Grants', order: 4 },
      ],
    },
    {
      id: 'phase-5',
      title: 'Advanced Features',
      subtitle: 'SSH, Docker, Serve, Funnel & Headscale',
      order: 5,
      color: '#ef4444',
      chapters: [
        { slug: 'tailscale-ssh', title: 'Tailscale SSH', order: 0 },
        { slug: 'docker-tailscale', title: 'Docker + Tailscale', order: 1 },
        { slug: 'tailscale-serve', title: 'Tailscale Serve', order: 2 },
        { slug: 'tailscale-funnel', title: 'Tailscale Funnel', order: 3 },
        { slug: 'headscale', title: 'Headscale (Self-Hosted)', order: 4 },
      ],
    },
    {
      id: 'phase-6',
      title: 'Troubleshooting & Reference',
      subtitle: 'Diagnose issues and keep production running',
      order: 6,
      color: '#8b5cf6',
      chapters: [
        { slug: 'diagnostic-commands', title: 'Essential Diagnostic Commands', order: 0 },
        { slug: 'common-problems', title: 'Common Problems & Solutions', order: 1 },
        { slug: 'production-checklist', title: 'Production Checklist', order: 2 },
      ],
    },
  ]
}

export function getPhaseBySlug(slug: string): PhaseMeta | undefined {
  return phases().find((p) => p.id === slug)
}

export function getChapter(phaseId: string, chapterSlug: string): ChapterMeta | undefined {
  const phase = getPhaseBySlug(phaseId)
  return phase?.chapters.find((c) => c.slug === chapterSlug)
}

export function getAdjacentChapters(
  phaseId: string,
  chapterSlug: string
): { prev: ChapterMeta | null; next: ChapterMeta | null } {
  const allPhases = phases()
  const currentPhaseIdx = allPhases.findIndex((p) => p.id === phaseId)
  const currentPhase = allPhases[currentPhaseIdx]
  const chIdx = currentPhase.chapters.findIndex((c) => c.slug === chapterSlug)

  const prev =
    chIdx > 0
      ? currentPhase.chapters[chIdx - 1]
      : currentPhaseIdx > 0
        ? allPhases[currentPhaseIdx - 1].chapters.at(-1) ?? null
        : null

  const next =
    chIdx < currentPhase.chapters.length - 1
      ? currentPhase.chapters[chIdx + 1]
      : currentPhaseIdx < allPhases.length - 1
        ? allPhases[currentPhaseIdx + 1].chapters[0]
        : null

  return { prev, next }
}

export function getMDXPath(phaseId: string, slug: string): string {
  return path.join(process.cwd(), 'content', phaseId, `${slug}.mdx`)
}

export function getAllContentSlugs() {
  const slugs: { phaseId: string; slug: string }[] = []
  for (const phase of phases()) {
    for (const chapter of phase.chapters) {
      slugs.push({ phaseId: phase.id, slug: chapter.slug })
    }
  }
  return slugs
}
