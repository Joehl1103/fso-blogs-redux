#!/usr/bin/env node
// Compare each git-tracked path with the name stored on disk.
// macOS keeps a different case than the index, and Linux CI uses the index.

const { execFileSync } = require("node:child_process")
const fs = require("node:fs")
const path = require("node:path")

const root = execFileSync("git", ["rev-parse", "--show-toplevel"], {
    encoding: "utf8",
}).trim()

const tracked = execFileSync("git", ["ls-files", "-z"], {
    cwd: root,
    encoding: "utf8",
}).split("\0").filter(Boolean)

const mismatches = []

for (const rel of tracked) {
    const onDisk = diskPath(root, rel)
    if (onDisk && onDisk !== rel) {
        mismatches.push({ tracked: rel, onDisk })
    }
}

if (mismatches.length === 0) {
    process.exit(0)
}

for (const item of mismatches) {
    console.error(`case differs:\n  tracked ${item.tracked}\n  disk    ${item.onDisk}`)
}

process.exit(1)

function diskPath(rootDir, rel) {
    let current = rootDir
    const actual = []

    for (const part of rel.split("/")) {
        let names
        try {
            names = fs.readdirSync(current)
        } catch {
            return null
        }

        let chosen = names.find((name) => name === part)
        if (!chosen) {
            const folded = names.filter((name) => name.toLowerCase() === part.toLowerCase())
            if (folded.length !== 1) {
                return null
            }
            chosen = folded[0]
        }

        actual.push(chosen)
        current = path.join(current, chosen)
    }

    return actual.join("/")
}
