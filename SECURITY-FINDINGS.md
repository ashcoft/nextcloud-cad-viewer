# Security findings — nextcloud-cad-viewer

Scanned 2026-12-24T07:38:01Z by the secstack pipeline (Trivy · Gitleaks · Semgrep · ZAP).

| | |
|---|---|
| Findings | 21 (20 open, 1 accepted, 0 closed) |
| Risk bands | high: 1, info: 2, low: 1, medium: 17 |
| Severity | HIGH: 1, LOW: 1, MEDIUM: 19 |
| Known exploited (CISA KEV) | 0 |
| Past SLA | 0 |
| Fixes in this pull request | 3 |

## Top risks

Ranked by the risk engine (CVSS × EPSS × reachability × asset criticality; KEV overrides the ceiling).

| Risk | Severity | Finding | Where | Reachability | EPSS | KEV | SLA |
|---|---|---|---|---|---|---|---|
| 12 (low) | LOW | [mitigated, pre-existing, out of scope] Using variable interpolation `${{...}}` in `actions/github-script`: every interpolation in the flagged step is wrapped in `toJSON(...)`, the job is disabled on forks and gated by `check-actor-permission` with `write`, so the injection path is closed. This would allow them to steal secrets and code. `github` context data can have arbitrary user input and should be treated as untrusted. Instead, use an intermediate environment variable with `env:` to store the data and use the environment variable in the `run:` script. Be sure to use double-quotes the environment variable, like this: "$ENVVAR". (`yaml.github-actions.security.github-script-injection.github-script-injection`) | .github/workflows/command-openapi.yml:116 | likely reachable | n/a |  | 2027-01-23 |
| 55 (medium) | MEDIUM | This Dependabot configuration does not set a cooldown period. Newly published packages can be malicious or unstable. Add a `cooldown` block with `default-days: 7` to each `package-ecosystem` entry under `updates` to wait 7 days before proposing updates to newly published package versions. Reference: https://docs.github.com/en/code-security/dependabot/dependabot-version-updates/configuration-options-for-the-dependabot.yml-file#cooldown (`package_managers.dependabot.dependabot-missing-cooldown.dependabot-missing-cooldown`) | .github/dependabot.yml:4 | likely reachable | n/a |  | 2027-03-24 |
| 55 (medium) | MEDIUM | This Dependabot configuration does not set a cooldown period. Newly published packages can be malicious or unstable. Add a `cooldown` block with `default-days: 7` to each `package-ecosystem` entry under `updates` to wait 7 days before proposing updates to newly published package versions. Reference: https://docs.github.com/en/code-security/dependabot/dependabot-version-updates/configuration-options-for-the-dependabot.yml-file#cooldown (`package_managers.dependabot.dependabot-missing-cooldown.dependabot-missing-cooldown`) | .github/dependabot.yml:31 | likely reachable | n/a |  | 2027-03-24 |
| 55 (medium) | MEDIUM | This Dependabot configuration does not set a cooldown period. Newly published packages can be malicious or unstable. Add a `cooldown` block with `default-days: 7` to each `package-ecosystem` entry under `updates` to wait 7 days before proposing updates to newly published package versions. Reference: https://docs.github.com/en/code-security/dependabot/dependabot-version-updates/configuration-options-for-the-dependabot.yml-file#cooldown (`package_managers.dependabot.dependabot-missing-cooldown.dependabot-missing-cooldown`) | .github/dependabot.yml:43 | likely reachable | n/a |  | 2027-03-24 |
| 55 (medium) | MEDIUM | GitHub Actions step uses a mutable tag or branch reference. Tags and branch names can be silently repointed by the action owner, enabling supply-chain attacks — as seen in the trivy-action and kics-github-action compromises. Pin the reference to a full 40-character commit SHA instead, e.g. `uses: actions/checkout@8ade135a41bc03ea155e62e844d188df1ea18608`. (`yaml.github-actions.security.github-actions-mutable-action-tag.github-actions-mutable-action-tag`) | .github/workflows/codeql.yml:37 | likely reachable | n/a |  | 2027-03-24 |
| 55 (medium) | MEDIUM | GitHub Actions step uses a mutable tag or branch reference. Tags and branch names can be silently repointed by the action owner, enabling supply-chain attacks — as seen in the trivy-action and kics-github-action compromises. Pin the reference to a full 40-character commit SHA instead, e.g. `uses: actions/checkout@8ade135a41bc03ea155e62e844d188df1ea18608`. (`yaml.github-actions.security.github-actions-mutable-action-tag.github-actions-mutable-action-tag`) | .github/workflows/codeql.yml:40 | likely reachable | n/a |  | 2027-03-24 |
| 55 (medium) | MEDIUM | GitHub Actions step uses a mutable tag or branch reference. Tags and branch names can be silently repointed by the action owner, enabling supply-chain attacks — as seen in the trivy-action and kics-github-action compromises. Pin the reference to a full 40-character commit SHA instead, e.g. `uses: actions/checkout@8ade135a41bc03ea155e62e844d188df1ea18608`. (`yaml.github-actions.security.github-actions-mutable-action-tag.github-actions-mutable-action-tag`) | .github/workflows/codeql.yml:46 | likely reachable | n/a |  | 2027-03-24 |
| 55 (medium) | MEDIUM | GitHub Actions step uses a mutable tag or branch reference. Tags and branch names can be silently repointed by the action owner, enabling supply-chain attacks — as seen in the trivy-action and kics-github-action compromises. Pin the reference to a full 40-character commit SHA instead, e.g. `uses: actions/checkout@8ade135a41bc03ea155e62e844d188df1ea18608`. (`yaml.github-actions.security.github-actions-mutable-action-tag.github-actions-mutable-action-tag`) | .github/workflows/pullfrog.yml:25 | likely reachable | n/a |  | 2027-03-24 |
| 55 (medium) | MEDIUM | This .npmrc does not set a minimum release age or sets it too low. Newly published packages can be malicious or unstable. Add `min-release-age = 7` to wait 7 days before resolving newly published package versions. Added in: v11.10 Reference: https://github.blog/changelog/2026-02-18-npm-bulk-trusted-publishing-config-and-script-security-now-generally-available/ (`package_managers.npm.npm-missing-minimum-release-age.npm-missing-minimum-release-age`) | .npmrc:1 | likely reachable | n/a |  | 2027-03-24 |
| 55 (medium) | MEDIUM | Missing or incorrect blockExoticSubdeps. Set `blockExoticSubdeps: true` to transitive dependencies from being installed from untrusted sources. Added in: v10.26.0 Reference: https://pnpm.io/settings#blockexoticsubdeps (`package_managers.pnpm.pnpm-block-exotic-sub-dependencies.pnpm-block-exotic-sub-dependencies`) | pnpm-workspace.yaml:1 | likely reachable | n/a |  | 2027-03-24 |
| 55 (medium) | MEDIUM | Missing or incorrect trustPolicy. Set `trustPolicy: no-downgrade` to prevent malicious package updates from downgrading security settings. Added in: v10.21.0 Reference: https://pnpm.io/settings#trustpolicy (`package_managers.pnpm.pnpm-trust-policy.pnpm-trust-policy`) | pnpm-workspace.yaml:1 | likely reachable | n/a |  | 2027-03-24 |
| 55 (medium) | MEDIUM | This pnpm workspace configuration does not set a minimum release age. Newly published packages can be malicious or unstable. Add `minimumReleaseAge: 10080` (minutes) to wait at least seven days before installing newly published package versions. Added in: v10.16.0 Reference: https://pnpm.io/settings#minimumreleaseage (`package_managers.pnpm.pnpm-missing-minimum-release-age.pnpm-minimum-release-age`) | pnpm-workspace.yaml:19 | likely reachable | n/a |  | 2027-03-24 |
| 55 (medium) | MEDIUM | This Renovate configuration does not set a minimum release age. Newly published packages can be malicious or unstable. Add `"minimumReleaseAge": "7 days"` within a `packageRules` entry to wait 7 days before proposing updates to newly published package versions. Set `"minimumReleaseAge": null` to set an exception for minimal release age for the package rule (the option takes a duration string or null, not a boolean). Added in: v42 (`package_managers.renovate.renovate-missing-minimum-release-age.renovate-missing-minimum-release-age`) | renovate.json:12 | likely reachable | n/a |  | 2027-03-24 |
| 55 (medium) | MEDIUM | This Renovate configuration does not set a minimum release age. Newly published packages can be malicious or unstable. Add `"minimumReleaseAge": "7 days"` within a `packageRules` entry to wait 7 days before proposing updates to newly published package versions. Set `"minimumReleaseAge": null` to set an exception for minimal release age for the package rule (the option takes a duration string or null, not a boolean). Added in: v42 (`package_managers.renovate.renovate-missing-minimum-release-age.renovate-missing-minimum-release-age`) | renovate.json:19 | likely reachable | n/a |  | 2027-03-24 |
| 55 (medium) | MEDIUM | This Renovate configuration does not set a minimum release age. Newly published packages can be malicious or unstable. Add `"minimumReleaseAge": "7 days"` within a `packageRules` entry to wait 7 days before proposing updates to newly published package versions. Set `"minimumReleaseAge": null` to set an exception for minimal release age for the package rule (the option takes a duration string or null, not a boolean). Added in: v42 (`package_managers.renovate.renovate-missing-minimum-release-age.renovate-missing-minimum-release-age`) | renovate.json:27 | likely reachable | n/a |  | 2027-03-24 |

