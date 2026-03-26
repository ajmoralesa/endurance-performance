#!/usr/bin/env node
// validate-citations.mjs
// Validates DOI and PubMed citations in slides.md against CrossRef and NCBI APIs.
// Zero dependencies — requires Node 18+ (native fetch).

import { readFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const SLIDES_PATH = resolve(__dirname, '..', 'slides.md');
const CROSSREF_MAILTO = 'insep.slides@example.com';
const DELAY_MS = 150;

// --- Regexes ---
const DOI_RE = /<a\s+href="https:\/\/doi\.org\/(10\.[^"]+)"[^>]*>([\s\S]*?)<\/a>/gi;
const PMID_RE = /<a\s+href="https:\/\/pubmed\.ncbi\.nlm\.nih\.gov\/(\d+)\/?\"[^>]*>([\s\S]*?)<\/a>/gi;
const UNVERIFIED_RE = /<!--\s*UNVERIFIED:.*?-->/g;

// --- Helpers ---
function stripHTML(html) {
  return html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
}

function normalizeStr(s) {
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

function parseDisplayText(html) {
  const text = stripHTML(html);
  const yearMatch = text.match(/\b((?:19|20)\d{2})\b/);
  const year = yearMatch ? parseInt(yearMatch[1]) : null;

  // Author: FIRST surname from display text (before "et al", "&", or ",")
  let author = null;
  if (yearMatch) {
    const before = text.slice(0, yearMatch.index).trim();
    // Remove trailing punctuation
    const cleaned = before.replace(/[\s,(&]+$/, '');
    // Remove "et al." suffix
    const noEtAl = cleaned.replace(/\s+et\s+al\.?$/i, '').trim();
    // Take the FIRST word(s) before any delimiter — handles compound names like "di Prampero", "Van Hooren"
    // Split on "&" or "," first to get the first author group
    const firstAuthorGroup = noEtAl.split(/[&,]/)[0].trim();
    // The surname is typically the last word in the first author group (for "John Smith" → "Smith")
    // But for single-name citations like "Bramble" or compound like "di Prampero", take the whole thing
    const words = firstAuthorGroup.split(/\s+/).filter(Boolean);
    if (words.length === 1) {
      author = words[0];
    } else {
      // Check for compound prefixes: di, de, van, von, el, al, La, Du
      const prefixes = ['di', 'de', 'van', 'von', 'el', 'al', 'la', 'du', 'del', 'den', 'der'];
      if (words.length >= 2 && prefixes.includes(words[0].toLowerCase())) {
        author = words.join(' '); // "di Prampero", "Van Hooren"
      } else {
        // Single surname — take last word (handles "John Smith" → "Smith")
        // But most citations are surname-only, so just take the whole group
        author = firstAuthorGroup;
      }
    }
  }

  // Journal: content inside <em>
  const emMatch = html.match(/<em>(.*?)<\/em>/);
  const journal = emMatch ? stripHTML(emMatch[1]) : null;

  return { author, year, journal };
}

function normalizeAuthor(s) {
  // Normalize diacritics, case, hyphens, special chars for author comparison
  return s.normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')  // strip diacritics
    .replace(/[\u2010-\u2015\u2212]/g, '-')  // normalize Unicode hyphens/dashes
    .replace(/[^a-zA-Z\s-]/g, '')  // keep only letters, spaces, hyphens
    .toLowerCase()
    .trim();
}

function fuzzyAuthorMatch(claimed, actual) {
  if (!claimed || !actual) return true; // can't compare
  const c = normalizeAuthor(claimed);
  const a = normalizeAuthor(actual);
  // Exact match after normalization
  if (c === a) return true;
  // One contains the other (handles "Galán-Rioja" vs "Rioja" or "Balsalobre-Fernández" vs "Balsalobre-Fernandez")
  if (c.includes(a) || a.includes(c)) return true;
  // Compare just the main surname part (after last hyphen or space)
  const cLast = c.split(/[\s-]+/).pop();
  const aLast = a.split(/[\s-]+/).pop();
  if (cLast === aLast) return true;
  return false;
}

function fuzzyJournalMatch(claimed, actual) {
  if (!claimed || !actual) return true;
  const cn = normalizeStr(claimed).replace(/&amp;/g, '').replace(/[^a-z0-9\s]/g, '').trim();
  const an = normalizeStr(actual).replace(/&amp;/g, '').replace(/[^a-z0-9\s]/g, '').trim();
  // Exact match
  if (cn === an) return true;
  // One contains the other
  if (an.includes(cn) || cn.includes(an)) return true;
  // Check if claimed abbreviation's words appear in the actual full name
  const claimedWords = cn.split(/\s+/).filter(w => w.length > 1);
  const matches = claimedWords.filter(w => an.includes(w));
  if (matches.length >= Math.ceil(claimedWords.length * 0.5)) return true;
  // Check initials-based abbreviation (e.g., "MSSE" → "Medicine Science Sports Exercise")
  if (cn.length <= 6 && !/\s/.test(cn)) {
    const actualWords = an.split(/\s+/).filter(w => w.length > 2);
    const initials = actualWords.map(w => w[0]).join('');
    if (initials === cn || initials.includes(cn)) return true;
  }
  return false;
}

function delay(ms) {
  return new Promise(r => setTimeout(r, ms));
}

function getLineNumber(content, index) {
  return content.slice(0, index).split('\n').length;
}

// --- API calls ---
async function verifyDOI(doi) {
  try {
    const url = `https://api.crossref.org/works/${encodeURIComponent(doi)}?mailto=${CROSSREF_MAILTO}`;
    const res = await fetch(url, { signal: AbortSignal.timeout(10000) });
    if (res.status === 404) return { ok: false, status: 'NOT_FOUND', metadata: null };
    if (!res.ok) return { ok: false, status: `HTTP_${res.status}`, metadata: null };

    const data = await res.json();
    const msg = data.message;

    const authorFamily = msg.author?.[0]?.family || null;
    const dateParts = msg.published?.['date-parts']?.[0]
      || msg['published-print']?.['date-parts']?.[0]
      || msg['published-online']?.['date-parts']?.[0]
      || msg['issued']?.['date-parts']?.[0];
    const year = dateParts?.[0] || null;
    const journal = msg['container-title']?.[0] || msg['short-container-title']?.[0] || null;

    return { ok: true, status: 'OK', metadata: { author: authorFamily, year, journal } };
  } catch (err) {
    return { ok: false, status: err.name === 'TimeoutError' ? 'TIMEOUT' : 'ERROR', metadata: null };
  }
}

async function verifyPMID(pmid) {
  try {
    const url = `https://api.ncbi.nlm.nih.gov/lit/ctxp/v1/pubmed/?format=csl&id=${pmid}`;
    const res = await fetch(url, { signal: AbortSignal.timeout(10000) });
    if (!res.ok) return { ok: false, status: `HTTP_${res.status}`, metadata: null };

    const data = await res.json();
    const authorFamily = data.author?.[0]?.family || null;
    const dateParts = data.issued?.['date-parts']?.[0];
    const year = dateParts?.[0] || null;
    const journal = data['container-title'] || data['container-title-short'] || null;

    return { ok: true, status: 'OK', metadata: { author: authorFamily, year, journal } };
  } catch (err) {
    return { ok: false, status: err.name === 'TimeoutError' ? 'TIMEOUT' : 'ERROR', metadata: null };
  }
}

function compareMetadata(claimed, actual) {
  const issues = [];
  const warnings = [];
  if (actual.author && claimed.author && !fuzzyAuthorMatch(claimed.author, actual.author)) {
    issues.push(`author: "${claimed.author}" vs "${actual.author}"`);
  }
  if (actual.year && claimed.year && claimed.year !== actual.year) {
    if (Math.abs(claimed.year - actual.year) === 1) {
      // ±1 year is common (online-first vs print date) — treat as warning
      warnings.push(`year ±1: ${claimed.year} vs ${actual.year} (online/print?)`);
    } else {
      issues.push(`year: ${claimed.year} vs ${actual.year}`);
    }
  }
  if (actual.journal && claimed.journal && !fuzzyJournalMatch(claimed.journal, actual.journal)) {
    warnings.push(`journal: "${claimed.journal}" vs "${actual.journal}"`);
  }
  return { issues, warnings };
}

// --- Main ---
async function main() {
  const content = await readFile(SLIDES_PATH, 'utf-8');

  const citations = [];

  // Extract DOI citations
  let match;
  DOI_RE.lastIndex = 0;
  while ((match = DOI_RE.exec(content)) !== null) {
    citations.push({
      type: 'DOI',
      id: match[1],
      html: match[2],
      line: getLineNumber(content, match.index),
      displayText: stripHTML(match[2]),
    });
  }

  // Extract PubMed citations
  PMID_RE.lastIndex = 0;
  while ((match = PMID_RE.exec(content)) !== null) {
    citations.push({
      type: 'PMID',
      id: match[1],
      html: match[2],
      line: getLineNumber(content, match.index),
      displayText: stripHTML(match[2]),
    });
  }

  // Detect unverified comments
  const unverified = [];
  UNVERIFIED_RE.lastIndex = 0;
  while ((match = UNVERIFIED_RE.exec(content)) !== null) {
    unverified.push({
      line: getLineNumber(content, match.index),
      text: match[0],
    });
  }

  console.log(`\nFound ${citations.length} citations (${citations.filter(c => c.type === 'DOI').length} DOI, ${citations.filter(c => c.type === 'PMID').length} PubMed)`);
  if (unverified.length > 0) {
    console.log(`Found ${unverified.length} UNVERIFIED comment(s)`);
  }
  console.log('');

  let okCount = 0;
  let brokenCount = 0;
  let mismatchCount = 0;
  let warningCount = 0;
  const errors = [];
  const warns = [];

  for (let i = 0; i < citations.length; i++) {
    const cit = citations[i];
    const claimed = parseDisplayText(cit.html);

    const result = cit.type === 'DOI' ? await verifyDOI(cit.id) : await verifyPMID(cit.id);

    if (!result.ok) {
      brokenCount++;
      errors.push({
        line: cit.line,
        type: cit.type,
        id: cit.id,
        issue: `BROKEN (${result.status})`,
        display: cit.displayText,
        details: null,
      });
      process.stderr.write(`\x1b[31m✗\x1b[0m`);
    } else {
      const { issues, warnings } = compareMetadata(claimed, result.metadata);
      if (issues.length > 0) {
        mismatchCount++;
        errors.push({
          line: cit.line,
          type: cit.type,
          id: cit.id,
          issue: 'MISMATCH',
          display: cit.displayText,
          details: issues.join('; '),
        });
        process.stderr.write(`\x1b[31m✗\x1b[0m`);
      } else if (warnings.length > 0) {
        warningCount++;
        warns.push({
          line: cit.line,
          type: cit.type,
          id: cit.id,
          display: cit.displayText,
          details: warnings.join('; '),
        });
        process.stderr.write(`\x1b[33m~\x1b[0m`);
      } else {
        okCount++;
        process.stderr.write(`\x1b[32m.\x1b[0m`);
      }
    }

    // Rate limiting
    if (i < citations.length - 1) await delay(DELAY_MS);
  }

  console.log('\n');

  // Summary
  console.log('=== CITATION VALIDATION REPORT ===');
  console.log(`  OK:         ${okCount}`);
  console.log(`  Warnings:   ${warningCount}`);
  console.log(`  Broken:     ${brokenCount}`);
  console.log(`  Mismatch:   ${mismatchCount}`);
  console.log(`  Unverified: ${unverified.length}`);
  console.log('');

  if (errors.length > 0) {
    console.log('--- ERRORS (likely wrong DOI) ---');
    for (const p of errors) {
      console.log(`  Line ${p.line} | ${p.type} | ${p.id}`);
      console.log(`    Display: ${p.display}`);
      console.log(`    Issue:   ${p.issue}${p.details ? ' — ' + p.details : ''}`);
      console.log('');
    }
  }

  if (warns.length > 0) {
    console.log('--- WARNINGS (minor discrepancies) ---');
    for (const w of warns) {
      console.log(`  Line ${w.line} | ${w.type} | ${w.id}`);
      console.log(`    Display: ${w.display}`);
      console.log(`    Note:    ${w.details}`);
      console.log('');
    }
  }

  if (unverified.length > 0) {
    console.log('--- UNVERIFIED PLACEHOLDERS ---');
    for (const u of unverified) {
      console.log(`  Line ${u.line}: ${u.text}`);
    }
    console.log('');
  }

  const hasErrors = brokenCount > 0 || mismatchCount > 0 || unverified.length > 0;
  if (!hasErrors && warningCount === 0) {
    console.log('All citations verified successfully.');
  } else if (!hasErrors) {
    console.log('No errors found. Warnings are informational only.');
  }
  // Exit 1 only for errors (broken/mismatch), not for warnings
  process.exit(hasErrors ? 1 : 0);
}

main().catch(err => {
  console.error('Fatal error:', err.message);
  process.exit(2);
});
