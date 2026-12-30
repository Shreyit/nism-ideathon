# Brief: survey data analysis (agent `nism-data`)

You are analysing SEBI Investor Survey 2025 microdata for a student NISM Ideathon 2026 submission due today. Your numbers go straight into a 4-5 page report and a 12-slide deck, so a wrong number is worse than a missing one.

Read first: `/Users/shreyitsinha/Downloads/nism-ideathon/RESEARCH-PLAN.md` sections 3, 5 and 6. Where this brief and the plan differ, follow this brief: the plan was written before the raw data was available.

## Inputs (read-only)
SP = `/Users/shreyitsinha/Downloads/nism-ideathon/work/data`
- `SP/resp25.csv`: 109,430 respondents x 448 columns, converted from the official XLSX. Row 1 = variable names, row 2 = question labels, data from row 3. 360 MB, so load only the columns you need.
- `SP/dict25.tsv`: column index, variable name, cleaned question text.
- `SP/Investor_survey_2025_c.txt`: text of the 2025 report with `=== PDF pN ===` markers. Printed page = PDF page.
- `/Users/shreyitsinha/Downloads/nism-ideathon/work/.venv/bin/python`: pandas, statsmodels, matplotlib, networkx. R exists but has no `survey` package.

## Already established (do not redo beyond a sanity check)
- `INT_TYPE == "Random"` gives exactly 91,950 rows = the listing sample. `Booster` rows (17,480) are purposive and must never enter population rates.
- Listing weight = `Weight_to_Sample`. Random rows only, weighted: aware 63.06%, investor 9.51%, aware non-investor 53.54%. So 84.9% of aware households do not invest (urban 79.3%, rural 90.0%). These match the published 63 / 9.5 / 53.5.
- Aware = `Q21A` contains any of: Mutual Funds (, Exchange Trade Funds, Futures & Options, Stocks / Shares, Real Estate Investment Trusts, Corporate Bonds, Alternate Investment Fund. Investor = `QFL`.
- Main survey = rows with `WeightMainM2` (53,357 = 21,184 investors + 32,173 non-investors). Its weights restore investors to about 9.5%.
- `QRT` (risk preference), income `Q10`, NCCS `SECNEW`, education `Q3D`, occupation `Q14`, gender `Q1`, generation `Life_Stage` are filled for all listing rows. Knowledge `Q13M`, regulator awareness `Q1A`, market perceptions `g_Q1B[...]` exist for main-survey rows only, for investors AND non-investors.

## Tasks, in priority order
1. **Conversion gap by segment** (listing): aware %, investor %, and % of aware who do not invest, by urban/rural, NCCS (A, B, C/D/E), education, income band, gender, generation, occupation group. Weighted, with unweighted n.
2. **Who converts, among aware households** (listing): weighted logistic regression of investor status on income, NCCS, education, urban, gender, generation, risk preference. Report average marginal effects in percentage points with cluster-robust 95% CIs (cluster on `AOL_VAR_CENTRE`; check it is usable for rural rows and say what you used). State the "income not disclosed" handling.
3. **Do knowledge and trust add anything?** (main survey, aware households, `WeightMainM2`): add `Q13M`, SEBI named in `Q1A`, and agreement that markets are well regulated / accessible. Compare with the model without them. Associations only; investing may itself raise knowledge, so say so.
4. **Information sources of investors**: reproduce Fig 9.1 (friends 59, finfluencers 56, online communities 34, professionals 25, official websites 21) from the product-module "usual sources" questions (`SS_B3` for stocks; find its equivalents for the other products). Then compute the share of investors whose chosen sources are ONLY informal (friends/family, finfluencers, online communities), with no professional, official, educational, news or research source. Respondents could pick at most three, and answered per product: say how you pooled.
5. **Source co-occurrence**: weighted Jaccard between source categories within one common module, and one clean network figure. This is a network of source categories, not of people.
6. **Finfluencer credibility vs reliance** (`SS_B5` x `SS_B6` and equivalents), and knowledge level by source profile.
7. **Barriers among non-investors**: reproduce Table 7.1 group totals (74 / 73 / 51 / 26), then split by urban/rural, gender and NCCS.
8. **Case-household check**: aware % and investor % for households like the plan's fictional Sunita (self-employed or skilled/petty trade, monthly income Rs 15,001-20,000, small town or rural; also Maharashtra alone if n allows). Give n. Suppress any cell with unweighted n < 100.

## Rules
- Reproduce the published figure before extending it. If you cannot get within about 1 point, say so plainly and do not use the extension as a headline.
- Structural skips are missing, not zero. Never predict investor status from a question only investors or only non-investors were asked.
- No 2015 vs 2025 comparison: the 2025 report (p. 12) calls it methodologically inappropriate.
- "Associated with", never "causes".
- Write only inside `/Users/shreyitsinha/Downloads/nism-ideathon/work/analysis/`. Do not install software system-wide, publish, or send anything anywhere.

## Outputs in `work/analysis/`
- `results.md`: per task, the finding in one sentence, the table, n, the question/weight used, and caveats. Start with a "Safe to headline" list of at most six numbers and a "Do not use" list. Update it after each task so partial results are usable.
- `results.json`: every reported number, keyed by task.
- `analysis.py` (rerunnable) and `charts/*.png` at 300 dpi: conversion gap by segment, marginal effects, barriers, sources, source network. White background, readable at half-page width, sentence-case titles, source line underneath, no chart junk.

When finished, reply with the path to `results.md` and the "Safe to headline" list.
