# Third-party content

## Addy Osmani — Agent Skills

- **Upstream:** https://github.com/addyosmani/agent-skills
- **Author:** Addy Osmani and project contributors
- **Imported source commit:** `6d9652ef3c1d10676d2bd61284e66c86cd3c6b41`
- **License:** MIT; the upstream license is preserved at [third_party/addyosmani/LICENSE](third_party/addyosmani/LICENSE).
- **Imported content:** all 26 directories under `skills/`, plus upstream `agents/`, `references/`, and all supporting files contained in those directories.

The imported files retain their upstream paths and content. They are third-party material, not original Alex Skills authorship. Local design workflow skills (`design-define`, `design-structure`, `design-design`, and `design-verify`) remain separately maintained.

### Updating the vendor copy

1. Review the upstream repository and its license.
2. Record the new upstream commit SHA.
3. Compare changes before replacing local files; preserve local customizations outside the vendored paths.
4. Update the imported files and this provenance record together.
5. Run `node scripts/validate-skills.mjs` and review any changed workflows.
