#!/bin/sh
# Runs the same mistake in Go, Rust and Blood, and saves what each compiler
# says to out/. /exploring shows those files as they are.
# Then runs the corrected versions with their tests.
# Needs go, rustc and blood on the PATH.
set -eu
cd "$(dirname "$0")"
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
mkdir -p out

go run stop.go > out/go.txt
if rustc --edition 2024 -o "$tmp/mistake" mistake.rs 2> out/rust.txt; then echo "rust compiled the mistake" >&2; exit 1; fi
if blood run mistake.blood 2> out/blood.txt; then echo "blood compiled the mistake" >&2; exit 1; fi

rustc --edition 2024 --test -o "$tmp/fixed" fixed.rs && "$tmp/fixed"
(cd blood && blood check && blood lint && blood test && blood run)
{ blood --version | cut -d' ' -f1,2; rustc --version | cut -d' ' -f1,2; } > out/versions.txt
