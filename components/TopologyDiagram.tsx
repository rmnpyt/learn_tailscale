'use client'

import { useState } from 'react'

interface Node {
  id: string
  label: string
  type: 'server' | 'client' | 'relay' | 'device'
  x: number
  y: number
}

interface Connection {
  from: string
  to: string
  label?: string
  dashed?: boolean
  color?: string
}

interface TopologyDiagramProps {
  nodes: Node[]
  connections: Connection[]
  title?: string
  activeTraffic?: { from: string; to: string } | null
}

export default function TopologyDiagram({ nodes, connections, title, activeTraffic }: TopologyDiagramProps) {
  const [hovered, setHovered] = useState<string | null>(null)

  const nodeColors: Record<string, string> = {
    server: '#5020B0',
    client: '#0ea5e9',
    relay: '#f59e0b',
    device: '#10b981',
  }

  return (
    <div className="bg-surface-50 border border-surface-200 rounded-xl p-4 my-6">
      {title && <h4 className="text-sm font-semibold text-gray-400 mb-3 text-center">{title}</h4>}
      <svg viewBox="0 0 600 300" className="w-full h-auto">
        <defs>
          {connections.map((c, i) => (
            <marker
              key={i}
              id={`arrow-${i}`}
              markerWidth="8"
              markerHeight="6"
              refX="8"
              refY="3"
              orient="auto"
            >
              <path d="M0,0 L8,3 L0,6 Z" fill={c.color || '#4a4a5a'} />
            </marker>
          ))}
        </defs>

        {connections.map((c, i) => {
          const from = nodes.find((n) => n.id === c.from)
          const to = nodes.find((n) => n.id === c.to)
          if (!from || !to) return null

          const isActive =
            activeTraffic?.from === c.from && activeTraffic?.to === c.to

          return (
            <g key={i}>
              {c.dashed ? (
                <line
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke={isActive ? '#7c1dff' : c.color || '#3a3a4a'}
                  strokeWidth={isActive ? 2.5 : 1.5}
                  strokeDasharray="6,4"
                  markerEnd={`url(#arrow-${i})`}
                  className="transition-all duration-300"
                />
              ) : (
                <line
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke={isActive ? '#7c1dff' : c.color || '#3a3a4a'}
                  strokeWidth={isActive ? 2.5 : 1.5}
                  markerEnd={`url(#arrow-${i})`}
                  className="transition-all duration-300"
                />
              )}
              {c.label && (
                <text
                  x={(from.x + to.x) / 2}
                  y={(from.y + to.y) / 2 - 8}
                  textAnchor="middle"
                  className="fill-gray-500 text-[10px]"
                >
                  {c.label}
                </text>
              )}
            </g>
          )
        })}

        {nodes.map((node) => (
          <g
            key={node.id}
            onMouseEnter={() => setHovered(node.id)}
            onMouseLeave={() => setHovered(null)}
            className="cursor-pointer"
          >
            <rect
              x={node.x - 55}
              y={node.y - 20}
              width={110}
              height={40}
              rx={8}
              fill={nodeColors[node.type]}
              fillOpacity={hovered === node.id ? 0.9 : 0.7}
              stroke={hovered === node.id ? nodeColors[node.type] : 'transparent'}
              strokeWidth={2}
              className="transition-all duration-200"
            />
            <text
              x={node.x}
              y={node.y + 4}
              textAnchor="middle"
              className="fill-white text-xs font-medium"
            >
              {node.label}
            </text>
          </g>
        ))}
      </svg>

      {hovered && (
        <div className="mt-2 text-xs text-gray-500 text-center">
          <span className="text-tailscale-300 font-medium">
            {nodes.find((n) => n.id === hovered)?.label}
          </span>
          {' — '}
          {nodes.find((n) => n.id === hovered)?.type === 'server'
            ? 'Runs Tailscale, can act as subnet router or exit node'
            : nodes.find((n) => n.id === hovered)?.type === 'client'
              ? 'Remote device connected via Tailscale'
              : nodes.find((n) => n.id === hovered)?.type === 'relay'
                ? 'DERP relay — forwards traffic when direct connection fails'
                : 'LAN device accessible through subnet routing'}
        </div>
      )}

      <div className="flex flex-wrap gap-3 mt-3 pt-3 border-t border-surface-200">
        {Object.entries(nodeColors).map(([type, color]) => (
          <div key={type} className="flex items-center gap-1.5 text-xs text-gray-500">
            <span className="w-2.5 h-2.5 rounded" style={{ backgroundColor: color }} />
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </div>
        ))}
      </div>
    </div>
  )
}

