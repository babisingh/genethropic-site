---
title: How some ancient introns survive 600 million years of intron loss
short: How ancient introns survive
date: 2026-12-11
label: study 1
summary: Flies, worms, fungi and amoebae deleted most of the introns in their genes, while humans kept theirs. Tracing 591,901 intron positions across 19 species shows which ancient introns survived, and why: they could not be cut out cleanly.
image: images/introns-keystone.png
---

<style>
/* This entry's charts and boxes. The writing itself uses the b.logs styles. */
.post-body { --bg: #ffffff; --mute: #5d5170; --rule: #d9dfe8; --blue: #1d6fa5; --red: #d62718; --grey: #a9b3bb; }
.post-body .lede { font-size: 19px; line-height: 1.55; color: var(--ink); }
.post-body .findings { background: var(--paper); border-radius: 12px; padding: 22px 26px 24px; }
.post-body .findings h3 { margin-top: 0; }
.post-body .findings ul { list-style: none; margin: 14px 0 0; padding: 0; display: grid; gap: 12px; }
.post-body .findings li { margin: 0; padding-left: 14px; border-left: 3px solid var(--violet); }
.post-body .jump { font-size: 15px; line-height: 1.9; color: var(--ink-soft); }
.post-body .jump a { white-space: nowrap; }
.post-body .specialist { border-left: 3px solid var(--olive); padding-left: 18px; font-size: 14.5px; line-height: 1.6; color: var(--ink-soft); }
.post-body .specialist h3 { margin: 0 0 6px; font-family: var(--body); font-size: 14.5px; letter-spacing: 0; color: var(--ink); }
.post-body .specialist p + p { margin-top: 8px; }

/* A chart sits on a white card, like the pictures in the other entries. */
.post-body .chart { background: var(--bg); border: 1px solid var(--line); border-radius: 8px; padding: 20px 20px 16px; font-family: var(--body); font-size: 14px; line-height: 1.4; color: var(--ink); }
.post-body figcaption i { font-style: normal; font-weight: 700; }
.post-body .fig { position: relative; min-height: 340px; }
.post-body .fig > svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.post-body #heroFig { min-height: 360px; }
.post-body .chart svg text { font: 13px var(--body); fill: var(--mute); paint-order: stroke; stroke: var(--bg); stroke-width: 4px; stroke-linejoin: round; }
.post-body .chart svg .lab { fill: var(--ink); }
.post-body .chart svg .red { fill: var(--red); font-weight: 700; }
.post-body .legend { display: flex; flex-wrap: wrap; gap: 8px 20px; margin-bottom: 14px; color: var(--mute); }
.post-body .legend i { display: inline-block; width: 12px; height: 12px; border-radius: 3px; margin-right: 7px; vertical-align: -1px; }
.post-body .grp + .grp { margin-top: 18px; }
.post-body .grp h4 { margin: 0 0 6px; font-size: 14px; font-weight: 700; color: var(--ink); }
.post-body .br { display: grid; grid-template-columns: minmax(0, 13em) minmax(0, 1fr) 4.2em; gap: 10px; align-items: center; margin: 4px 0; }
.post-body .br .t { height: 14px; min-width: 2px; border-radius: 0 4px 4px 0; }
.post-body .br .n, .post-body .dw .n { text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; color: var(--ink); }
.post-body .br .l, .post-body .dw .l { line-height: 1.3; overflow-wrap: anywhere; color: var(--mute); }
.post-body .dw { display: grid; grid-template-columns: minmax(0, 13em) minmax(0, 1fr) 10em; gap: 10px; align-items: center; min-height: 34px; margin: 2px 0; }
.post-body .dw .tr { position: relative; height: 28px; }
.post-body .dw .ax { position: absolute; top: 0; bottom: 0; width: 1px; background: var(--rule); }
.post-body .dw .wh { position: absolute; top: 13px; height: 2px; border-radius: 2px; }
.post-body .dw .dot { position: absolute; top: 8px; width: 12px; height: 12px; margin-left: -6px; border-radius: 50%; box-shadow: 0 0 0 2px var(--bg); }
.post-body .dw small { font-size: 13px; color: var(--mute); }
.post-body .scale { display: grid; grid-template-columns: minmax(0, 13em) minmax(0, 1fr) 10em; gap: 10px; font-size: 13px; color: var(--mute); }
.post-body .scale div { position: relative; height: 20px; }
.post-body .scale div span { position: absolute; transform: translateX(-50%); white-space: nowrap; }
.post-body .tip { position: absolute; z-index: 3; pointer-events: none; padding: 6px 9px; border-radius: 6px; background: var(--ink); color: var(--bg); font-family: var(--body); font-size: 13px; line-height: 1.4; white-space: nowrap; opacity: 0; transition: opacity .12s; }

/* The table of ideas that were tested. */
.post-body table.stack { width: 100%; font-size: 14.5px; line-height: 1.45; }
.post-body .stack td { vertical-align: top; }
.post-body .stack td.v { font-weight: 700; }
.post-body .stack td.no { color: var(--ink-faint); }
.post-body .stack td.yes { color: var(--violet); }

/* The "delete an intron" explainer. */
.post-body .mech h3 { margin: 0 0 12px; font-family: var(--body); font-size: 16px; letter-spacing: 0; }
.post-body .ctl { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 14px; }
.post-body .ctl button { min-height: 44px; padding: 0 16px; border: 2px solid var(--ink); border-radius: 6px; background: var(--bg); color: var(--ink); font: 700 15px var(--body); cursor: pointer; }
.post-body .ctl button[aria-pressed="true"] { background: var(--lilac); }
.post-body .ctl button.go { background: var(--violet); border-color: var(--violet); color: var(--paper); }
.post-body .ctl button.go:hover { background: var(--plum); border-color: var(--plum); }
.post-body .seq { display: flex; flex-wrap: wrap; row-gap: 10px; padding: 14px 0 8px; font: 400 clamp(14px, 1.9vw, 17px)/1 "IBM Plex Mono", ui-monospace, Menlo, monospace; }
.post-body .seq span { display: inline-block; width: 1.15em; max-width: 1.2em; padding: 6px 0; overflow: hidden; text-align: center; transition: max-width .7s ease, opacity .5s ease, padding .7s; }
.post-body .seq .e { background: color-mix(in srgb, var(--blue) 16%, transparent); color: var(--ink); }
.post-body .seq .i { background: color-mix(in srgb, var(--grey) 18%, transparent); color: var(--mute); }
.post-body .seq .r { box-shadow: inset 0 -3px 0 var(--red); color: var(--red); font-weight: 700; }
.post-body .seq .x { background: color-mix(in srgb, var(--red) 14%, transparent); color: var(--red); }
.post-body .mech.cut .seq .i { max-width: 0; padding-inline: 0; opacity: 0; }
.post-body .keys { display: flex; flex-wrap: wrap; gap: 6px 18px; margin-top: 6px; font-size: 13px; color: var(--mute); }
.post-body .keys span::before { content: ""; display: inline-block; width: 12px; height: 12px; margin-right: 6px; border-radius: 2px; vertical-align: -1px; background: var(--c); }
.post-body .out { min-height: 3em; margin-top: 8px; font-size: 15px; line-height: 1.5; }
.post-body .out.bad b { color: var(--red); }

/* The end of the entry. */
.post-body .takeaways { display: grid; grid-template-columns: repeat(auto-fit, minmax(15em, 1fr)); gap: 20px 32px; }
.post-body .takeaways div { border-top: 2px solid var(--olive); padding-top: 12px; font-size: 15.5px; line-height: 1.55; }
.post-body .takeaways b { display: block; margin-bottom: 4px; font-family: var(--display); font-size: 18px; letter-spacing: -0.01em; color: var(--ink); }
.post-body .limits, .post-body .sources { font-size: 15px; line-height: 1.6; color: var(--ink-soft); }

@media (max-width: 600px) {
  .post-body .chart { padding: 16px 14px 12px; }
  .post-body #heroFig { min-height: 330px; }
  .post-body .br { grid-template-columns: minmax(0, 8.5em) minmax(0, 1fr) 3.8em; }
  .post-body .dw, .post-body .scale { grid-template-columns: minmax(0, 8.5em) minmax(0, 1fr) 5.4em; }
  .post-body .dw small { display: none; }
  .post-body #k4 .scale span:nth-child(even), .post-body #rl .scale span:nth-child(odd) { display: none; }
  .post-body .stack thead { display: none; }
  .post-body .stack tr { display: grid; padding-block: 10px; border-bottom: 1px solid var(--line); }
  .post-body .stack td { border: 0; padding: 3px 0; }
  .post-body .stack td::before { content: attr(data-l); display: block; font-size: 12.5px; font-weight: 400; color: var(--ink-faint); }
}
@media (prefers-reduced-motion: reduce) { .post-body .seq span, .post-body .tip { transition: none; } }
</style>

<p class="lede">Flies, worms, fungi and amoebae deleted most of the introns in their genes, while humans kept theirs. Tracing 591,901 intron positions across 19 species shows which ancient introns survived the deletions, and points to a simple reason: they could not be cut out cleanly.</p>

<figure>
<div class="chart">
<div class="fig" id="heroFig"><svg id="hero" role="img" aria-label="One gene drawn in seven species. Humans, mice and sponges keep all nine introns. Flies, worms, fission yeast and Dictyostelium keep only a few, and all of them keep the second intron, the keystone."></svg></div>
</div>
<figcaption>Illustration: one gene, seven species. Each small hat is an intron; a closed bar means it was lost. <i style="color:var(--red)">The red column</i> marks a keystone: kept by every lineage, even the ones that lost almost everything else.</figcaption>
</figure>

<div class="findings">
<h3>Key findings</h3>
<ul>
<li><b>Loss, not gain.</b> The common ancestor of flies and worms deleted <b>47%</b> of the intron positions it inherited. The human lineage lost about 0.5% since splitting from mouse.</li>
<li><b>Deleted introns leave a fading mark.</b> The DNA letters left at a deleted intron's site fade by about half in <b>200 to 300 million years</b>.</li>
<li><b>Some introns are never deleted.</b> <b>186</b> ancient introns survived in all three intron-deleting lineages, where chance predicts 159.</li>
<li><b>Two letters decide.</b> Of introns deleted everywhere, <b>65%</b> sat right after an exon ending in AG. Of the survivors, only <b>30%</b> did.</li>
</ul>
</div>

<p class="jump"><b>In this study:</b> <a href="#motivation">Motivation</a> · <a href="#primer">The basics</a> · <a href="#fingerprint">A fingerprint</a> · <a href="#losers">Who deletes</a> · <a href="#scars">Scars</a> · <a href="#keystones">Keystones</a> · <a href="#notwhy">Not why</a> · <a href="#letters">Two letters</a> · <a href="#now">Caught in the act</a> · <a href="#end">Conclusion</a></p>

<h2 id="motivation">Motivation: a Shazam for genes</h2>

<p>I started this study with a simple question, drawing a parallel from how Shazam works for songs. Shazam can name a song from a few noisy seconds, not by matching every note, but by recognising a fingerprint that survives the noise. Do genes have a fingerprint like that? Together with Claude, I set up this study to find out.</p>

<p>Related genes in different species drift apart letter by letter, until standard search tools no longer see that they are related. But genes also have a layout. They are interrupted by <b>introns</b>, pieces cut out before the gene is read, and the positions of those cuts change very slowly. My hope was that this pattern of cuts could identify a gene's relatives even after its letters had changed beyond recognition.</p>

<p>It partly did. The layout recognised relatives across hundreds of millions of years, but not in the most distant cases. The reason it failed was more interesting than the fingerprint: flies, worms, yeasts and amoebae had deleted many of their introns. Which introns survived, and why, became the main question of the study.</p>

<aside class="specialist">
<h3>The first question, in numbers</h3>
<p>Pre-registered benchmark over 171 species pairs. Twilight-zone queries: the true ortholog is in the truth set but DIAMOND does not find it.</p>
<p>There, gene layout put the ortholog in the top 10 for 1.09% of queries, against 0.20% for a matched control. Formally positive, practically small. Adding layout to sequence-based rescoring added nothing measurable.</p>
<p>Outside the twilight zone the signal is large; the next sections show where it holds and where it breaks.</p>
</aside>

<h2 id="primer">Genes come with pieces that get cut out</h2>

<p>Think of a gene as a recipe. Before the cell reads it, a machine called the spliceosome snips out stretches of text that are not part of the instructions. Those stretches are <b>introns</b>; the pieces kept and joined together are <b>exons</b>. A human gene has about nine introns on average, and the exons between them are short, usually around a hundred letters.</p>

<p>Where an intron sits is surprisingly stable. Human and mouse place their introns at the same spots in almost every gene, and many intron positions are shared between humans and plants, whose last common ancestor lived well over a billion years ago. That means a gene's pattern of cuts is an inherited family trait, like the layout of a house that survives many renovations.</p>

<aside class="specialist">
<h3>For bioinformaticians</h3>
<p>19 species from Ensembl 116 and Ensembl Genomes 63, from human to Bigelowiella; one canonical transcript per protein-coding gene; truth set from pan-Compara orthologs; divergence times from TimeTree 5.</p>
<p>An intron position is a residue plus phase (0, 1, 2) on the protein, so positions can be compared through protein alignments regardless of intron length.</p>
<p>Every main test was pre-registered: written down and committed to the repository before its result was computed. Scoping runs and post hoc checks are labelled as such.</p>
</aside>

<h2 id="fingerprint">The pattern of cuts is a family fingerprint, up to about 750 million years</h2>

<p>We reduced every gene to a sequence-free sketch: where along the protein each intron falls and in which phase. Then, for each gene, we asked whether its true relative in another species (its ortholog) ranks in the top 10 among thousands of candidates by sketch similarity alone.</p>

<p>Between species 100 to 500 million years apart, the sketch finds the ortholog 60% of the time. A strong control that knows the protein's length and exon count manages 17%. The signal holds across intron-rich animals all the way to sponges, and within land plants.</p>

<p>It fades beyond a billion years, and reading the sequence itself is better at every depth. So gene shape is real inherited information, but a second witness, not a replacement for sequence search.</p>

<aside class="specialist">
<h3>How it was measured</h3>
<p>Representation: phase-aware intron positions on the normalised coding axis. Top-10 hit rate over all test queries. Size control: exon count plus protein length. Sequence search: DIAMOND.</p>
<p>Representations that keep intron lengths failed against the size control; what carries the signal is position and phase on the protein.</p>
<p>Raw intron-position overlap (Dice): 0.99 human vs mouse, 0.88 at 100 to 500 My, 0.24 at 500 to 1,000 My, 0.09 beyond. Every pair still shares introns at 8 to 145 times chance.</p>
</aside>

<figure>
<div class="chart">
<div class="legend"><span><i style="background:var(--grey)"></i>Sequence search</span><span><i style="background:var(--blue)"></i>Gene shape only</span><span><i style="background:color-mix(in srgb,var(--grey) 45%,transparent)"></i>Size control (exon count and protein length)</span></div>
<div class="bars" id="retr"></div>
</div>
<figcaption>Share of genes whose true relative ranks in the top 10 candidates, by how long ago the two species split.</figcaption>
</figure>

<h2 id="losers">Some lineages delete introns on a grand scale</h2>

<p>The fingerprint fails sharply whenever a fly, a worm, a yeast or the amoeba Dictyostelium is involved. To see why, we reconstructed the history of 591,901 intron positions across a species tree, marking where each one was gained and where it was lost.</p>

<p>The answer is loss, not gain. The common ancestor of flies and worms deleted almost half of the intron positions it inherited, and the fungal and amoeba lineages deleted even more. Since our last common ancestor with mice, the human lineage lost about half a percent and gained almost nothing.</p>

<p>Mammals may be locked in: in genomes with long introns, the splicing machinery finds exons by their short size, and a loss is tolerated only where the merged exon stays short.</p>

<aside class="specialist">
<h3>Method</h3>
<p>Presence and absence per site per species from protein-anchored alignments to 18,983 human genes; Dollo parsimony on the species tree. Loss rate = losses over ancestral sites observable below the branch.</p>
<p>Raw gains on single-species branches are inflated by alignment gaps; a stricter "confident gain" count removes 85 to 99% of them. The Arabidopsis-anchored map agrees.</p>
<p>Exon-length ceiling: in long-intron species each doubling of the exon a loss would create cuts the odds of loss to 0.43 times.</p>
</aside>

<figure>
<div class="chart">
<div class="legend"><span><i style="background:var(--red)"></i>Intron-losing lineages</span><span><i style="background:var(--blue)"></i>Intron-keeping lineages</span></div>
<div class="bars" id="loss"></div>
</div>
<figcaption>Share of inherited intron positions lost on each branch of the tree (human-anchored map).</figcaption>
</figure>

<h2 id="scars">A deleted intron leaves a scar, and the scar fades on a clock</h2>

<p>Introns start with the letters GT and end with AG, and the exon letters on either side of a real junction tend to read AG|G. When an intron is cleanly deleted, those flanking exon letters stay behind in the now-continuous coding sequence, like a seam in fabric.</p>

<p>At sites where a species lost an intron, its DNA still reads AG|G 11.5% more often than matched controls with the same protein. Then the seam fades. The younger the loss, the stronger the scar: mouse keeps two thirds of the signal; zebrafish a quarter; flies and worms, whose losses are 600 million years or more old, almost none.</p>

<p>As far as our literature check went, the time course of this scar across lineages has not been described before.</p>

<aside class="specialist">
<h3>Method</h3>
<p>Observed over expected AG|G at 52,535 lost sites, controls matched on phase and amino acids, so the excess sits in synonymous letters: 1.115 [1.095, 1.134]. Real junctions reach 2.05.</p>
<p>"Signal left" = (O/E at lost sites minus 1) over (O/E at retained junctions minus 1), per terminal branch. Spearman rho with branch age about -0.83 (p about 2e-5). Branch age is an upper bound on each loss's age; the sponge is the one clear outlier.</p>
</aside>

<figure>
<div class="chart">
<div class="fig" id="scarFig" style="min-height:380px"><svg id="scar" role="img" aria-label="Scatter of 18 species: junction scar signal left at lost intron sites against the age of the branch. Signal falls from 67% in mouse at 84 million years to near zero beyond 600 million years."></svg><div class="tip" id="scarTip"></div></div>
</div>
<figcaption>Each dot is one species' own branch. Hover or tap a dot for its values.</figcaption>
</figure>

<h2 id="keystones">Keystones: the same old introns survive in every deleting lineage</h2>

<p>Three lineages became heavy intron-deleters independently: the fly and worm branch, the fungi, and Dictyostelium. We took 3,095 intron positions that already existed in the ancestor of all of them and asked which ones survived in all three.</p>

<p>186 did, against 159 expected if survival were independent in each lineage, after allowing for each gene's own survival rate and for the known tendency of introns near the start of a gene to last longer. We call these <b>keystones</b>.</p>

<p>The effect is modest, but it is robust. It reappears when the map is built from Arabidopsis instead of human, and keystones are protected in lineages that were never part of the definition: wherever losses happen at all, keystones are lost less often than other ancient introns, and the gap survives a comparison within the same gene regions.</p>

<aside class="specialist">
<h3>Method</h3>
<p>Null: permute survival within gene x relative-position tercile. O/E 1.17, p = 0.0005; one gene per family gives the same O/E (paralogs only shrink p). Arabidopsis reference: 237 vs 201, O/E 1.18.</p>
<p>Protection outside the defining lineages (K4): 9% of keystones absent across 13 other species against 19% of other ancient introns, O/E 0.88 within the same gene regions, p = 0.001.</p>
</aside>

<figure>
<div class="chart">
<div class="legend"><span><i style="background:var(--red);border-radius:50%"></i>Keystones</span><span><i style="background:var(--grey);border-radius:50%"></i>Other ancient introns</span></div>
<div id="k4"></div>
</div>
<figcaption>Share of ancient introns lost in species outside the three defining lineages. Vertebrates lose almost nothing, so they are not shown.</figcaption>
</figure>

<h2 id="notwhy">What keystones are not</h2>

<p>The obvious guess is that keystones do something useful. Introns near the start of a gene can boost its expression; some introns mark the edges of protein domains; some carry tiny RNA genes; some are spliced in alternative ways. We tested each idea against introns in the same part of the same genes.</p>

<p>Every one came back empty. Keystones do sit where expression-boosting introns sit, near the start of the gene, but introns next to them in the same place carry just as many enhancing motifs. Whatever protects them has to act within a few dozen codons of the intron itself: simulations showed that any broader regional protection could not produce the excess we see.</p>

<aside class="specialist">
<h3>Why compare within genes</h3>
<p>Keystones are biased to the 5' end and to nuclear genes. Comparing them with random introns would rediscover those biases. All tests here hold gene and position tercile fixed and keep one gene per family.</p>
</aside>

<table class="stack">
<thead><tr><th>Idea</th><th>What was measured</th><th>Keystones vs same-region introns</th><th>Verdict</th></tr></thead>
<tbody id="neg"></tbody>
</table>

<h2 id="letters">The answer is in two letters at the junction</h2>

<p>The first property that does separate kept from lost introns sits right at the cut. Introns whose upstream exon ends in AG, or whose downstream exon starts with G, are the ones that get deleted. Among introns lost in all three lineages, 65% follow an exon ending in AG. Among keystones, 30%.</p>

<p>The likely reason is mechanical. Because introns themselves end in AG and start with G, those exon letters create a tiny repeat on both sides of the intron. A DNA break repaired by lining up short matching letters can then remove exactly the intron and nothing else. Without the repeat, the repair misses by a letter or two, breaks the protein, and natural selection throws that version away. The intron stays.</p>

<p>Keystones are not special introns. They are introns that were hard to delete cleanly.</p>

<aside class="specialist">
<h3>Method</h3>
<p>Outcome: retention score, the number of the three losing lineages that kept the site (0 to 3). Statistic: slope of score on junction microhomology within gene x tercile. Human -0.125 SD, Arabidopsis -0.141, rice -0.174, all p = 0.0005; holds within phase strata.</p>
<p>Post hoc: the effect is carried entirely by the exonic consensus letters. Extra matching beyond AG|G adds nothing. Intron length also matters: short introns are lost more (human and Arabidopsis, not rice).</p>
</aside>

<figure>
<div class="chart mech" id="mech">
<h3>Try it: delete an intron</h3>
<div class="ctl" role="group" aria-label="Junction letters">
<button type="button" id="bRep" aria-pressed="true">Exon ends in AG</button>
<button type="button" id="bNo" aria-pressed="false">Exon ends in CT</button>
<button type="button" class="go" id="bCut">Delete the intron</button>
</div>
<div class="seq" id="seq" aria-live="polite"></div>
<div class="keys"><span style="--c:color-mix(in srgb,var(--blue) 35%,transparent)">Exon</span><span style="--c:color-mix(in srgb,var(--grey) 40%,transparent)">Intron</span><span style="--c:var(--red)">Repeated letters</span></div>
<p class="out" id="out"></p>
</div>
<figcaption>Schematic sequence, shortened for display.</figcaption>
</figure>

<figure>
<div class="chart">
<div class="fig" id="agFig" style="min-height:330px"><svg id="ag" role="img" aria-label="Share of introns whose upstream exon ends in AG, by how many of the three losing lineages kept the intron. Human: 65% at zero, 51% at one, 30% at two and 30% at three. Arabidopsis and rice follow almost the same line."></svg></div>
</div>
<figcaption>Share of introns whose upstream exon ends in AG, by how many of the three deleting lineages kept them. The same slope appears whether the reference genome is human or a plant.</figcaption>
</figure>

<h2 id="now">Caught in the act: recent losses in close relatives</h2>

<p>An explanation built on 600-million-year-old events should also predict what happens today. So we wrote down four predictions in advance and checked them on recent losses among 12 fruit flies, 5 nematodes and 4 fission yeasts.</p>

<p>All four held. Flies and worms lose introns mostly where the AG|G letters are present. Fission yeasts barely care, which fits their different method: they remove introns by copying a spliced RNA back into the genome, which needs no repeat. Neighbouring introns lost together, the signature of that copy-back route, show a weaker effect, and messy, imprecise losses carry fewer of the letters.</p>

<p>The repeat explains what is deleted today in flies and worms, and the same letters mark which introns survived for hundreds of millions of years.</p>

<aside class="specialist">
<h3>Method</h3>
<p>Losses shared by two or more species (979 fly, 720 worm, 106 yeast). Letters = upstream exon ends AG plus downstream exon starts G (0 to 2), read on the closest species that keeps the intron.</p>
<p>L1 ratio 1.32, p = 0.0005; L2 difference animals vs yeasts +0.19 [0.12, 0.26]; L3 isolated vs contiguous +0.18; L4 precise vs imprecise +0.23. L1 replicates van Schendel and Tijsterman (2013); L2 to L4 are, as far as we found, new.</p>
</aside>

<figure>
<div class="chart">
<div class="legend"><span><i style="background:var(--red);border-radius:50%"></i>Loss by deletion expected</span><span><i style="background:var(--blue);border-radius:50%"></i>Loss by RNA copy-back expected</span><span><i style="background:var(--grey);border-radius:50%"></i>Mixed</span></div>
<div id="rl"></div>
</div>
<figcaption>Extra junction letters at recently lost sites, compared with kept introns in the same gene and branch, with 95% intervals. Zero means no preference.</figcaption>
</figure>

<h2 id="end">What survives is what could not be cut cleanly</h2>

<p>The layout of introns is a genuine inherited trait, readable without a single letter of sequence across 750 million years of animal evolution. Some lineages tore that layout down. The ancient introns that resisted, in flies, in fungi and in an amoeba alike, were not chosen for a job. Most of them lacked the two matching letters that make a clean deletion possible, so removing them tended to break the gene, and those broken versions did not last.</p>

<div class="takeaways">
<div><b>Shape is inherited</b>Intron positions alone recognise a gene's relatives far above chance up to about 750 million years, then fade.</div>
<div><b>Loss, not gain</b>Flies, worms, fungi and Dictyostelium deleted half or more of their ancient introns; humans kept theirs.</div>
<div><b>Scars tell time</b>A deleted intron leaves AG|G letters that fade by about half in 200 to 300 million years.</div>
<div><b>Mechanism, not function</b>Keystones survive because the deletion machinery needs a two-letter repeat they lack.</div>
</div>

<p class="limits">Limits. The effects are real but modest: keystones are 17% above chance, not a separate class. Present-day junction letters stand in for ancestral ones. Recent losses can include annotation errors, and the yeast comparison rests on few losses. Whether a minority of keystones also carry conserved sequence inside them is still open; in flies about 12% of ancient intron bodies stay conserved across the genus, in fission yeasts almost none.</p>

<h3 id="sources">Data and sources</h3>

<ul class="sources">
<li>Genomes, annotations and orthologs: <a href="https://www.ensembl.org">Ensembl</a> release 116 and <a href="https://ensemblgenomes.org">Ensembl Genomes</a> release 63, pan-Compara homologies.</li>
<li>Divergence times: <a href="https://timetree.org">TimeTree 5</a>. Sequence search: DIAMOND. Expression: GTEx v10 and the Arabidopsis atlas E-MTAB-7978.</li>
<li>van Schendel R, Tijsterman M (2013). Microhomology-mediated intron loss during metazoan evolution. Genome Biology and Evolution 5:1212-1219.</li>
<li>Pre-registrations, code and full results are kept in the study repository: FINDINGS sections 1 to 23.</li>
</ul>

<script>
{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const pct=v=>(v*100).toFixed(v<0.1?1:0)+'%';

/* Hero: one gene in seven species (illustrative) */
const HP=[.08,.17,.27,.36,.47,.58,.68,.79,.9],KEY=1;
const HS=[["Human",[1,1,1,1,1,1,1,1,1]],["Mouse",[1,1,1,1,1,1,1,1,1]],["Sponge",[1,1,1,1,1,1,0,1,1]],["Fly",[1,1,0,0,1,0,0,0,0]],["Worm",[0,1,0,1,0,1,0,0,0]],["Fission yeast",[0,1,0,0,0,0,0,0,0]],["Dictyostelium",[1,1,1,0,0,0,0,0,0]]];
const hs=$('hero');
const drawHero=()=>{
  const W=hs.clientWidth,H=hs.clientHeight;if(!W)return;
  const L=W<520?92:118,R=10,T=40,B=10,rh=(H-T-B)/HS.length,x=f=>L+f*(W-L-R);
  let o=`<rect x="${x(HP[KEY])-13}" y="${T-12}" width="26" height="${H-T+4}" rx="6" fill="var(--red)" opacity=".13"/>`;
  o+=`<text x="${x(HP[KEY])}" y="${T-20}" text-anchor="middle" class="red">keystone</text>`;
  o+=`<text x="${x(.58)}" y="${T-20}" text-anchor="middle">${W<520?'introns':'introns at shared positions'}</text>`;
  HS.forEach(([n,p],r)=>{
    const cy=T+rh*r+rh*.62,lose=r>2;
    o+=`<text x="${L-12}" y="${cy+4}" text-anchor="end" class="lab">${esc(n)}</text>`;
    let cuts=[0];HP.forEach((f,i)=>{if(p[i])cuts.push(f)});cuts.push(1);
    for(let k=0;k<cuts.length-1;k++){const a=x(cuts[k])+(k?4:0),b=x(cuts[k+1])-(k<cuts.length-2?4:0);o+=`<rect x="${a}" y="${cy-5}" width="${Math.max(b-a,1)}" height="10" rx="3" fill="var(--blue)"/>`}
    HP.forEach((f,i)=>{const cx=x(f);
      if(p[i]){const c=i===KEY&&lose?'var(--red)':'var(--ink)';o+=`<path d="M${cx-7} ${cy-5} L${cx} ${cy-Math.min(17,rh*.42)} L${cx+7} ${cy-5}" fill="none" stroke="${c}" stroke-width="1.6" stroke-linejoin="round"/>`}
      else o+=`<circle cx="${cx}" cy="${cy+10}" r="1.8" fill="var(--grey)"/>`});
    if(r===2)o+=`<line x1="${L-4}" x2="${W-R}" y1="${cy+rh*.38}" y2="${cy+rh*.38}" stroke="var(--rule)" stroke-dasharray="3 4"/>`;
  });
  hs.innerHTML=o;
};
const roH=new ResizeObserver(drawHero);roH.observe(hs);

/* Retrieval: top-10 hit rate by divergence */
const RT=[["100 to 500 million years",.95,.60,.17],["500 to 1,000 million years",.86,.21,.03],["Over 1 billion years",.76,.016,.013]];
const bar=(l,v,c)=>`<div class="br"><span class="l">${l}</span><div><div class="t" style="width:${v*100}%;background:${c}"></div></div><span class="n">${pct(v)}</span></div>`;
$('retr').innerHTML=RT.map(([b,d,a,s])=>`<div class="grp"><h4>${b}</h4>${bar('Sequence search',d,'var(--grey)')}${bar('Gene shape only',a,'var(--blue)')}${bar('Size control',s,'color-mix(in srgb,var(--grey) 45%,transparent)')}</div>`).join('');

/* Loss rate by branch */
const LS=[["Dictyostelium",62.1,1],["Fungi (ancestor)",62.0,1],["Fly and worm ancestor",46.7,1],["Fly (own branch)",27.9,1],["Worm (own branch)",18.3,1],["Vertebrate ancestor",9.9,0],["Animal ancestor",2.9,0],["Mammal ancestor",1.0,0],["Human (own branch)",0.5,0],["Mouse (own branch)",0.1,0]];
$('loss').innerHTML=LS.map(([n,v,k])=>`<div class="br"><span class="l">${n}</span><div><div class="t" style="width:${v/65*100}%;background:${k?'var(--red)':'var(--blue)'}"></div></div><span class="n">${v.toFixed(1)}%</span></div>`).join('');

/* Scar decay scatter */
const SC=[["Mouse",84,67.1],["Arabidopsis",160,53.3],["Rice",160,37.9],["Chicken",319,55.7],["Xenopus",352,41.1],["Zebrafish",435,24.5],["Physcomitrium (moss)",483,27.2],["Fission yeast",528,14.2],["Neurospora",528,21.7],["Octopus",608,2.8],["Sea urchin",627,11.5],["Hydra",682,3.6],["Sponge",750,27.8],["Fly",853,-2.1],["Worm",853,2.7],["Chlamydomonas",974,11.1],["Dictyostelium",1455,8.8],["Bigelowiella",1455,1.6]];
const SL={"Mouse":[8,4],"Chicken":[8,-6],"Zebrafish":[8,4],"Sponge":[8,-8],"Fly":[0,18],"Dictyostelium":[-8,-10]};
const ss=$('scar'),tip=$('scarTip');let pts=[];
const drawScar=()=>{
  const W=ss.clientWidth,H=ss.clientHeight;if(!W)return;
  const m={l:46,r:14,t:18,b:46},x=v=>m.l+v/1500*(W-m.l-m.r),y=v=>m.t+(70-v)/75*(H-m.t-m.b);
  let o='';
  [0,20,40,60].forEach(v=>{o+=`<line x1="${m.l}" x2="${W-m.r}" y1="${y(v)}" y2="${y(v)}" stroke="var(--rule)" ${v?'':'stroke-width="1.5"'}/><text x="${m.l-8}" y="${y(v)+4}" text-anchor="end">${v}%</text>`});
  const xt=W<520?[0,500,1000,1500]:[0,250,500,750,1000,1250,1500];
  xt.forEach(v=>{o+=`<text x="${x(v)}" y="${H-m.b+20}" text-anchor="middle">${v}</text>`});
  o+=`<text x="${(m.l+W-m.r)/2}" y="${H-6}" text-anchor="middle">Age of the species' own branch, million years</text>`;
  o+=`<line x1="${m.l}" x2="${W-m.r}" y1="${y(50)}" y2="${y(50)}" stroke="var(--red)" stroke-dasharray="4 5" opacity=".7"/>`;
  o+=`<text x="${W-m.r}" y="${y(50)-8}" text-anchor="end" class="red">${W<520?'half the signal':'half of a real junction\'s signal'}</text>`;
  pts=SC.map(([n,a,v])=>({n,a,v,cx:x(a),cy:y(v)}));
  pts.forEach(p=>{o+=`<circle cx="${p.cx}" cy="${p.cy}" r="6" fill="var(--blue)" stroke="var(--bg)" stroke-width="2"/>`;
    const s=SL[p.n];if(s&&!(W<520&&(p.n==='Chicken'||p.n==='Zebrafish'))){const an=s[0]<0?'end':'start';o+=`<text x="${p.cx+s[0]}" y="${p.cy+s[1]}" text-anchor="${an}" class="lab">${esc(p.n)}</text>`}});
  ss.innerHTML=o;
};
const roS=new ResizeObserver(drawScar);roS.observe(ss);
const hover=e=>{
  const r=ss.getBoundingClientRect(),mx=e.clientX-r.left,my=e.clientY-r.top;
  let best=null,bd=28;pts.forEach(p=>{const d=Math.hypot(p.cx-mx,p.cy-my);if(d<bd){bd=d;best=p}});
  if(!best){tip.style.opacity=0;return}
  tip.textContent=`${best.n}: ${best.v.toFixed(1)}% left after ${best.a} My`;
  const tw=tip.offsetWidth;tip.style.left=Math.min(Math.max(best.cx-tw/2,0),r.width-tw)+'px';tip.style.top=(best.cy-40)+'px';tip.style.opacity=1;
};
ss.addEventListener('pointermove',hover);ss.addEventListener('pointerdown',hover);ss.addEventListener('pointerleave',()=>{tip.style.opacity=0});

/* K4 protection dumbbells */
const K4=[["Bigelowiella",19,51],["Moss (Physcomitrium)",10,31],["Rice",11,26],["Arabidopsis",13,25],["Sponge",9,22],["Octopus",7,17]];
const sc=v=>v/55*100;
const scaleRow=(ticks,f,lab)=>`<div class="scale"><i></i><div>${ticks.map(t=>`<span style="left:${f(t)}%">${lab(t)}</span>`).join('')}</div><i></i></div>`;
$('k4').innerHTML=K4.map(([n,k,o])=>`<div class="dw"><span class="l">${n}</span><div class="tr"><div class="ax" style="left:0"></div><div class="wh" style="left:${sc(k)}%;width:${sc(o-k)}%;background:var(--rule)"></div><div class="dot" style="left:${sc(o)}%;background:var(--grey)"></div><div class="dot" style="left:${sc(k)}%;background:var(--red)"></div></div><span class="n">${k}% vs ${o}%</span></div>`).join('')+scaleRow([0,10,20,30,40,50],sc,t=>t+'%');

/* Negative results table */
const NG=[["Expression boost (IME)","Published enhancer motifs in Arabidopsis introns","0.231 vs 0.245 per 100 letters","Ruled out",0],["Expression boost, rice","Same motifs in rice","0.134 vs 0.132","Ruled out",0],["Highly expressed genes","Expression level after protein length and intron number","No difference left","Ruled out",0],["Stronger splice sites","Human splice-site score","13.43 vs 13.43","Ruled out",0],["Protein domain edges","Within 10 residues of a Pfam boundary","37 vs 33 expected","Not supported",0],["Alternative splicing","Next to an exon that is cleanly skipped","74 vs 74.3 expected","Ruled out",0],["Hosting a small RNA gene","snoRNA or miRNA inside the intron","1 site in fungi, 0 in Dictyostelium","Cannot explain survival",0],["Conserved sequence inside","Intron body matching across the genus","1 of 207 sites in fission yeasts","Cannot explain survival in yeast",0],["Junction letters","Exon ends AG, next exon starts G","30% vs 65% AG-ended","Supported, replicated in 3 genomes",1]];
$('neg').innerHTML=NG.map(([a,b,c,d,y])=>`<tr><td data-l="Idea"><b>${a}</b></td><td data-l="Measured">${b}</td><td data-l="Result">${c}</td><td data-l="Verdict" class="v ${y?'yes':'no'}">${d}</td></tr>`).join('');

/* AG share by retention score */
const AG=[["Human",[.652,.508,.300,.295]],["Arabidopsis",[.665,.526,.352,.280]],["Rice",[.671,.521,.322,.277]]];
const as=$('ag');
const drawAg=()=>{
  const W=as.clientWidth,H=as.clientHeight;if(!W)return;
  const m={l:46,r:W<520?84:128,t:20,b:54},x=i=>m.l+i/3*(W-m.l-m.r),y=v=>m.t+(.72-v)/.52*(H-m.t-m.b);
  let o='';
  [.2,.3,.4,.5,.6,.7].forEach(v=>{o+=`<line x1="${m.l}" x2="${W-m.r}" y1="${y(v)}" y2="${y(v)}" stroke="var(--rule)"/><text x="${m.l-8}" y="${y(v)+4}" text-anchor="end">${v*100}%</text>`});
  ['0','1','2','3'].forEach((t,i)=>{o+=`<text x="${x(i)}" y="${H-m.b+20}" text-anchor="middle">${t}</text>`});
  o+=`<text x="${(m.l+W-m.r)/2}" y="${H-8}" text-anchor="middle">Losing lineages that kept the intron</text>`;
  AG.slice(1).forEach(([n,v])=>{o+=`<polyline points="${v.map((a,i)=>x(i)+','+y(a)).join(' ')}" fill="none" stroke="var(--grey)" stroke-width="1.6"/>`});
  const h=AG[0][1];
  o+=`<polyline points="${h.map((a,i)=>x(i)+','+y(a)).join(' ')}" fill="none" stroke="var(--red)" stroke-width="2.5"/>`;
  h.forEach((a,i)=>{o+=`<circle cx="${x(i)}" cy="${y(a)}" r="5" fill="var(--red)" stroke="var(--bg)" stroke-width="2"/>`});
  o+=`<text x="${x(0)+10}" y="${y(h[0])-12}" class="red">65%</text><text x="${x(3)-10}" y="${y(h[3])-12}" text-anchor="end" class="red">30%</text>`;
  o+=`<text x="${x(3)+12}" y="${y(h[3])-2}" class="red">Human</text><text x="${x(3)+12}" y="${y(.278)+16}">${W<520?'Plants':'Arabidopsis, rice'}</text>`;
  o+=`<text x="${x(0)}" y="${H-m.b+36}" text-anchor="middle">lost</text><text x="${x(3)}" y="${H-m.b+36}" text-anchor="middle">keystone</text>`;
  as.innerHTML=o;
};
const roA=new ResizeObserver(drawAg);roA.observe(as);

/* Recent losses dot-whisker */
const RL=[["Fruit flies",.28,.23,.34,'var(--red)'],["Nematodes",.34,.28,.40,'var(--red)'],["Fission yeasts",.08,-.13,.30,'var(--blue)'],["Animals, single losses",.32,.28,.36,'var(--red)'],["Animals, neighbours lost together",.11,-.09,.30,'var(--grey)']];
const rs=v=>(v+.15)/.6*100;
$('rl').innerHTML=RL.map(([n,v,a,b,c])=>`<div class="dw"><span class="l">${n}</span><div class="tr"><div class="ax" style="left:${rs(0)}%"></div><div class="wh" style="left:${rs(a)}%;width:${rs(b)-rs(a)}%;background:${c};opacity:.55"></div><div class="dot" style="left:${rs(v)}%;background:${c}"></div></div><span class="n">+${v.toFixed(2)}<small> [${a.toFixed(2)}, ${b.toFixed(2)}]</small></span></div>`).join('')+scaleRow([-.1,0,.1,.2,.3,.4],rs,t=>(t>0?'+':'')+t.toFixed(1));

/* Mechanism explainer */
const CASES={rep:{e1:'ATGGCACAG',e2:'GCTGAA',r1:[7,8],r2:[0]},no:{e1:'ATGGCACCT',e2:'ACTGAA',r1:[],r2:[]}};
const INTRON='GTAAGTTTCTTTGCAG';
let mode='rep',cut=false;
const draw=()=>{
  const c=CASES[mode],m=$('mech'),out=$('out');
  const ir=mode==='rep'?[0,14,15]:[];
  let s=c.e1.split('').map((t,i)=>`<span class="e${c.r1.includes(i)?' r':''}">${t}</span>`).join('');
  if(cut&&mode==='no')s+=`<span class="x">A</span><span class="x">G</span>`;
  s+=INTRON.split('').map((t,i)=>`<span class="i${ir.includes(i)?' r':''}">${t}</span>`).join('');
  s+=c.e2.split('').map((t,i)=>`<span class="e${c.r2.includes(i)?' r':''}">${t}</span>`).join('');
  $('seq').innerHTML=s;m.classList.toggle('cut',cut);
  out.className='out'+(mode==='no'&&cut?' bad':'');
  out.innerHTML=!cut?(mode==='rep'?'The exon ends in <b>AG</b> and so does the intron; the intron starts with <b>G</b> and so does the next exon. Repair can line up the matching letters on both sides.':'Nothing on the exon side matches the intron\'s ends, so a repair has no letters to line up on.')
    :(mode==='rep'?'<b>Clean cut.</b> The intron is gone and the exons join exactly as the spliced message would. The protein is unchanged, so this version can spread.':'<b>Off by two letters.</b> Repair lined up on the wrong place and left AG behind. The reading frame shifts and the protein breaks, so selection removes this version and the intron stays.');
  $('bRep').setAttribute('aria-pressed',mode==='rep');$('bNo').setAttribute('aria-pressed',mode==='no');$('bCut').textContent=cut?'Put it back':'Delete the intron';
};
$('bRep').addEventListener('click',()=>{mode='rep';cut=false;draw()});
$('bNo').addEventListener('click',()=>{mode='no';cut=false;draw()});
$('bCut').addEventListener('click',()=>{cut=!cut;draw()});
draw();
}
</script>
