#!/bin/bash
# Continuous health check (can be run as cron job or service)
SYSTEM_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
LOG="${SYSTEM_ROOT}/.seal-health.log"

echo "[$(date -u +'%Y-%m-%dT%H:%M:%S.%3NZ')] Health check running..." >> "${LOG}"

# Check git
if ! git -C "${SYSTEM_ROOT}" status > /dev/null 2>&1; then
    echo "[$(date -u +'%Y-%m-%dT%H:%M:%S.%3NZ')] ERROR: Git corrupted" >> "${LOG}"
    exit 1
fi

# Check sealed directives
if [[ ! -f "${SYSTEM_ROOT}/SEALED-DIRECTIVES.md" ]]; then
    echo "[$(date -u +'%Y-%m-%dT%H:%M:%S.%3NZ')] ERROR: Directives missing" >> "${LOG}"
    exit 1
fi

echo "[$(date -u +'%Y-%m-%dT%H:%M:%S.%3NZ')] PASS: System healthy" >> "${LOG}"
exit 0