export function SubnetRoutingDiagram() {
  const nodes: Node[] = [
    { id: 'client', label: 'Remote Laptop', type: 'client', x: 100, y: 60 },
    { id: 'router', label: 'Subnet Router', type: 'server', x: 300, y: 60 },
    { id: 'lan', label: 'LAN 192.168.1.0/24', type: 'device', x: 500, y: 60 },
    { id: 'printer', label: 'Printer', type: 'device', x: 450, y: 160 },
    { id: 'nas', label: 'NAS', type: 'device', x: 550, y: 160 },
  ]

  const connections: Connection[] = [
    { from: 'client', to: 'router', label: 'Tailscale tunnel' },
    { from: 'router', to: 'lan', label: 'Subnet route', dashed: true },
    { from: 'router', to: 'printer', label: 'Forwards traffic' },
    { from: 'router', to: 'nas', label: 'Forwards traffic' },
  ]

  return <TopologyDiagram nodes={nodes} connections={connections} title="Subnet Routing Architecture" />
}

export function ConnectionLifecycleDiagram() {
  const nodes: Node[] = [
    { id: 'node-a', label: 'Node A', type: 'client', x: 150, y: 80 },
    { id: 'coord', label: 'Coordination\nServer', type: 'server', x: 300, y: 30 },
    { id: 'derp', label: 'DERP Relay', type: 'relay', x: 300, y: 200 },
    { id: 'node-b', label: 'Node B', type: 'server', x: 450, y: 80 },
  ]

  const connections: Connection[] = [
    { from: 'node-a', to: 'coord', label: 'Keys + endpoints', dashed: true, color: '#666' },
    { from: 'coord', to: 'node-b', label: 'Peer info', dashed: true, color: '#666' },
    { from: 'node-a', to: 'node-b', label: 'Direct (best)', color: '#10b981' },
    { from: 'node-a', to: 'derp', label: 'Relay (fallback)', color: '#f59e0b' },
    { from: 'derp', to: 'node-b', label: 'Relayed traffic', color: '#f59e0b' },
  ]

  return <TopologyDiagram nodes={nodes} connections={connections} title="Connection Lifecycle" />
}

export function DNSPatternDiagram() {
  const nodes: Node[] = [
    { id: 'app', label: 'Application', type: 'client', x: 100, y: 150 },
    { id: 'proxy', label: 'Tailscale DNS\nProxy :53', type: 'server', x: 300, y: 150 },
    { id: 'magic', label: 'MagicDNS\n*.ts.net', type: 'server', x: 200, y: 50 },
    { id: 'split', label: 'Split DNS\nhome.lab', type: 'server', x: 400, y: 50 },
    { id: 'upstream', label: 'Upstream DNS\n1.1.1.1', type: 'relay', x: 300, y: 250 },
  ]

  const connections: Connection[] = [
    { from: 'app', to: 'proxy', label: 'DNS query', color: '#0ea5e9' },
    { from: 'proxy', to: 'magic', label: '*.ts.net → 100.x.x.x', color: '#10b981' },
    { from: 'proxy', to: 'split', label: 'home.lab → 192.168.1.x', color: '#10b981' },
    { from: 'proxy', to: 'upstream', label: 'Everything else', color: '#f59e0b' },
  ]

  return <TopologyDiagram nodes={nodes} connections={connections} title="DNS Resolution Pattern" />
}

export function DockerSidecarDiagram() {
  const nodes: Node[] = [
    { id: 'tailscale', label: 'Tailscale\nSidecar', type: 'server', x: 150, y: 80 },
    { id: 'web', label: 'Web App\n(nginx)', type: 'client', x: 150, y: 200 },
    { id: 'db', label: 'Database\n(Postgres)', type: 'device', x: 350, y: 140 },
    { id: 'remote', label: 'Remote\nClient', type: 'client', x: 450, y: 50 },
  ]

  const connections: Connection[] = [
    { from: 'tailscale', to: 'web', label: 'network_mode: service:tailscale', dashed: true, color: '#666' },
    { from: 'tailscale', to: 'db', label: 'Same network', dashed: true, color: '#666' },
    { from: 'remote', to: 'tailscale', label: 'Tailscale tunnel', color: '#7c1dff' },
  ]

  return <TopologyDiagram nodes={nodes} connections={connections} title="Docker Sidecar Pattern" />
}
