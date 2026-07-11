import CodeBlock from '@/components/CodeBlock'

export default function CheatSheet() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="text-3xl font-bold text-white mb-2">Quick Command Reference</h1>
      <p className="text-gray-400 mb-8">One-page cheat sheet for daily Tailscale operations.</p>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-3">Installation & Auth</h2>
        <CodeBlock
          code={`# Install Tailscale
curl -fsSL https://tailscale.com/install.sh | sh

# Interactive authentication
sudo tailscale up

# Automated auth (pre-auth key)
sudo tailscale up --authkey=tskey-auth-xxxxx

# QR code for headless devices
sudo tailscale up --qr`}
          language="bash"
          title="install.sh"
        />
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-3">Status & Info</h2>
        <CodeBlock
          code={`# All nodes in the tailnet
tailscale status

# Your Tailscale IPs
tailscale ip -4
tailscale ip -6

# Check client version
tailscale version

# Connection path (direct vs DERP relay)
tailscale ping <hostname>`}
          language="bash"
          title="status"
        />
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-3">Configuration</h2>
        <CodeBlock
          code={`# Accept subnet routes
tailscale set --accept-routes=true

# Use MagicDNS
tailscale set --accept-dns=true

# Advertise local subnets
tailscale set --advertise-routes=192.168.1.0/24,172.17.0.0/16

# Become an exit node
tailscale set --advertise-exit-node

# Enable Tailscale SSH
tailscale set --ssh

# Use a specific exit node
tailscale set --exit-node=100.x.x.x

# Allow LAN access while using exit node
tailscale set --exit-node=<ip> --exit-node-allow-lan-access=true`}
          language="bash"
          title="tailscale set"
        />
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-3">DNS</h2>
        <CodeBlock
          code={`# View current DNS configuration
tailscale dns status

# Resolve a hostname through Tailscale's DNS
tailscale dns query my-server

# Full MagicDNS resolution
dig my-server.your-tailnet.ts.net`}
          language="bash"
          title="dns"
        />
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-3">Serve & Funnel</h2>
        <CodeBlock
          code={`# Internal reverse proxy (tailnet only)
tailscale serve --bg 3000

# Public reverse proxy (entire internet)
tailscale funnel --bg 3000

# Serve a specific path
tailscale serve --bg --set-path=/api 8080

# Serve TCP (e.g., RDP)
tailscale serve --tcp=3389 tcp://localhost:3389

# View current config
tailscale serve status

# Stop serving
tailscale serve --https=443 off`}
          language="bash"
          title="serve/funnel"
        />
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-3">Debugging</h2>
        <CodeBlock
          code={`# Route table (advertised vs approved vs active)
tailscale debug routes

# Full topology dump
tailscale debug netmap > netmap.json

# DERP relay map
tailscale debug derp-map

# Raw WireGuard config
wg show tailscale0
wg show tailscale0 allowed-ips

# Kernel routing for tailscale interface
ip route show dev tailscale0

# Daemon logs (Linux)
journalctl -u tailscaled -n 50 -f

# Generate support bundle
tailscale bugreport`}
          language="bash"
          title="debug"
        />
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-3">Docker Sidecar</h2>
        <CodeBlock
          code={`services:
  tailscale:
    image: tailscale/tailscale:latest
    hostname: my-container
    environment:
      - TS_AUTHKEY=tskey-auth-xxxxx
      - TS_STATE_DIR=/var/lib/tailscale
    volumes:
      - tailscale-state:/var/lib/tailscale
      - /dev/net/tun:/dev/net/tun
    cap_add:
      - NET_ADMIN
      - NET_RAW
    restart: unless-stopped

  web-app:
    image: nginx:alpine
    network_mode: service:tailscale
    depends_on:
      - tailscale

volumes:
  tailscale-state:`}
          language="yaml"
          title="docker-compose.yml"
        />
      </section>
    </div>
  )
}
