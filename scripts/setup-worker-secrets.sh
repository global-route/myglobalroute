#!/bin/bash
# Setup script for Cloudflare Worker secrets
# Usage: ./scripts/setup-worker-secrets.sh

set -e

cd "$(dirname "$0")/.."

echo "🔐 Setting up Cloudflare Worker secrets..."

# Check if RESEND_API_KEY is set
if [ -z "$RESEND_API_KEY" ]; then
  echo "❌ RESEND_API_KEY environment variable not set"
  echo "Set it with: export RESEND_API_KEY='your_api_key_here'"
  exit 1
fi

if [ -z "$LEADS_FROM_EMAIL" ]; then
  echo "❌ LEADS_FROM_EMAIL environment variable not set"
  echo "Set it with: export LEADS_FROM_EMAIL='leads@mypathway2global.org.uk'"
  exit 1
fi

# Set secrets via wrangler
echo "Setting RESEND_API_KEY..."
echo "$RESEND_API_KEY" | npx wrangler secret put RESEND_API_KEY --config wrangler-leads.jsonc

echo "Setting LEADS_FROM_EMAIL..."
echo "$LEADS_FROM_EMAIL" | npx wrangler secret put LEADS_FROM_EMAIL --config wrangler-leads.jsonc

# Verify
echo ""
echo "✅ Verifying secrets..."
npx wrangler secret list --config wrangler-leads.jsonc

echo ""
echo "✅ Secrets configured successfully!"
echo "Next: Deploy the worker with: npx wrangler deploy workers/agent-lead.js --config wrangler-leads.jsonc"