## Root-cause clusters

One fix closes every finding in a cluster.

| Cluster | Findings | Fix |
|---|---|---|
| `sast:package_managers.dependabot.dependabot-missing-cooldown.dependabot-missing-cooldown` | 3 | This Dependabot configuration does not set a cooldown period. Newly published packages can be malicious or unstable. Add a `cooldown` block with `default-days: 7` to each `package-ecosystem` entry under `updates` to wait 7 days before proposing updates to newly published package versions. Reference: https://docs.github.com/en/code-security/dependabot/dependabot-version-updates/configuration-options-for-the-dependabot.yml-file#cooldown |
| `sast:yaml.github-actions.security.github-actions-mutable-action-tag.github-actions-mutable-action-tag` | 4 | GitHub Actions step uses a mutable tag or branch reference. Tags and branch names can be silently repointed by the action owner, enabling supply-chain attacks — as seen in the trivy-action and kics-github-action compromises. Pin the reference to a full 40-character commit SHA instead, e.g. `uses: actions/checkout@8ade135a41bc03ea155e62e844d188df1ea18608`. |
| `sast:package_managers.renovate.renovate-missing-minimum-release-age.renovate-missing-minimum-release-age` | 6 | This Renovate configuration does not set a minimum release age. Newly published packages can be malicious or unstable. Add `"minimumReleaseAge": "7 days"` within a `packageRules` entry to wait 7 days before proposing updates to newly published package versions. Set `"minimumReleaseAge": null` to set an exception for minimal release age for the package rule (the option takes a duration string or null, not a boolean). Added in: v42 |

