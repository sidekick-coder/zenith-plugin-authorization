#!/bin/bash

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/../data/storage"

mkdir -p "$ROOT"

for i in {1..100}; do
    DIR="$ROOT/folder-$((RANDOM % 10))"
    mkdir -p "$DIR"

    FILE="$DIR/file-$i.txt"

    # Random content (up to 10 KB)
    head -c $((RANDOM % 10240 + 1)) /dev/urandom > "$FILE"

    echo "created $FILE"
done
