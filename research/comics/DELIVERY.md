# Harrowmere comic-page delivery checklist (owner review)

Status: **preparation only**. This note is not authority to publish or merge.

## Boundary

- Work only in `cwarloe/learning-narrative-kit`, using a **new non-default art/review branch** and, optionally, a **draft** pull request. Do not merge, change Pages or Cloudflare production, or touch any already-published private Harrowmere prototype until its owner has evaluated it.
- The repository is **public**; a pushed feature branch or draft PR makes these illustrations publicly viewable as source, even if not deployed. The coordinator has accepted an unpublished review branch as an interim delivery route; double-check this boundary before execution.
- `git` in this execution environment can read the public repo, but `gh auth status` reports no CLI login and the checkout has no credential helper. Use the installed GitHub connector with its authorized `push` permission if CLI push is unavailable.
- The 13 individual wordless pages, two character references, episode lettering/beat files, and separate accessible gallery are the intended scope. Wait for all files, QA results, and gallery checks before a source write.

## Tested file-reader strategy for GitHub binary blobs

The GitHub connector exposes `github_create_blob({ repository_full_name, content, encoding:"base64" })`, `github_create_tree`, `github_create_commit`, `github_create_branch`, and `github_create_pull_request`. A 3,149,437-byte PNG becomes 4,199,252 base64 characters. A single `exec_command` response truncates that, but the following six 800,000-character bounded reads were **tested** and reconstructed exactly 4,199,252 characters, without omissions or leaked image bytes:

```javascript
// Run INSIDE functions.exec. This snippet only READS one local file; it performs no remote write.
const cwd = "/workspace/scratch/3ddd29f5caf0/learning-narrative-kit-comics";
const rel = "docs/portland-desk/assets/comics/characters-ethan-jules-v1.png";
if (!/^[a-zA-Z0-9_./-]+$/.test(rel) || rel.includes("..")) throw Error("Unsafe path");
const sz = await tools.exec_command({cmd:`stat -c %s ${rel}`,workdir:cwd,max_output_tokens:100});
const bytes = Number(sz.output.trim());
if (!Number.isSafeInteger(bytes) || bytes < 1) throw Error("Bad file length");
const expected = Math.ceil(bytes/3)*4;
const n = Math.ceil(expected/800000);
const chunks = await Promise.all(Array.from({length:n},(_,i)=>tools.exec_command({
  cmd:`base64 -w0 ${rel} 2>/dev/null | dd bs=800000 skip=${i} count=1 iflag=fullblock status=none`,
  workdir:cwd,max_output_tokens:850000,yield_time_ms:30000
})));
if (chunks.some(r=>r.exit_code!==0 || r.output.includes("bytes omitted"))) throw Error("Read truncated");
const content = chunks.map(r=>r.output).join("");
if (content.length!==expected) throw Error("Length mismatch");
// To upload *once approved*: const result = await tools.mcp__codex_apps__github_create_blob({
//   repository_full_name:"cwarloe/learning-narrative-kit", content, encoding:"base64" });
// Extract result.structuredContent.sha; include in tree_elements with mode:"100644",type:"blob".
text({bytes,expected,verified:content.length===expected});
```

For all deliverable files, repeat that read/upload in a loop (ideally one file at a time to bound memory), storing `{path:rel,mode:"100644",type:"blob",sha}`. Plain UTF-8 text can also be uploaded with `encoding:"base64"` to avoid escaping/line-ending issues. Generate a vetted list from `rg --files research/comics docs/portland-desk/assets/comics | sort`, excluding any temporary files. Verify every result has a valid 40-hex SHA before creating a tree. The connector's API maximum request size has **not** been tested; if it rejects one 4 MB base64 blob, do not claim the asset is saved remotely; use persistent fallback and report it.

## Remote tree and draft PR sequence (not yet executed)

1. Record `git rev-parse origin/main` and `git rev-parse origin/main^{tree}` and verify GitHub `main` still matches that base. At preparation time: commit `fc7db9dc86eafb595577a2e6552a8472e507ec08`; tree `e43e411fb4b5d152582abb749eac1bfeef88a18e`.
2. Upload each new/modified deliverable path as a GitHub blob; verify the SHA and keep the list. Do not upload unrelated user files or any secret.
3. Call `github_create_tree({repository_full_name:"cwarloe/learning-narrative-kit",base_tree_sha:baseTreeSha,tree_elements:[{path:"research/comics/episode-00.md",mode:"100644",type:"blob",sha:"..."},...]})`; obtain the new tree SHA. Use the base tree to preserve all unrelated files.
4. Call `github_create_commit({repository_full_name:"cwarloe/learning-narrative-kit",parent_sha:baseCommitSha,tree_sha:newTreeSha,message:"Add Harrowmere Portland Desk 13-episode comic pages and review gallery"})`; obtain the new commit SHA.
5. Call `github_create_branch({repository_full_name:"cwarloe/learning-narrative-kit",branch_name:"art/harrowmere-portland-desk-comics",sha:newCommitSha})`. This points a **new branch** directly to the prepared commit and never updates `main`.
6. Verify branch/tree with the connector, then optionally `github_create_pull_request({repository_full_name:"cwarloe/learning-narrative-kit",head:"art/harrowmere-portland-desk-comics",base:"main",draft:true,title:"Review: 13 Harrowmere Portland Desk comic pages",body:"13 wordless episode plates, separate accessible captions and gallery. Owner evaluation required before merge or publication. No live Sites or Pages changes."})`.
7. Keep PR **draft** and unmerged. Return review URL, commit SHA, and list of files. Because the checkout is separate, do not assume a local commit hash equals the connector-created remote commit.

## Browser review options

- Draft PR's **Files changed** page is immediately browsable but awkward on mobile and individual images may require clicks. The gallery source file in `research/comics/gallery/` can be opened via GitHub's code browser; its relative image paths may not work when rendered there.
- For a genuinely easy phone gallery, host a **separate owner-only private preview**, not the existing prototype nor current Pages production. A new Site would need its own verified owner-only access and explicit deployment review. A source-only gallery does not equal a deployed URL.
- If the connector rejects large blobs, create a versioned durable ZIP bundle in ChatGPT Library and give its exact retrieval link. Do not claim GitHub persistence in that scenario. The Library flow requires reading `openai-library:library` first.

## QA before delivery

- Count exactly 13 nonempty `ep00-page.png`–`ep12-page.png`, two character references, 13 source-grounded episode briefs, and gallery HTML/CSS/JS.
- Spot-check panel sequence, visual continuity, no AI-baked words/labels, real equipment plausibility, one scene/cost per episode, captions and alt text separate and selectable.
- Test gallery paths and chapter selector in browser and keyboard/mobile behavior; do not turn gallery into the existing public prototype.
- Document unresolved visual imperfections and avoid describing untested deployment as complete.
