export function VerseFigure() {
  return <figure className="diagram">
    <svg role="img" viewBox="0 0 460 326" aria-labelledby="diagram-title diagram-desc">
      <title id="diagram-title">Pure Verse and the external consumer</title>
      <desc id="diagram-desc">Pure Verse reports results in three tiers: Pure Formal, Empirical and Judged. Checked results cross a one-way boundary to a separate consumer such as an RLVR training system.</desc>
      <rect x="1" y="1" width="458" height="202" fill="var(--surface)" stroke="var(--rule-strong)" />
      <text x="18" y="34" fontSize="23" style={{ fontFamily: 'var(--serif)' }}>Pure Verse</text>
      <text x="442" y="33" textAnchor="end" fill="var(--muted)" fontSize="15">Lean 4 checker</text>
      {['Pure Formal', 'Empirical', 'Judged'].map((tier, i) =>
        <g key={tier} transform={`translate(18 ${50 + i * 49})`}>
          <path d="M0 0h424" stroke="var(--rule-strong)" />
          <circle cx="6" cy="25" r="5" fill={['var(--ink)', 'var(--blue)', 'var(--orange)'][i]} />
          <text x="23" y="31">{tier}</text>
          <text x="177" y="31">{['Rules and definitions', 'Pinned evidence', 'Typed Judge receipts'][i]}</text>
        </g>
      )}
      <path d="M0 233h137m186 0h137" stroke="var(--muted)" strokeDasharray="4 4" />
      <path d="M157 203v55m-6-6 6 6 6-6" fill="none" stroke="var(--blue)" strokeWidth="1.5" />
      <text x="175" y="238" fill="var(--blue)" fontSize="16">Checked results</text>
      <rect x="1" y="266" width="458" height="59" fill="none" stroke="var(--rule-strong)" />
      <text x="18" y="303" fontSize="22" style={{ fontFamily: 'var(--serif)' }}>External Consumer</text>
      <text x="442" y="301" textAnchor="end" fill="var(--muted)" fontSize="15">e.g. RLVR training</text>
    </svg>
    <figcaption>Figure 1. The three trust tiers belong to Pure Verse. A downstream system decides how to use the results, not which claims pass.</figcaption>
  </figure>
}
