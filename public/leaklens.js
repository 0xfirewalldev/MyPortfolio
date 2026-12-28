#!/usr/bin/env node
import { readFileSync as N, statSync as B, readdirSync as j } from "node:fs";
import { resolve as q, sep as O, join as G, extname as H, relative as U } from "node:path";
const P = [
  {
    id: "aws-access-key-id",
    name: "AWS access key ID",
    severity: "critical",
    description: "AKIA / ASIA style access key IDs",
    remediation: "Rotate in IAM, purge from history, and move to OIDC or a secrets manager.",
    pattern: "\\b(?:AKIA|ASIA|ABIA|ACCA)[0-9A-Z]{16}\\b",
    tags: ["cloud", "aws"]
  },
  {
    id: "aws-secret-access-key",
    name: "AWS secret access key",
    severity: "critical",
    description: "40-char secret assigned to an AWS secret key variable",
    remediation: "Rotate the key pair. The secret alone is useless without the ID, but it is still leaked.",
    pattern: `(?:aws_?secret_?access_?key|secret_?access_?key)["']?\\s*[:=]\\s*["']?([A-Za-z0-9/+=]{40})["']?`,
    flags: "gi",
    group: 1,
    minEntropy: 3.5,
    tags: ["cloud", "aws"]
  },
  {
    id: "github-token",
    name: "GitHub token",
    severity: "critical",
    description: "ghp_ / gho_ / ghu_ / ghs_ / ghr_ and github_pat_ tokens",
    remediation: "Revoke the token in GitHub → Settings → Developer settings, then reissue a scoped one.",
    pattern: "\\b(?:gh[pousr]_[A-Za-z0-9]{36,255}|github_pat_[A-Za-z0-9_]{22,255})\\b",
    tags: ["vcs", "github"]
  },
  {
    id: "gitlab-token",
    name: "GitLab personal access token",
    severity: "critical",
    description: "glpat- prefixed tokens",
    remediation: "Revoke the token under GitLab → Preferences → Access tokens.",
    pattern: "\\bglpat-[A-Za-z0-9_\\-]{20,}",
    tags: ["vcs"]
  },
  {
    id: "slack-token",
    name: "Slack token",
    severity: "critical",
    description: "xoxb / xoxp / xoxa / xoxr / xoxs bot and user tokens",
    remediation: "Revoke the app token in the Slack API dashboard and reinstall the app.",
    pattern: "\\bxox[abposr]-[A-Za-z0-9\\-]{10,}",
    tags: ["messaging", "slack"]
  },
  {
    id: "slack-webhook",
    name: "Slack incoming webhook",
    severity: "high",
    description: "hooks.slack.com/services/… URLs",
    remediation: "Delete the webhook in Slack and create a new one; the URL alone can post to the channel.",
    pattern: "https://hooks\\.slack\\.com/services/[A-Za-z0-9/]{20,}",
    tags: ["messaging", "slack"]
  },
  {
    id: "discord-webhook",
    name: "Discord webhook",
    severity: "high",
    description: "discord.com/api/webhooks/… URLs",
    remediation: "Delete the webhook in channel settings — anyone with the URL can post.",
    pattern: "https://(?:ptb\\.|canary\\.)?discord(?:app)?\\.com/api/webhooks/\\d{15,}/[A-Za-z0-9_\\-]{50,}",
    tags: ["messaging"]
  },
  {
    id: "stripe-secret-key",
    name: "Stripe secret / restricted key",
    severity: "critical",
    description: "sk_live_, sk_test_, rk_live_ keys",
    remediation: "Roll the key in the Stripe dashboard. A live key can move money and read customers.",
    pattern: "\\b(?:sk|rk)_(?:live|test)_[A-Za-z0-9]{16,}",
    tags: ["payments", "stripe"]
  },
  {
    id: "stripe-publishable-key",
    name: "Stripe publishable key",
    severity: "low",
    description: "pk_live_ / pk_test_ keys (public by design, but confirm it is intentional)",
    remediation: "Publishable keys are not secret; remove it if you did not mean to expose it.",
    pattern: "\\bpk_(?:live|test)_[A-Za-z0-9]{16,}",
    tags: ["payments", "stripe"]
  },
  {
    id: "openai-key",
    name: "OpenAI API key",
    severity: "critical",
    description: "sk- / sk-proj- / sk-svcacct- keys",
    remediation: "Revoke the key at platform.openai.com → API keys; a leaked key spends your credits.",
    pattern: "\\bsk-(?:proj-|svcacct-|admin-)?[A-Za-z0-9_\\-]{20,}",
    tags: ["ai"]
  },
  {
    id: "anthropic-key",
    name: "Anthropic API key",
    severity: "critical",
    description: "sk-ant- prefixed keys",
    remediation: "Revoke the key in the Anthropic console.",
    pattern: "\\bsk-ant-[A-Za-z0-9_\\-]{20,}",
    tags: ["ai"]
  },
  {
    id: "google-api-key",
    name: "Google API key",
    severity: "high",
    description: "AIza… API keys",
    remediation: "Rotate in Google Cloud console and restrict the key to specific APIs and referrers.",
    pattern: "\\bAIza[0-9A-Za-z_\\-]{35}\\b",
    tags: ["cloud", "google"]
  },
  {
    id: "gcp-service-account",
    name: "GCP service account JSON",
    severity: "critical",
    description: '"type": "service_account" credential files',
    remediation: "Delete the key in IAM → Service accounts and prefer Workload Identity Federation.",
    pattern: '"type"\\s*:\\s*"service_account"',
    tags: ["cloud", "google"]
  },
  {
    id: "private-key-block",
    name: "Private key block",
    severity: "critical",
    description: "PEM blocks: RSA, EC, DSA, OPENSSH, PGP, ENCRYPTED",
    remediation: "Rotate the key pair wherever it is trusted. Treat the host as compromised if it was public.",
    pattern: "-----BEGIN (?:RSA |EC |DSA |OPENSSH |PGP |ENCRYPTED )?PRIVATE KEY(?: BLOCK)?-----",
    tags: ["crypto"]
  },
  {
    id: "jwt",
    name: "JSON Web Token",
    severity: "medium",
    description: "Three-part base64url JWT",
    remediation: "Tokens in source are usually test fixtures — confirm it is not a live session or signing secret.",
    pattern: "\\beyJ[A-Za-z0-9_\\-]{10,}\\.[A-Za-z0-9_\\-]{10,}\\.[A-Za-z0-9_\\-]{10,}\\b",
    tags: ["auth"]
  },
  {
    id: "database-url",
    name: "Database URL with password",
    severity: "critical",
    description: "postgres://, mysql://, mongodb://, redis://, amqp:// URLs containing credentials",
    remediation: "Rotate the database user's password — the URL grants direct access to your data.",
    pattern: "\\b(?:postgres(?:ql)?|mysql|mariadb|mongodb(?:\\+srv)?|redis|rediss|amqp|amqps|mssql|clickhouse):\\/\\/[^\\s:/@]+:([^\\s@/]{6,})@",
    group: 1,
    flags: "gi",
    minEntropy: 2.5,
    tags: ["database"]
  },
  {
    id: "url-basic-auth",
    name: "Credentials in URL",
    severity: "high",
    description: "http(s) URLs carrying a user:password pair before the host",
    remediation: "Move the credential into a header or secret store; URLs leak through logs and proxies.",
    pattern: `\\bhttps?:\\/\\/[^\\s:/@]+:([^\\s@/]{6,})@[^\\s'"]+`,
    group: 1,
    flags: "gi",
    minEntropy: 2.5,
    tags: ["web"]
  },
  {
    id: "npm-token",
    name: "npm access token",
    severity: "critical",
    description: "npm_ prefixed automation tokens",
    remediation: "Revoke at npmjs.com → Access tokens. A leaked token can publish packages you own.",
    pattern: "\\bnpm_[A-Za-z0-9]{36}\\b",
    tags: ["ci", "supply-chain"]
  },
  {
    id: "pypi-token",
    name: "PyPI API token",
    severity: "critical",
    description: "pypi-AgEIcHlwaS5vcmc… tokens",
    remediation: "Revoke at pypi.org → Account settings → API tokens.",
    pattern: "\\bpypi-AgEIcHlwaS5vcmc[A-Za-z0-9_\\-]{20,}",
    tags: ["ci", "supply-chain"]
  },
  {
    id: "dockerhub-pat",
    name: "Docker Hub access token",
    severity: "critical",
    description: "dckr_pat_ tokens",
    remediation: "Revoke in Docker Hub → Account settings → Security.",
    pattern: "\\bdckr_pat_[A-Za-z0-9_\\-]{20,}",
    tags: ["ci", "containers"]
  },
  {
    id: "digitalocean-token",
    name: "DigitalOcean token",
    severity: "critical",
    description: "dop_v1_ personal access tokens",
    remediation: "Revoke in the DigitalOcean control panel → API → Tokens.",
    pattern: "\\bdop_v1_[a-f0-9]{64}\\b",
    tags: ["cloud"]
  },
  {
    id: "cloudflare-token",
    name: "Cloudflare API token",
    severity: "high",
    description: "Cloudflare token variables holding 40-char values",
    remediation: "Roll the token in the Cloudflare dashboard and scope it to one zone and permission set.",
    pattern: `(?:cloudflare|cf)[_-]?(?:api[_-]?)?token["']?\\s*[:=]\\s*["']?([A-Za-z0-9_\\-]{40})`,
    flags: "gi",
    group: 1,
    minEntropy: 3.5,
    tags: ["cloud", "cdn"]
  },
  {
    id: "sendgrid-key",
    name: "SendGrid API key",
    severity: "critical",
    description: "SG.xxx.yyy keys",
    remediation: "Revoke in SendGrid → Settings → API keys. A leaked key can send mail as your domain.",
    pattern: "\\bSG\\.[A-Za-z0-9_\\-]{22}\\.[A-Za-z0-9_\\-]{43}\\b",
    tags: ["email"]
  },
  {
    id: "mailgun-key",
    name: "Mailgun API key",
    severity: "high",
    description: "key- followed by 32 hex characters",
    remediation: "Rotate in the Mailgun control panel → API security.",
    pattern: "\\bkey-[a-f0-9]{32}\\b",
    tags: ["email"]
  },
  {
    id: "mailchimp-key",
    name: "Mailchimp API key",
    severity: "high",
    description: "32 hex characters suffixed with -usN",
    remediation: "Revoke and reissue under Mailchimp → Account → Extras → API keys.",
    pattern: "\\b[0-9a-f]{32}-us\\d{1,2}\\b",
    tags: ["email"]
  },
  {
    id: "twilio-api-key",
    name: "Twilio API key",
    severity: "high",
    description: "SK followed by 32 hex characters",
    remediation: "Revoke in Twilio console → Account → API keys & tokens.",
    pattern: "\\bSK[0-9a-f]{32}\\b",
    tags: ["messaging"]
  },
  {
    id: "telegram-bot-token",
    name: "Telegram bot token",
    severity: "high",
    description: "bot id:secret pairs",
    remediation: "Revoke with /revoke in BotFather and rotate the token.",
    pattern: "\\b\\d{8,10}:AA[A-Za-z0-9_\\-]{33}\\b",
    tags: ["messaging"]
  },
  {
    id: "shopify-token",
    name: "Shopify admin token",
    severity: "critical",
    description: "shpat_ / shpca_ / shppa_ / shpss_ tokens",
    remediation: "Uninstall and reinstall the app to rotate the token in the Shopify admin.",
    pattern: "\\bshp(?:at|ca|pa|ss)_[a-fA-F0-9]{32}\\b",
    tags: ["commerce"]
  },
  {
    id: "huggingface-token",
    name: "Hugging Face token",
    severity: "critical",
    description: "hf_ access tokens",
    remediation: "Revoke at huggingface.co → Settings → Access tokens.",
    pattern: "\\bhf_[A-Za-z0-9]{34,}\\b",
    tags: ["ai"]
  },
  {
    id: "replicate-token",
    name: "Replicate token",
    severity: "critical",
    description: "r8_ access tokens",
    remediation: "Revoke at replicate.com → Account → API tokens.",
    pattern: "\\br8_[A-Za-z0-9]{37,}\\b",
    tags: ["ai"]
  },
  {
    id: "groq-key",
    name: "Groq API key",
    severity: "critical",
    description: "gsk_ keys",
    remediation: "Revoke at console.groq.com → API keys.",
    pattern: "\\bgsk_[A-Za-z0-9]{48,}\\b",
    tags: ["ai"]
  },
  {
    id: "resend-key",
    name: "Resend API key",
    severity: "high",
    description: "re_ keys",
    remediation: "Revoke at resend.com → API keys.",
    pattern: "\\bre_[A-Za-z0-9_]{20,}",
    tags: ["email"]
  },
  {
    id: "supabase-service-key",
    name: "Supabase service role key",
    severity: "critical",
    description: "service_role / secret key assignments holding a JWT",
    remediation: "Rotate the JWT secret. The service role key bypasses row level security entirely.",
    pattern: `(?:supabase[_-]?(?:service[_-]?role|secret)[_-]?(?:key|jwt))["']?\\s*[:=]\\s*["']?(eyJ[A-Za-z0-9_\\-\\.]{20,})`,
    flags: "gi",
    group: 1,
    tags: ["database", "supabase"]
  },
  {
    id: "azure-storage-key",
    name: "Azure Storage connection string",
    severity: "critical",
    description: "DefaultEndpointsProtocol=…;AccountKey=…",
    remediation: "Rotate the storage account key in the Azure portal.",
    pattern: "DefaultEndpointsProtocol=https?;AccountName=[^;]+;AccountKey=([A-Za-z0-9+/=]{40,})",
    group: 1,
    flags: "gi",
    minEntropy: 3.5,
    tags: ["cloud", "azure"]
  },
  {
    id: "bearer-token",
    name: "Hardcoded bearer token",
    severity: "high",
    description: "Authorization: Bearer … headers with a literal token",
    remediation: "Load the token from the environment at runtime; never commit an Authorization header value.",
    pattern: `authorization["']?\\s*[:=]\\s*["']?bearer\\s+([A-Za-z0-9\\-._~+/]{20,}=*)`,
    flags: "gi",
    group: 1,
    minEntropy: 3,
    tags: ["auth", "web"]
  },
  {
    id: "generic-secret-assignment",
    name: "High-entropy secret assignment",
    severity: "high",
    description: "secret / token / api_key variables holding a random-looking value",
    remediation: "Confirm what this value unlocks, rotate it, and load it from a secret store.",
    pattern: `(?:api[_-]?key|secret|token|auth[_-]?key|signing[_-]?key|access[_-]?key|private[_-]?key)["']?\\s*[:=]\\s*["']?([A-Za-z0-9+/_\\-\\.=]{20,})["']?`,
    flags: "gi",
    group: 1,
    minEntropy: 3.6,
    generic: !0,
    tags: ["heuristic"]
  },
  {
    id: "generic-password-assignment",
    name: "High-entropy password assignment",
    severity: "medium",
    description: "password / passwd / pwd variables holding a long value",
    remediation: "If this is a real credential, rotate it and load it from a secret store.",
    pattern: `(?:password|passwd|pwd|passphrase)["']?\\s*[:=]\\s*["']?([^"'\\s]{12,})["']?`,
    flags: "gi",
    group: 1,
    minEntropy: 3.2,
    generic: !0,
    tags: ["heuristic"]
  }
], C = P.length;
function z(t) {
  if (t.length === 0) return 0;
  const e = /* @__PURE__ */ new Map();
  for (const a of t)
    e.set(a, (e.get(a) ?? 0) + 1);
  let i = 0;
  for (const a of e.values()) {
    const o = a / t.length;
    i -= o * Math.log2(o);
  }
  return Math.round(i * 100) / 100;
}
const v = ["critical", "high", "medium", "low"], F = 250, K = 200, W = [
  /example/i,
  /x{4,}/i,
  /your[_-]?(?:api[_-]?)?(?:key|token|secret|password|pwd)/i,
  /change[_-]?me/i,
  /placeholder/i,
  /redacted/i,
  /\bdummy\b/i,
  /\bfake\b/i,
  /\bsample\b/i,
  /\bprocess\.env\b/i,
  /^\$\{?[A-Z_][A-Z0-9_]*\}?$/,
  // $VAR / ${VAR}
  /^[A-Z][A-Z0-9]*(?:_[A-Z0-9]+)+\}?$/,
  // ENV_VAR_NAME (must contain an underscore)
  /^[.\-_*x]+$/i
], J = {
  critical: 34,
  high: 16,
  medium: 6,
  low: 2
}, D = {
  critical: 0.97,
  high: 0.9,
  medium: 0.75,
  low: 0.55
};
function Y(t) {
  const e = t.trim();
  return e.length === 0 ? !0 : W.some((i) => i.test(e));
}
function Z(t) {
  const e = t.trim();
  if (e.length <= 8)
    return "•".repeat(Math.max(4, e.length));
  const i = Math.min(4, Math.floor(e.length / 4)), a = "•".repeat(Math.min(16, Math.max(4, e.length - i * 2)));
  return `${e.slice(0, i)}${a}${e.slice(-i)}`;
}
function V(t) {
  const e = [0];
  for (let i = 0; i < t.length; i += 1)
    t.charCodeAt(i) === 10 && e.push(i + 1);
  return e;
}
function X(t, e) {
  let i = 0, a = t.length - 1;
  for (; i < a; ) {
    const o = i + a + 1 >> 1;
    t[o] <= e ? i = o : a = o - 1;
  }
  return i + 1;
}
function Q(t, e, i) {
  const a = t.slice(0, Math.max(0, e)), o = t.slice(Math.max(0, e), Math.max(0, i)), r = t.slice(Math.max(0, i));
  return `${a}${Z(o)}${r}`;
}
function ee(t) {
  const e = new Set((t.flags ?? "").split("").filter(Boolean));
  return e.add("g"), e.add("d"), new RegExp(t.pattern, [...e].join(""));
}
function te(t) {
  return t >= 80 ? "F" : t >= 55 ? "D" : t >= 30 ? "C" : t >= 10 ? "B" : "A";
}
function ie(t, e = {}) {
  const i = typeof performance < "u" ? performance.now() : Date.now(), a = new Set(e.ignoreRules ?? []), o = V(t), r = [], g = /* @__PURE__ */ new Set(), b = [...P.filter((n) => !n.generic), ...P.filter((n) => n.generic)];
  for (const n of b) {
    if (a.has(n.id)) continue;
    const p = ee(n);
    let k, s = 0;
    for (; (k = p.exec(t)) !== null && s < K; ) {
      if (k[0].length === 0) {
        p.lastIndex += 1;
        continue;
      }
      const d = n.group ?? 0, I = k.indices?.[d];
      if (!I) continue;
      const [m, E] = I, y = t.slice(m, E);
      if (s += 1, y.length < 6 || Y(y) || n.minEntropy !== void 0 && z(y) < n.minEntropy || n.generic && g.has(y)) continue;
      n.generic || g.add(y);
      const R = X(o, m), x = o[R - 1], T = R < o.length ? o[R] - 1 : t.length, L = z(y) >= 3 ? z(y) : null;
      r.push({
        start: m,
        end: E,
        raw: y,
        finding: {
          ruleId: n.id,
          ruleName: n.name,
          severity: n.severity,
          line: R,
          column: m - x + 1,
          match: Z(y),
          snippet: Q(t.slice(x, T), m - x, E - x),
          entropy: L,
          remediation: n.remediation,
          confidence: n.generic ? Math.min(D[n.severity], 0.6) : D[n.severity],
          generic: !!n.generic
        }
      });
    }
  }
  r.sort((n, p) => n.start - p.start || p.end - p.start - (n.end - n.start));
  const u = [];
  for (const n of r)
    u.some((k) => n.start >= k.start && n.end <= k.end) || u.push(n);
  u.sort((n, p) => n.finding.line - p.finding.line || n.start - p.start);
  const f = u.slice(0, F).map((n) => n.finding), w = { critical: 0, high: 0, medium: 0, low: 0 };
  for (const n of f) w[n.severity] += 1;
  const A = f.reduce((n, p) => n + J[p.severity], 0), S = Math.min(100, A), _ = (typeof performance < "u" ? performance.now() : Date.now()) - i, l = {
    score: S,
    grade: te(S),
    counts: w,
    total: f.length,
    bytes: new TextEncoder().encode(t).length,
    lines: o.length,
    elapsedMs: Math.round(_ * 10) / 10
  };
  return {
    findings: f,
    summary: l,
    redacted: f.length > 0 ? ne(t, u) : t
  };
}
function ne(t, e) {
  let i = "", a = 0;
  for (const o of e)
    i += t.slice(a, o.start), i += Z(o.raw), a = o.end;
  return i + t.slice(a);
}
const $ = "0.1.0", se = /* @__PURE__ */ new Set([
  ".git",
  ".hg",
  ".svn",
  "node_modules",
  "dist",
  "dist-cli",
  "build",
  "out",
  ".next",
  ".nuxt",
  ".output",
  ".svelte-kit",
  ".astro",
  "coverage",
  ".turbo",
  ".cache",
  ".parcel-cache",
  "__pycache__",
  ".venv",
  "venv",
  ".mypy_cache",
  "target",
  "vendor",
  "Pods",
  ".idea",
  ".vscode"
]), ae = /* @__PURE__ */ new Set([
  "package-lock.json",
  "pnpm-lock.yaml",
  "yarn.lock",
  "bun.lock",
  "bun.lockb",
  "composer.lock",
  "Cargo.lock"
]), oe = /* @__PURE__ */ new Set([
  ".png",
  ".jpg",
  ".jpeg",
  ".gif",
  ".webp",
  ".avif",
  ".ico",
  ".bmp",
  ".pdf",
  ".zip",
  ".gz",
  ".tgz",
  ".bz2",
  ".7z",
  ".rar",
  ".tar",
  ".mp3",
  ".mp4",
  ".mov",
  ".avi",
  ".wav",
  ".webm",
  ".woff",
  ".woff2",
  ".ttf",
  ".otf",
  ".eot",
  ".so",
  ".dylib",
  ".dll",
  ".exe",
  ".bin",
  ".wasm",
  ".class",
  ".jar",
  ".pyc",
  ".o",
  ".a",
  ".node",
  ".sqlite",
  ".db"
]), c = {
  reset: "\x1B[0m",
  dim: "\x1B[2m",
  bold: "\x1B[1m",
  red: "\x1B[31m",
  yellow: "\x1B[33m",
  blue: "\x1B[34m",
  magenta: "\x1B[35m",
  cyan: "\x1B[36m",
  green: "\x1B[32m"
}, re = {
  critical: "CRITICAL",
  high: "HIGH",
  medium: "MEDIUM",
  low: "LOW"
};
function ce(t) {
  const e = {
    paths: [],
    json: !1,
    failOn: "critical",
    maxSizeKb: 1024,
    quiet: !1,
    color: process.stdout.isTTY === !0 && !process.env.NO_COLOR,
    help: !1
  };
  for (const i of t)
    if (i === "--json") e.json = !0;
    else if (i === "--quiet" || i === "-q") e.quiet = !0;
    else if (i === "--no-color") e.color = !1;
    else if (i === "--help" || i === "-h") e.help = !0;
    else if (i.startsWith("--fail-on=")) {
      const a = i.slice(10);
      if (a !== "none" && !v.includes(a))
        throw new Error(`--fail-on must be one of: none, ${v.join(", ")}`);
      e.failOn = a;
    } else if (i.startsWith("--max-size=")) {
      const a = Number(i.slice(11));
      if (!Number.isFinite(a) || a <= 0) throw new Error("--max-size must be a positive number of KB");
      e.maxSizeKb = a;
    } else {
      if (i.startsWith("-"))
        throw new Error(`unknown flag: ${i}`);
      e.paths.push(i);
    }
  return e.paths.length === 0 && e.paths.push("."), e;
}
function h(t, e, i) {
  return i ? `${e}${t}${c.reset}` : t;
}
function M(t, e, i, a, o = 0) {
  if (o > 24) return;
  let r;
  try {
    r = B(t);
  } catch {
    return;
  }
  if (r.isDirectory()) {
    const b = t.split(O).pop() ?? t;
    if (se.has(b)) return;
    let u;
    try {
      u = j(t);
    } catch {
      return;
    }
    for (const f of u.sort())
      M(G(t, f), e, i, a, o + 1);
    return;
  }
  if (!r.isFile()) return;
  const g = t.split(O).pop() ?? t;
  ae.has(g) || oe.has(H(g).toLowerCase()) || r.size > e || i.push({
    path: t,
    display: U(a, t) || g,
    size: r.size
  });
}
function le(t) {
  const e = Math.min(t.length, 8e3);
  for (let i = 0; i < e; i += 1)
    if (t[i] === 0) return !0;
  return !1;
}
function de(t) {
  let e;
  try {
    e = ce(t);
  } catch (s) {
    return process.stderr.write(`${s.message}
`), 2;
  }
  if (e.help)
    return process.stdout.write(pe()), 0;
  const i = process.cwd(), a = e.maxSizeKb * 1024, o = [];
  for (const s of e.paths) M(q(s), a, o, i);
  const r = [];
  let g = 0, b = 0, u = 0;
  const f = Date.now();
  for (const s of o) {
    let d;
    try {
      d = N(s.path);
    } catch {
      b += 1;
      continue;
    }
    if (le(d)) {
      b += 1;
      continue;
    }
    g += 1, u += s.size;
    const I = ie(d.toString("utf8"));
    for (const m of I.findings)
      r.push({
        file: s.display,
        line: m.line,
        ruleId: m.ruleId,
        ruleName: m.ruleName,
        severity: m.severity,
        match: m.match,
        snippet: m.snippet,
        remediation: m.remediation
      });
  }
  const w = Date.now() - f, A = { critical: 0, high: 0, medium: 0, low: 0 };
  for (const s of r) A[s.severity] += 1;
  const S = e.failOn === "none" ? -1 : v.indexOf(e.failOn), _ = S >= 0 && r.some((s) => v.indexOf(s.severity) <= S);
  if (e.json)
    return process.stdout.write(
      `${JSON.stringify(
        {
          version: $,
          filesScanned: g,
          filesSkipped: b,
          bytes: u,
          ms: w,
          counts: A,
          findings: r,
          failed: _
        },
        null,
        2
      )}
`
    ), _ ? 1 : 0;
  const l = e.color, n = [];
  e.quiet || (n.push(
    `${h("leaklens", c.bold + c.cyan, l)} ${h(`v${$}`, c.dim, l)} ${h(
      `· ${C} detectors · ${g} files · ${(u / 1024).toFixed(1)} KB · ${w}ms`,
      c.dim,
      l
    )}`
  ), n.push(""));
  const p = [...r].sort(
    (s, d) => v.indexOf(s.severity) - v.indexOf(d.severity) || s.file.localeCompare(d.file)
  );
  let k = "";
  for (const s of p) {
    s.file !== k && (k = s.file, n.push(h(s.file, c.bold, l)));
    const d = s.severity === "critical" ? c.red : s.severity === "high" ? c.yellow : s.severity === "medium" ? c.blue : c.magenta;
    n.push(
      `  ${h(re[s.severity].padEnd(9), d, l)} ${s.ruleName.padEnd(32)} ${h(
        `:${s.line}`,
        c.dim,
        l
      )} ${h(s.match, c.dim, l)}`
    ), !e.quiet && (n.push(`  ${h(`└ ${s.remediation}`, c.dim, l)}`), n.push(`  ${h(`${s.snippet.trim().slice(0, 140)}`, c.dim, l)}`));
  }
  if (r.length === 0)
    n.push(`${h("✓", c.green, l)} no credentials found in ${g} files.`);
  else {
    n.push("");
    const s = v.filter((d) => A[d] > 0).map(
      (d) => `${h(String(A[d]), c.bold, l)} ${d === "critical" ? h("critical", c.red, l) : d}`
    );
    n.push(
      `${h(String(r.length), c.bold, l)} finding${r.length === 1 ? "" : "s"} · ${s.join(" · ")}`
    ), n.push(
      h(
        _ ? `fail-on=${e.failOn} → exit 1` : `nothing at or above ${e.failOn} → exit 0`,
        c.dim,
        l
      )
    );
  }
  return process.stdout.write(`${n.join(`
`)}
`), _ ? 1 : 0;
}
function pe() {
  return `leaklens v${$} — zero-upload secret scanner

Usage
  leaklens [paths...] [options]

Options
  --json               Machine-readable output
  --fail-on=<sev>      Exit 1 on findings at/above: critical (default) | high | medium | low | none
  --max-size=<kb>      Skip files larger than this (default 1024)
  --quiet, -q          Findings only, no remediation or snippets
  --no-color           Disable ANSI colour
  --help, -h           Show this help

Examples
  leaklens .                      scan the current directory
  leaklens .env src/ --quiet      scan specific paths
  leaklens . --json > report.json
  leaklens . --fail-on=high       strict CI gate

Exit codes
  0  no findings at or above --fail-on
  1  findings at or above --fail-on
  2  bad arguments

${C} detectors. No file contents leave the machine.
`;
}
process.exitCode = de(process.argv.slice(2));
