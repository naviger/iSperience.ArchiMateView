#!/bin/bash
set -e

# Kill any process running on port 5138
if lsof -i :5138 -t >/dev/null; then
	echo "Killing process on port 5138..."
	lsof -i :5138 -t | xargs kill -9
fi

# Build UIComponents dependency
cd ../iSperience.UIComponents
pnpm install
pnpm build

# Return to main project and build demo-ui
cd ../iSperience.ArchiMateView
pnpm install
pnpm --filter demo-ui... build

# Start demo-ui on port 5138 as a background process from within demo-ui directory
cd demo-ui
nohup pnpm exec vite --port 5138 > demo-ui-server.log 2>&1 &
echo "Demo UI server started on port 5138. Logs: demo-ui/demo-ui-server.log"
