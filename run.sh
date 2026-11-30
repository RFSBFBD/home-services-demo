#!/bin/bash
cd ~/demo
(npx astro preview --port 4321 >/tmp/prev.log 2>&1 &)
sleep 3
"$@"
pkill -f "astro preview"
