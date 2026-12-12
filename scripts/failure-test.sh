#!/bin/sh
# scripts/failure-test.sh
set -e

echo "Running failure test script..."

# Example: toggle this to test CI failure behaviour
FAIL=0

if [ "$FAIL" -eq 1 ]; then
  echo "Intentional failure for pipeline testing"
  exit 1
fi

echo "Test passed"
exit 0
