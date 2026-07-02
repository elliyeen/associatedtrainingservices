#!/usr/bin/env bash
# install-agents.sh
# Drop the complete Itqān 12-agent team into any project.
# Usage: ./install-agents.sh [target-directory]
# Default target: current directory

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TARGET="${1:-$(pwd)}"
AGENTS_SRC="$SCRIPT_DIR"
AGENTS_DST="$TARGET/agents"

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  Itqān Agent Team — Installer"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  Source:  $AGENTS_SRC"
echo "  Target:  $AGENTS_DST"
echo ""

# Confirm
read -p "Install 12-agent team to $TARGET? [y/N] " confirm
if [[ "$confirm" != "y" && "$confirm" != "Y" ]]; then
  echo "Aborted."
  exit 0
fi

# Create agents dir
mkdir -p "$AGENTS_DST"

# Copy all agent files
AGENTS=(ARCH SAGE PLAN GROW COPY DATA MAKE TEST INFRA WATCH CLOCK LOG)
for agent in "${AGENTS[@]}"; do
  cp "$AGENTS_SRC/${agent}.md" "$AGENTS_DST/${agent}.md"
  echo "  ✓  $agent.md"
done

# Copy master CLAUDE.md
cp "$AGENTS_SRC/CLAUDE.md" "$AGENTS_DST/CLAUDE.md"
echo "  ✓  CLAUDE.md (agent registry)"

# Check if project root already has a CLAUDE.md
if [[ -f "$TARGET/CLAUDE.md" ]]; then
  echo ""
  echo "  ⚠  CLAUDE.md already exists at project root."
  echo "     Add this line to register the agent team:"
  echo ""
  echo "     ## Agent Team"
  echo "     See agents/CLAUDE.md for the full 12-agent registry."
  echo "     Invoke agents by prefixing tasks: ARCH: / MAKE: / WATCH:"
else
  # Create a minimal project root CLAUDE.md
  cat > "$TARGET/CLAUDE.md" << 'EOF'
# Project — CLAUDE.md

## Agent Team
The full 12-agent Itqān team is registered in `agents/CLAUDE.md`.

Invoke agents by prefixing any task:
```
ARCH: [architectural question or decision]
MAKE: [build or scaffold task]
PLAN: [prioritisation or sprint planning]
SAGE: [market intelligence request]
WATCH: [monitoring or alert setup]
LOG:  [archive or retrieve from PKB]
```

## Stack
See `agents/CLAUDE.md` → Stack Contract for the full registry.

## Key commands
```bash
# Add project-specific commands here
```
EOF
  echo "  ✓  CLAUDE.md (project root — minimal template)"
fi

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  Installation complete."
echo ""
echo "  12 agents ready:"
echo "  Strategy:       ARCH · SAGE · PLAN"
echo "  Product/Growth: GROW · COPY · DATA"
echo "  Engineering:    MAKE · TEST · INFRA"
echo "  Operations:     WATCH · CLOCK · LOG"
echo ""
echo "  Start with: ARCH: review the stack for this project"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
