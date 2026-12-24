#!/bin/sh
# Commits everything staged or not, with the prompt log entry it needs.
#   scripts/commit.sh <slug> "<commit subject>" < decisions.md
# SEQ=n sets the number by hand, for work done side by side in worktrees.
# Reads the "Key decisions" text from standard input, and numbers the entry after the last one.
set -e
n=${SEQ:-$(($(grep -hE '^sequence: ' prompts/*.md | awk '{print $2}' | sort -n | tail -1) + 1))}
f="prompts/$(date -u +%Y%m%d-%H%M%S)-$1.md"
{ printf -- '---\nsession: "8d977b67"\ntimestamp: "%s"\nsequence: %s\n---\n\n[Continuation of session — see sequence 1 for full chain]\n\n## Assistant\n\n## Key decisions\n\n' "$(date -u +%Y-%m-%dT%H:%M:%SZ)" "$n"; cat; } > "$f"
git add -A
git commit -q -m "$2" -m "Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_014FeBqpfA3jv6gxREpkbLT2"
git log --oneline -1
