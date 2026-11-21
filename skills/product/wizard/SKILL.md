---
name: wizard
description: Generate an idempotent, interactive bash wizard script (wizard-<slug>.sh) that guides a human operator step-by-step through manual provisioning, SaaS/IAM setup, secret rotation, or gated production cutovers.
---

# Wizard — Interactive Human-in-the-Loop Runbook Script Discipline

Invoke this discipline whenever a feature, platform capability, or migration requires steps that **only a human operator with privileged access or browser authentication can perform** — such as provisioning root cloud IAM roles, configuring third-party SaaS/SSO admin consoles, rotating production cluster/CI secrets, approving legal/marketplace terms, or executing a gated production cutover.

Instead of handing the user a static wall of markdown instructions where steps get skipped, generate an executable, interactive bash script (`wizard-<slug>.sh`).

## 1. Pre-Generation Fact Check

Before generating the wizard script, verify all environment names, CLI flags, namespaces, secret names, and contract paths in the repository. If needed, dispatch a sub-agent **with a fresh context window** to inspect the repo's scripts, Helm charts, Terraform configs, or CI workflows so the generated commands match actual project names.

## 2. Mandatory Rules for Generated `wizard-<slug>.sh` Scripts

Every generated wizard script must obey five rules:

1. **Strict Shell Safety & Preflight Checks:**
   - Start with `#!/usr/bin/env bash` and `set -euo pipefail`.
   - Run a preflight check verifying required CLI tools (`kubectl`, `helm`, `gh`, `aws`, `gcloud`, `jq`, `curl`) and active context/account authentication before step 1 begins.
2. **Explain What, Why, and How to Verify at Every Step:**
   - For each human action, print a clear header showing:
     - **Step N / Total:** Action title
     - **What to do:** Exact console URL, menu path, or command to run
     - **Why:** Which story, ADR, or `NFR.md` requirement depends on this step
     - **Expected outcome:** What the verification check will test next
   - Pause for explicit human confirmation (`read -r -p "Press Enter once completed (or Ctrl+C to abort safely)..."`).
3. **Automate Every Pre-Check and Post-Check via CLI:**
   - Never take the human's "Enter" press on faith when a CLI command can verify the result.
   - Immediately after `read -r -p`, run an automated verification check (`kubectl get secret`, `aws iam get-role`, `gh secret list`, `curl -sf`, `helm status`) and loop or exit with an actionable remediation message if the check fails.
4. **Idempotent and Safe to Resume:**
   - Before prompting the human for a step, check whether that step's target state already exists (e.g., secret or IAM role is already present and valid). If already satisfied, print `[SKIP] Step N already verified` and advance automatically so interrupted runs resume cleanly.
5. **Zero Plaintext Secret Leakage:**
   - If the human must input a token or secret into the wizard, read it silently with `read -r -s -p` and pipe it directly into the secret store (`kubectl create secret`, `gh secret set`, `aws secretsmanager`) without echoing it to stdout or writing it to tracked files.

## 3. Canonical Wizard Skeleton

```bash
#!/usr/bin/env bash
set -euo pipefail

step_header() {
  printf "\n================================================================\n"
  printf "STEP %s: %s\n" "$1" "$2"
  printf "================================================================\n"
}

require_cmd() {
  command -v "$1" >/dev/null 2>&1 || { echo "ERROR: Missing required CLI '$1'" >&2; exit 1; }
}

# 0. Preflight
require_cmd kubectl
require_cmd jq

# 1. Idempotent human-guided step example
step_header "1/3" "Provision Target Namespace & Secret"
if kubectl get secret "$SECRET_NAME" -n "$NAMESPACE" >/dev/null 2>&1; then
  echo "[SKIP] Secret '$SECRET_NAME' already exists in namespace '$NAMESPACE'."
else
  echo "What to do : Generate the API token in the provider console and paste it below."
  echo "Why        : Required by OTel Collector exporter contract (see NFR.md)."
  read -r -p "Press Enter when you have the token ready in your clipboard..."
  read -r -s -p "Paste token (input hidden): " TOKEN_VAL
  echo ""
  kubectl create secret generic "$SECRET_NAME" -n "$NAMESPACE" --from-literal=token="$TOKEN_VAL"
  unset TOKEN_VAL
fi

# Automated post-check
kubectl get secret "$SECRET_NAME" -n "$NAMESPACE" >/dev/null
echo "[OK] Step 1 verified."
```
