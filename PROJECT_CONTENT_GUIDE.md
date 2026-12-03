# Project content guide

## Project metadata

Add a `Project` object to `data/projects.ts` and include its slug in the exported `projects` list. The slug defines `/projects/<slug>`. Keep these fields current: `title`, `summary`, `repo`, `demoUrl`, `preview`, `tags`, `overview`, `problem`, `objectives`, `approach`, `architecture`, `stack`, `implementation`, `challenges`, `learnings`, `future` and `contribution`.

## Evidence and case studies

Describe implementation details only when supported by the source repository or resume. Mark inferred or planned items as such. Do not add performance metrics without notebook or application evidence. The architecture sequence is rendered from project data, so update it whenever the source implementation changes.

## Screenshots and visual assets

Use genuine repository screenshots where available, save new local images under `public/projects/`, and provide useful alt text and a short caption. For notebook outputs, identify the notebook and state whether the visual is reproduced from a measured output. Workflow illustrations are not screenshots and should be labeled as diagrams. Keep image dimensions reasonable and prefer WebP when a converted asset can preserve fidelity.

## Demo video configuration

Set `demoUrl` to a public `.mp4` URL to render a click-to-play video with `preload="none"`, to a YouTube or unlisted YouTube URL for a privacy-enhanced click-to-play embed, or to a project demo URL for an outbound live-demo link. Use `null` when no video is published; the case study will show a “Demo video coming soon” placeholder. Do not invent videos.

## Architecture diagrams

Architecture is represented as an ordered list of documented edges in the `architecture` field. Use concise labels and preserve source boundaries, data stores and optional services. For a more complex diagram, link to the project’s original documentation rather than implying unsupported internals.
