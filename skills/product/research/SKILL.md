---
name: research
description: Investigate a product, technical, upstream OSS, or compliance question against high-trust primary sources in a fresh sub-agent context window and record a cited Markdown brief in docs/research/.
---

# Research — Cited Primary-Source Investigation Discipline

Invoke this discipline whenever a product decision, architectural seam, upstream OSS capability, or regulatory constraint depends on verifiable external or repository evidence rather than intuition.

## 1. Execution Rule: Isolate Research in a Fresh Sub-Agent Context Window

- Deep reading of upstream documentation, release notes, RFCs, and repository history consumes substantial context budget.
- **Always dispatch a background sub-agent with a fresh context window** to execute the investigation. Starting the sub-agent with a fresh context window prevents prior conversation biases from slanting the findings and keeps raw search noise out of the main Product Owner session.
- Pass the sub-agent:
  1. The exact decision question(s) to answer.
  2. Relevant repository paths, current versions (from `package.json`, `Chart.yaml`, `go.mod`, Terraform locks), and constraints from `NFR.md`.
  3. The target output path: `docs/research/YYYY-MM-DD-<slug>.md`.

## 2. Source Hierarchy & Citation Rules

Require **high-trust primary sources** over secondary blog summaries or unverified model recall:

1. **Repository Ground Truth:** Actual code, schemas, `Chart.yaml` / `values.yaml`, Terraform modules, existing `docs/adr/`, and `git log` / `git blame` history.
2. **Official Upstream OSS & Standards Specs:** Official Kubernetes, CNCF, Prometheus, Grafana, Loki, Tempo, OpenTelemetry, ArgoCD, Helm, W3C, or IETF RFC documentation and release notes/changelogs for the **exact version** under evaluation.
3. **Vendor & Regulatory Primary References:** Official cloud provider API/IAM documentation, security advisories (CVEs), and compliance standards.

Every factual claim in the research brief must carry an explicit link, version number, or repo file/symbol citation. If a fact cannot be verified against a primary source, mark it explicitly as **[Unverified Assumption — Needs Spike]**.

## 3. Research Brief Template (`docs/research/YYYY-MM-DD-<slug>.md`)

Strictly separate **Verified Facts** from **Implications & Recommendations for the PO**:

```markdown
# Research Brief: <Question Title>

- **Date:** YYYY-MM-DD
- **Target Decision / Feature:** <Link to feature spec, ADR, or discovery topic>
- **Evaluated Versions / Environment:** <e.g., OTel Collector v0.114.0, Helm chart kube-prometheus-stack 65.x>

## 1. Executive Answer
<2–4 sentences directly answering the research question and stating the recommended path.>

## 2. Verified Facts (Primary Sources Only)
- **Fact 1:** <Statement> — *Source:* [<Upstream Doc / Repo Path / Release Note>](<URL or file path>)
- **Fact 2:** <Statement> — *Source:* [<Upstream Doc / Repo Path / Release Note>](<URL or file path>)

## 3. Upstream OSS Extension Points vs. Drift Risks (If Applicable)
- **Supported Upstream Seam:** <Exact values.yaml key, plugin API, CRD field, or processor>
- **Breaking Changes / Upgrade Constraints:** <Version compatibility notes, deprecations, or migration flags>

## 4. Implications & Recommendations for the PO
- **Recommended Decision:** <What the PO / Technical PO should lock into the Feature Spec or ADR>
- **Door Type:** One-Way Door | Two-Way Door
- **Required Follow-Up:** <ADR to create, `[Enabler: Spike]` to run, or `NFR.md` guardrail to update>
```
