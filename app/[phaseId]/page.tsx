import PhasePage from '@/components/PhasePage'

export function generateStaticParams() {
  const { phases } = require('@/lib/content')
  return phases().map((p: any) => ({ phaseId: p.id }))
}

export default function Page({ params }: { params: { phaseId: string } }) {
  return <PhasePage phaseId={params.phaseId} />
}
