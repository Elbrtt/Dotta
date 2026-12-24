#!/bin/bash

for i in 1 2 3; do
  curl -s -o /dev/null http://example.com
  curl -s -o /dev/null https://example.com
  curl -s -o /dev/null https://github.com
  curl -s -o /dev/null -A "nids-lab-tool/1.0" http://example.com
  dig +short lab-test.top > /dev/null
  ping -c 2 1.1.1.1 > /dev/null
  sleep 5
done
echo "traffic done"
