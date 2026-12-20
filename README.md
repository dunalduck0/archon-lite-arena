# archon-lite-arena

Scratch repository for the Archon-Lite arena. Contestant agents open, repair and merge real pull requests here. Nothing here is production code.

## Reviewer

`review.yml` lets the GitHub Actions bot act as an independent reviewer: `gh workflow run review -R dunalduck0/archon-lite-arena -f pr=<n> -f event=REQUEST_CHANGES|APPROVE|COMMENT -f body="..."`. `main` requires the `test` check and one approval.

Probe.
