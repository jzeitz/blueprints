// Called from actions/github-script. Keeps one issue per page in sync with the
// latest axe results: opens/updates an issue when a page fails, closes it when the page passes.
const fs = require('node:fs');

const LABEL = 'accessibility';
const MARKER = '<!-- a11y-bot -->';
const MAX_NODES_PER_RULE = 10;
const MAX_BODY = 60000;

const titleFor = (path) => `Accessibility violations on ${path}`;
const esc = (s) => String(s).replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');
const clip = (s, n) => (s.length > n ? `${s.slice(0, n)}…` : s);

function bodyFor(result, runUrl) {
  const lines = [
    MARKER,
    `Automated [axe-core](https://github.com/dequelabs/axe-core) scan of ${result.url} found ` +
      `**${result.violations.length}** failing rule(s).`,
    '',
    `Latest scan: ${runUrl}`,
    '',
  ];
  for (const v of result.violations) {
    lines.push(`### \`${v.id}\` (${v.impact ?? 'unknown'}): ${v.help}`, '', `[Rule documentation](${v.helpUrl})`, '');
    lines.push('| Element | Problem |', '| --- | --- |');
    for (const n of v.nodes.slice(0, MAX_NODES_PER_RULE)) {
      lines.push(`| \`${esc(clip(n.target, 120))}\` | ${esc(clip(n.summary ?? '', 300))} |`);
    }
    if (v.nodes.length > MAX_NODES_PER_RULE) {
      lines.push('', `…and ${v.nodes.length - MAX_NODES_PER_RULE} more element(s).`);
    }
    lines.push('');
  }
  lines.push('_This issue is updated automatically and closed when the page passes._');
  return clip(lines.join('\n'), MAX_BODY);
}

module.exports = async ({ github, context, core }) => {
  const { owner, repo } = context.repo;
  const runUrl = `${context.serverUrl}/${owner}/${repo}/actions/runs/${context.runId}`;
  const results = JSON.parse(fs.readFileSync('.github/a11y/results.json', 'utf8'));

  try {
    await github.rest.issues.getLabel({ owner, repo, name: LABEL });
  } catch {
    await github.rest.issues.createLabel({ owner, repo, name: LABEL, color: '5319e7', description: 'Automated accessibility findings' });
  }

  const open = await github.paginate(github.rest.issues.listForRepo, { owner, repo, state: 'open', labels: LABEL, per_page: 100 });
  const byTitle = new Map(open.filter((i) => i.body?.includes(MARKER)).map((i) => [i.title, i]));

  let failing = 0;
  for (const r of results) {
    const title = titleFor(r.path);
    const existing = byTitle.get(title);
    if (r.violations.length > 0) {
      failing++;
      const body = bodyFor(r, runUrl);
      if (existing) {
        await github.rest.issues.update({ owner, repo, issue_number: existing.number, body });
        core.info(`Updated #${existing.number} ${title}`);
      } else {
        const { data } = await github.rest.issues.create({ owner, repo, title, body, labels: [LABEL] });
        core.info(`Opened #${data.number} ${title}`);
      }
    } else if (existing) {
      await github.rest.issues.createComment({ owner, repo, issue_number: existing.number, body: `Page passes as of ${runUrl}. Closing.` });
      await github.rest.issues.update({ owner, repo, issue_number: existing.number, state: 'closed', state_reason: 'completed' });
      core.info(`Closed #${existing.number} ${title}`);
    }
  }

  if (failing > 0) core.setFailed(`${failing} page(s) have accessibility violations.`);
};