## Vulnerabilities (SCA, Trivy)

| Severity | Risk | Advisory | Package | Installed | Fixed | File | KEV | EPSS | Triage |
|---|---|---|---|---|---|---|---|---|---|
| MEDIUM | 21 | CVE-2026-144684 | postcss-selector-parser | 7.1.6 | 7.1.8 | pnpm-lock.yaml |  | 0.011 | fixed (resolves 7.2.1) |
| MEDIUM | 18.8 | CVE-2026-145168 | domutils | 3.2.2 | 4.1.0 | pnpm-lock.yaml |  | 0.010 | fixed (resolves 4.1.2) |

## SAST (Semgrep)

| Severity | Risk | Rule | File:Line | Detail | Triage |
|---|---|---|---|---|---|
| HIGH | 82.5 | yaml.github-actions.security.github-script-injection.github-script-injection | .github/workflows/command-openapi.yml:116 | Using variable interpolation `${{...}}` with `github` context data in a `actions/github-script`'s `script:` step could allow an attacker to inject their own cod | open |
| MEDIUM | 55 | package_managers.dependabot.dependabot-missing-cooldown.dependabot-missing-cooldown | .github/dependabot.yml:4 | This Dependabot configuration does not set a cooldown period. Newly published packages can be malicious or unstable. Add a `cooldown` block with `default-days:  | open |
| MEDIUM | 55 | package_managers.dependabot.dependabot-missing-cooldown.dependabot-missing-cooldown | .github/dependabot.yml:31 | This Dependabot configuration does not set a cooldown period. Newly published packages can be malicious or unstable. Add a `cooldown` block with `default-days:  | open |
| MEDIUM | 55 | package_managers.dependabot.dependabot-missing-cooldown.dependabot-missing-cooldown | .github/dependabot.yml:43 | This Dependabot configuration does not set a cooldown period. Newly published packages can be malicious or unstable. Add a `cooldown` block with `default-days:  | open |
| MEDIUM | 55 | yaml.github-actions.security.github-actions-mutable-action-tag.github-actions-mutable-action-tag | .github/workflows/codeql.yml:37 | GitHub Actions step uses a mutable tag or branch reference. Tags and branch names can be silently repointed by the action owner, enabling supply-chain attacks — | open |
| MEDIUM | 55 | yaml.github-actions.security.github-actions-mutable-action-tag.github-actions-mutable-action-tag | .github/workflows/codeql.yml:40 | GitHub Actions step uses a mutable tag or branch reference. Tags and branch names can be silently repointed by the action owner, enabling supply-chain attacks — | open |
| MEDIUM | 55 | yaml.github-actions.security.github-actions-mutable-action-tag.github-actions-mutable-action-tag | .github/workflows/codeql.yml:46 | GitHub Actions step uses a mutable tag or branch reference. Tags and branch names can be silently repointed by the action owner, enabling supply-chain attacks — | open |
| MEDIUM | 55 | yaml.github-actions.security.github-actions-mutable-action-tag.github-actions-mutable-action-tag | .github/workflows/pullfrog.yml:25 | GitHub Actions step uses a mutable tag or branch reference. Tags and branch names can be silently repointed by the action owner, enabling supply-chain attacks — | open |
| MEDIUM | 55 | package_managers.npm.npm-missing-minimum-release-age.npm-missing-minimum-release-age | .npmrc:1 | This .npmrc does not set a minimum release age or sets it too low. Newly published packages can be malicious or unstable. Add `min-release-age = 7` to wait 7 da | open |
| MEDIUM | 55 | package_managers.pnpm.pnpm-block-exotic-sub-dependencies.pnpm-block-exotic-sub-dependencies | pnpm-workspace.yaml:1 | Missing or incorrect blockExoticSubdeps. Set `blockExoticSubdeps: true` to transitive dependencies from being installed from untrusted sources. Added in: v10.26 | open |
| MEDIUM | 55 | package_managers.pnpm.pnpm-trust-policy.pnpm-trust-policy | pnpm-workspace.yaml:1 | Missing or incorrect trustPolicy. Set `trustPolicy: no-downgrade` to prevent malicious package updates from downgrading security settings. Added in: v10.21.0 Re | open |
| MEDIUM | 55 | package_managers.pnpm.pnpm-missing-minimum-release-age.pnpm-minimum-release-age | pnpm-workspace.yaml:19 | This pnpm workspace configuration does not set a minimum release age. Newly published packages can be malicious or unstable. Add `minimumReleaseAge: 10080` (min | open |
| MEDIUM | 55 | package_managers.renovate.renovate-missing-minimum-release-age.renovate-missing-minimum-release-age | renovate.json:12 | This Renovate configuration does not set a minimum release age. Newly published packages can be malicious or unstable. Add `"minimumReleaseAge": "7 days"` withi | open |
| MEDIUM | 55 | package_managers.renovate.renovate-missing-minimum-release-age.renovate-missing-minimum-release-age | renovate.json:19 | This Renovate configuration does not set a minimum release age. Newly published packages can be malicious or unstable. Add `"minimumReleaseAge": "7 days"` withi | open |
| MEDIUM | 55 | package_managers.renovate.renovate-missing-minimum-release-age.renovate-missing-minimum-release-age | renovate.json:27 | This Renovate configuration does not set a minimum release age. Newly published packages can be malicious or unstable. Add `"minimumReleaseAge": "7 days"` withi | open |
| MEDIUM | 55 | package_managers.renovate.renovate-missing-minimum-release-age.renovate-missing-minimum-release-age | renovate.json:35 | This Renovate configuration does not set a minimum release age. Newly published packages can be malicious or unstable. Add `"minimumReleaseAge": "7 days"` withi | open |
| MEDIUM | 55 | package_managers.renovate.renovate-missing-minimum-release-age.renovate-missing-minimum-release-age | renovate.json:40 | This Renovate configuration does not set a minimum release age. Newly published packages can be malicious or unstable. Add `"minimumReleaseAge": "7 days"` withi | open |
| MEDIUM | 55 | package_managers.renovate.renovate-missing-minimum-release-age.renovate-missing-minimum-release-age | renovate.json:54 | This Renovate configuration does not set a minimum release age. Newly published packages can be malicious or unstable. Add `"minimumReleaseAge": "7 days"` withi | open |

## Licences (Trivy license + policy)

| Licence | Package | File | Triage |
|---|---|---|---|
| MIT | bamarni/composer-bin-plugin | composer.lock | accepted (permissive-licence) |

## Triage decisions

| State | Rule | Reason | Expires | Finding |
|---|---|---|---|---|
| accepted | permissive-licence | permissive licence approved for internal and distributed use | 2027-12-24 | MIT |

## Remediation plan

Applied in this pull request where marked automatic.

| Action | Target | From → To | Mode |
|---|---|---|---|
| code | .github/workflows/command-openapi.yml | verify the data flow, then patch the sink or add the guard | manual |
| code | .github/dependabot.yml | verify the data flow, then patch the sink or add the guard | manual |
| code | .github/dependabot.yml | verify the data flow, then patch the sink or add the guard | manual |
| code | .github/dependabot.yml | verify the data flow, then patch the sink or add the guard | manual |
| code | .github/workflows/codeql.yml | verify the data flow, then patch the sink or add the guard | manual |
| code | .github/workflows/codeql.yml | verify the data flow, then patch the sink or add the guard | manual |
| code | .github/workflows/codeql.yml | verify the data flow, then patch the sink or add the guard | manual |
| code | .github/workflows/pullfrog.yml | verify the data flow, then patch the sink or add the guard | manual |
| code | .npmrc | verify the data flow, then patch the sink or add the guard | manual |
| code | pnpm-workspace.yaml | verify the data flow, then patch the sink or add the guard | manual |
| code | pnpm-workspace.yaml | verify the data flow, then patch the sink or add the guard | manual |
| code | pnpm-workspace.yaml | verify the data flow, then patch the sink or add the guard | manual |
| code | renovate.json | verify the data flow, then patch the sink or add the guard | manual |
| code | renovate.json | verify the data flow, then patch the sink or add the guard | manual |
| code | renovate.json | verify the data flow, then patch the sink or add the guard | manual |
| code | renovate.json | verify the data flow, then patch the sink or add the guard | manual |
| code | renovate.json | verify the data flow, then patch the sink or add the guard | manual |
| code | renovate.json | verify the data flow, then patch the sink or add the guard | manual |
| dependency | postcss-selector-parser | 7.1.6 → 7.2.1 (`^7.2.1`; clears the 7.1.8 floor and stylelint's own ^7.2.1) | automatic |
| dependency | domutils | 3.2.2 → 4.1.2 (`^4.1.2`) | automatic |
| dependency | webdav | 5.12.0 → 5.12.1 (`^5.12.1`; runtime path `@nextcloud/files` → `webdav`) | automatic |

## Scanner status

| Scanner | Result |
|---|---|
| trivy_main | ok |
| trivy_config | ok |
| trivy_license | ok |
| trivy_image | skipped: no Dockerfile in this repository |
| gitleaks | ok |
| semgrep | ok |
| dependabot | ok |
| zap | skipped: no DAST target in config/repos.yaml for this repository |

_Generated by secstack. Scanner verdicts and model judgement are kept apart: nothing here is dismissed because the risk engine disagrees._
