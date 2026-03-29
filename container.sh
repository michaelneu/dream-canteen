#!/bin/bash

exec podman run --rm -it -v $(pwd):/app -w /app node:alpine /bin/sh
