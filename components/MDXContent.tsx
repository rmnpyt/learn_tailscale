import fs from 'fs'
import { compileMDX } from 'next-mdx-remote/rsc'
import remarkGfm from 'remark-gfm'
import Quiz from '@/components/Quiz'
import CodeBlock from '@/components/CodeBlock'
import {
  SubnetRoutingDiagram,
  ConnectionLifecycleDiagram,
  DNSPatternDiagram,
  DockerSidecarDiagram,
} from '@/components/TopologyDiagram'
import { getMDXPath } from '@/lib/content'

const components = {
  Quiz,
  CodeBlock,
  SubnetRoutingDiagram,
  ConnectionLifecycleDiagram,
  DNSPatternDiagram,
  DockerSidecarDiagram,
  pre: (props: any) => <>{props.children}</>,
  code: (props: any) => {
    const { children, className } = props
    const language = className?.replace('language-', '') || ''
    return <CodeBlock code={String(children).trim()} language={language} />
  },
}

interface MDXContentProps {
  phaseId: string
  slug: string
}

export default async function MDXContent({ phaseId, slug }: MDXContentProps) {
  const filePath = getMDXPath(phaseId, slug)

  let source: string
  try {
    source = fs.readFileSync(filePath, 'utf-8')
  } catch {
    return (
      <div className="bg-red-950/30 border border-red-800 rounded-xl p-4 text-red-300">
        Content not found: {phaseId}/{slug}.mdx
      </div>
    )
  }

  const { content } = await compileMDX({
    source,
    components,
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm],
      },
    },
  })

  return <>{content}</>
}
