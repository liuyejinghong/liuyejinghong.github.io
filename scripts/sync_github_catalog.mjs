#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT_FILE = path.join(ROOT, 'src', 'data', 'catalog.generated.json');
const GITHUB_USER = 'liuyejinghong';
const KB_WEB_BASE = 'https://liuyejinghong.github.io/quant-field-notes-web';

const IGNORED_REPOS = new Set([
  'liuyejinghong.github.io',
  'quant-field-notes-web',
  'full-spectrum-review',
  'typetodo',
  'agent-doctor',
  'Kronos',
]);

async function fetchJson(url, headers = {}, timeoutMs = 12000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { headers, signal: controller.signal });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} for ${url}`);
    }
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

async function readExistingSnapshot() {
  try {
    const raw = await fs.readFile(OUT_FILE, 'utf8');
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

async function loadKbStats(headers) {
  // Prefer fresh upstream index.json; fall back to local sibling repo during offline dev
  try {
    const data = await fetchJson(
      `https://raw.githubusercontent.com/${GITHUB_USER}/quant-field-notes/main/index.json`,
      headers,
    );
    return extractKbSummary(data);
  } catch {
    try {
      const localPath = path.resolve(ROOT, '..', 'quant-field-notes', 'index.json');
      const raw = await fs.readFile(localPath, 'utf8');
      return extractKbSummary(JSON.parse(raw));
    } catch {
      return null;
    }
  }
}

function extractKbSummary(indexData) {
  const rawCards = Array.isArray(indexData)
    ? indexData
    : Array.isArray(indexData?.cards)
      ? indexData.cards
      : Array.isArray(indexData?.entries)
        ? indexData.entries
        : [];

  const cards = rawCards.filter(
    (c) => c && typeof c === 'object' && c.path && !String(c.path).endsWith('glossary.md'),
  );
  const domains = new Set(cards.map((c) => c.domain).filter(Boolean));
  const sorted = [...cards].sort((a, b) => {
    const da = String(a.updated || '');
    const db = String(b.updated || '');
    if (db !== da) return db.localeCompare(da);
    return String(a.id || '').localeCompare(String(b.id || ''));
  });

  // Pick 6 recent cards prioritizing domain diversity so the homepage stream stays balanced
  const chosen = [];
  const seenDomains = new Set();
  const preferredOrder = [
    '04-execution-microstructure',
    '03-backtesting-validation',
    '02-strategies',
    '09-indicators-factors',
    '07-postmortems-cases',
    '05-risk-portfolio',
  ];
  for (const dom of preferredOrder) {
    const hit = sorted.find((c) => c.domain === dom && !chosen.includes(c));
    if (hit) {
      chosen.push(hit);
      seenDomains.add(dom);
    }
  }
  for (const c of sorted) {
    if (chosen.length >= 6) break;
    if (!chosen.includes(c)) chosen.push(c);
  }

  const recentCards = chosen.slice(0, 6).map((c) => {
    const relPath = String(c.path || '')
      .replace(/^kb\//, '')
      .replace(/\.md$/, '');
    return {
      id: String(c.id || relPath),
      title: String(c.title || c.id || ''),
      summary: String(c.summary || ''),
      domain: String(c.domain || ''),
      updated: String(c.updated || ''),
      url: `${KB_WEB_BASE}/${relPath}`,
    };
  });

  return {
    cardCount: rawCards.filter((c) => c && typeof c === 'object' && c.path).length,
    domainCount: domains.size || 9,
    recentCards,
  };
}

async function main() {
  const existing = await readExistingSnapshot();
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || '';
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'ethan-field-lab-sync',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  let repos = null;
  try {
    const rawRepos = await fetchJson(
      `https://api.github.com/users/${GITHUB_USER}/repos?type=public&sort=pushed&per_page=100`,
      headers,
    );
    if (Array.isArray(rawRepos)) {
      repos = rawRepos
        .filter((r) => !r.fork && !r.archived && !IGNORED_REPOS.has(r.name))
        .map((r) => ({
          name: r.name,
          fullName: r.full_name,
          description: r.description || '',
          language: r.language || '',
          stars: Number(r.stargazers_count || 0),
          forks: Number(r.forks_count || 0),
          pushedAt: r.pushed_at ? String(r.pushed_at).slice(0, 10) : '',
          htmlUrl: r.html_url,
          homepage: r.homepage || '',
          topics: Array.isArray(r.topics) ? r.topics : [],
        }));
    }
  } catch (err) {
    console.warn(`[sync] GitHub repos fetch failed (${err.message}); keeping cached snapshot.`);
  }

  const kb = (await loadKbStats(headers)) ?? existing?.kb ?? {
    cardCount: 188,
    domainCount: 9,
    recentCards: [],
  };

  const finalRepos = repos ?? existing?.repos ?? [];
  const totalStars = finalRepos.reduce((sum, r) => sum + (Number(r.stars) || 0), 0);

  const snapshot = {
    syncedAt: new Date().toISOString().slice(0, 10),
    githubUser: GITHUB_USER,
    totalPublicRepos: finalRepos.length,
    totalStars,
    kb,
    repos: finalRepos,
  };

  await fs.writeFile(OUT_FILE, JSON.stringify(snapshot, null, 2) + '\n', 'utf8');
  console.log(
    `[sync] Wrote ${finalRepos.length} repos (${totalStars} stars) + ${kb.cardCount} KB cards to ${path.relative(ROOT, OUT_FILE)}`,
  );
}

main().catch((err) => {
  console.error('[sync] Fatal error:', err);
  process.exit(1);
});
