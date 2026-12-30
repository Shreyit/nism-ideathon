# SEBI Investor Survey 2025: microdata results

Weighted estimates from respondent-level data. Brackets are 95% CIs clustered by town or village. n is always unweighted. Everything here is an association, not a cause. All ten tasks are complete; every published figure we checked reproduces to within 1 point.

## Safe to headline

1. **84.9% of aware households do not invest** (84.9 (83.1-86.7)): 63.1% are aware of a securities product and 9.5% invest. n = 91,950 households.
2. **The gap is wider in rural areas: 90.0% of aware rural households do not invest, against 79.3% of urban ones.** n = 16,584 and 50,240 aware households.
3. **Among aware households with otherwise similar profiles, NCCS A households are 13 points more likely to invest than NCCS C/D/E** (10.7 to 14.9). n = 66,824.
4. **90% of investors name friends/family, finfluencers or online communities among their top three usual sources; 64% name no official source** (SEBI/NISM/exchange website or institution-run programme). n = 21,184 investors.
5. **Aware non-investors point to complexity (74%) and risk (73%) far more than cost (26%), in urban and rural areas alike.** n = 44,746 responses from 21,937 people.
6. **62% would take a grievance to the police first and 14% to SEBI; only 6% know of SEBI's grievance mechanisms.** n = 53,357.

**Usable with its label attached:**

- **Low-protection group:** 54.5% of aware non-investors have low knowledge, do not name SEBI and do not know its grievance mechanisms. Say "our own definition"; it does not count scam victims (Task 9).
- **Finfluencer followers:** 41.2% act on finfluencer recommendations and have low knowledge (Task 10).
- **Households like Sunita's:** 60.6% are aware and 6.7% invest, n = 1,445. Applies only if Rs 18,000 is her *household* income (Task 8).

## Do not use

- **Any 2015 against 2025 change.** The 2025 report (p. 12) calls the comparison methodologically inappropriate.
- **"Most investors rely only on informal sources."** Only 10.5% do (Task 4).
- **"Knowledge leads to investing"**, or the High-knowledge effect as a headline. It reflects self-rated market familiarity, which investing itself may raise (Task 3).
- **"Investors who use informal sources know less."** We found no detectable difference (Task 6).
- **"93% trust finfluencers."** Two-thirds of followers said only "somewhat credible", and only followers were asked (Task 6).
- **"74% of non-investors" or "of Indians" face complexity.** The question went to aware non-investors, and the figure is a share of responses (Task 7).
- **Any scam-victim count or measured scam-reduction percentage.** The survey does not ask about scam victimisation (Task 9). The plan's 40% to 28% target must stay labelled as an assumption.
- **"Women invest less" as a statement about individuals.** Gender is the respondent's; investing is the household's (Task 1).
- **The network as a social network.** It links source categories, not people (Task 5).
- **The Rs 1,00,000+ income group, or small-town/rural Maharashtra, as point figures.** The intervals are too wide, or n is under 100.

## Charts

`charts/1_conversion_gap.png`, `2_marginal_effects.png`, `3_barriers.png`, `4_sources.png`, `5_source_network.png`, `6_recourse.png` (300 dpi). All numbers are in `results.json`; `analysis.py` regenerates everything.

## Task 1. Conversion gap by segment

**Finding.** 84.9% of aware households do not invest, and the share is above two-thirds in almost every group: it runs from 71.4% in NCCS A to 94.7% in NCCS C/D/E, and from 79.3% in urban to 90.0% in rural areas.

Percent (95% CI). n is unweighted.

| Segment | Group | n | Aware % | Investor % | % of aware who do not invest | n aware |
|---|---|---|---|---|---|---|
| **All** | All households | 91,950 | 63.1 (60.2-65.9) | 9.5 (8.1-11.0) | 84.9 (83.1-86.7) | 66,824 |
| Area | Urban | 64,237 | 74.1 (70.0-78.2) | 15.4 (13.0-17.7) | 79.3 (76.9-81.6) | 50,240 |
| Area | Rural | 27,713 | 55.6 (53.5-57.7) | 5.6 (5.1-6.1) | 90.0 (89.1-90.9) | 16,584 |
| NCCS | A | 41,068 | 84.0 (81.8-86.2) | 24.0 (21.3-26.8) | 71.4 (68.6-74.1) | 34,607 |
| NCCS | B | 30,721 | 66.0 (63.2-68.7) | 5.1 (4.4-5.8) | 92.3 (91.3-93.3) | 22,069 |
| NCCS | C/D/E | 20,161 | 44.7 (41.8-47.6) | 2.4 (1.8-2.9) | 94.7 (93.5-95.8) | 10,148 |
| Education | Up to 10th | 31,376 | 46.9 (43.7-50.1) | 3.1 (2.5-3.8) | 93.3 (92.2-94.3) | 17,935 |
| Education | 12th / some college | 28,238 | 67.8 (65.3-70.2) | 7.7 (6.7-8.7) | 88.6 (87.4-89.8) | 21,164 |
| Education | Graduate | 25,577 | 81.0 (78.5-83.5) | 19.4 (16.7-22.1) | 76.1 (73.3-78.8) | 21,762 |
| Education | Postgraduate | 6,759 | 86.4 (84.1-88.7) | 26.8 (22.4-31.2) | 69.0 (64.3-73.6) | 5,963 |
| Income | Up to 10,000 | 14,080 | 44.4 (41.8-47.0) | 2.5 (2.1-3.0) | 94.2 (93.4-95.1) | 7,451 |
| Income | 10,001-15,000 | 14,728 | 56.1 (53.2-59.0) | 4.7 (4.0-5.4) | 91.6 (90.5-92.8) | 9,532 |
| Income | 15,001-20,000 | 16,569 | 65.5 (62.8-68.3) | 7.6 (6.6-8.5) | 88.5 (87.1-89.8) | 11,916 |
| Income | 20,001-30,000 | 16,551 | 76.9 (74.3-79.5) | 11.9 (10.7-13.1) | 84.6 (83.1-86.1) | 13,348 |
| Income | 30,001-50,000 | 16,288 | 83.5 (80.7-86.3) | 21.3 (19.0-23.6) | 74.5 (72.3-76.7) | 13,937 |
| Income | 50,001-1,00,000 | 6,223 | 83.3 (77.9-88.6) | 29.6 (24.2-35.0) | 64.5 (59.3-69.7) | 5,355 |
| Income | Above 1,00,000 | 1,010 | 91.5 (87.5-95.6) | 48.5 (32.2-64.9) | 47.0 (30.1-63.9) | 923 |
| Income | Not disclosed | 6,501 | 58.2 (53.4-63.0) | 9.3 (7.8-10.8) | 84.0 (81.9-86.2) | 4,362 |
| Gender | Male | 56,259 | 66.1 (63.3-68.9) | 11.3 (9.6-12.9) | 83.0 (81.0-84.9) | 42,306 |
| Gender | Female | 35,691 | 58.0 (54.4-61.6) | 6.6 (5.2-7.9) | 88.7 (86.8-90.5) | 24,518 |
| Generation | Gen Z | 41,579 | 65.5 (62.6-68.4) | 9.2 (7.6-10.8) | 86.0 (84.0-88.0) | 31,132 |
| Generation | Millennials | 37,110 | 62.5 (59.4-65.5) | 10.6 (9.1-12.1) | 83.1 (81.2-84.9) | 26,740 |
| Generation | Gen X | 11,049 | 57.7 (53.8-61.5) | 8.1 (6.5-9.7) | 86.0 (83.8-88.1) | 7,558 |
| Generation | Silver Gen | 2,212 | 49.9 (45.5-54.3) | 6.0 (4.6-7.4) | 87.9 (85.3-90.5) | 1,394 |
| Occupation | Salaried | 15,141 | 80.4 (76.5-84.3) | 22.9 (19.4-26.4) | 71.5 (68.2-74.8) | 12,772 |
| Occupation | Self-employed professional | 2,248 | 73.6 (68.7-78.6) | 16.9 (13.7-20.2) | 77.0 (73.0-81.0) | 1,777 |
| Occupation | Business / trade | 18,973 | 71.0 (68.0-73.9) | 14.7 (12.8-16.7) | 79.2 (77.0-81.4) | 14,504 |
| Occupation | Student | 10,037 | 72.8 (70.2-75.5) | 8.8 (7.2-10.3) | 88.0 (86.0-89.9) | 8,162 |
| Occupation | Skilled worker | 12,693 | 60.9 (57.5-64.3) | 6.3 (5.4-7.2) | 89.7 (88.3-91.0) | 8,887 |
| Occupation | Homemaker | 13,253 | 53.7 (49.8-57.6) | 5.6 (4.2-7.0) | 89.6 (87.4-91.8) | 8,748 |
| Occupation | Retired / unemployed | 3,056 | 63.4 (59.4-67.4) | 5.9 (4.7-7.2) | 90.6 (88.8-92.5) | 2,179 |
| Occupation | Unskilled worker | 5,395 | 51.1 (46.7-55.4) | 3.2 (2.3-4.2) | 93.7 (92.0-95.4) | 3,129 |
| Occupation | Agriculture & allied | 7,135 | 48.5 (45.6-51.4) | 4.4 (3.7-5.1) | 91.0 (89.6-92.3) | 3,855 |
| Occupation | Other | 4,019 | 59.0 (53.8-64.2) | 4.5 (3.0-6.0) | 92.4 (90.1-94.6) | 2,811 |

- **Variables:** aware = any of the seven securities products in `Q21A`; investor = `QFL`; weight `Weight_to_Sample`; `INT_TYPE == "Random"` only.
- **Reproduction check:** all 23 segment groups with a published figure match on awareness and penetration to within 0.6 points (report pp. 27-30, 38-39). Income is not published this way, so it has no check.
- **Education, gender, generation and occupation describe the respondent**, who is the most educated person in the household. Investing is measured for the household. Write "households where the respondent is a woman", not "women".
- Income is monthly **household** income (`Q10`). The Rs 1,00,000+ estimate has a very wide interval; do not quote it as a point figure.
- Occupation groups are ours, set to match the published ones; petty traders sit in Business / trade. "Other" is not published.
- The report calls people born before Gen X "Silver Gen"; the raw label is "Baby Boomers".
- CIs cluster on town or village. They ignore stratification and the calibration of the weights, so treat them as approximate.

## Task 2. Who converts, among aware households

**Finding.** With the other factors held constant, NCCS A is associated with a +12.8 (+10.7 to +14.9) point higher chance of investing than C/D/E, household income of Rs 50,001-1,00,000 with +11.2 (+8.3 to +14.1) points versus up to Rs 10,000, and a woman respondent with -4.9 (-5.8 to -3.9) points versus a man.

Average marginal effects in percentage points (95% CI). Base rate: 15.1% of aware households invest.

| Factor | Level | AME, pp (95% CI) | Odds ratio | AME if undisclosed income dropped | AME without NCCS |
|---|---|---|---|---|---|
| Income | 10,001-15,000 (vs Up to 10,000) | +2.7 (+1.1 to +4.4) | 1.36 | +2.7 | +2.9 |
| Income | 15,001-20,000 (vs Up to 10,000) | +4.2 (+2.5 to +6.0) | 1.57 | +4.2 | +5.4 |
| Income | 20,001-30,000 (vs Up to 10,000) | +4.8 (+3.1 to +6.5) | 1.66 | +4.8 | +7.3 |
| Income | 30,001-50,000 (vs Up to 10,000) | +8.4 (+6.7 to +10.2) | 2.23 | +8.5 | +13.0 |
| Income | 50,001-1,00,000 (vs Up to 10,000) | +11.2 (+8.3 to +14.1) | 2.73 | +11.4 | +17.1 |
| Income | Above 1,00,000 (vs Up to 10,000) | +19.8 (+8.5 to +31.1) | 4.66 | +20.1 | +27.4 |
| Income | Not disclosed (vs Up to 10,000) | +4.8 (+2.7 to +7.0) | 1.66 | - | +7.4 |
| NCCS | B (vs C/D/E) | +1.0 (-0.3 to +2.3) | 1.14 | +0.9 | - |
| NCCS | A (vs C/D/E) | +12.8 (+10.7 to +14.9) | 3.15 | +12.5 | - |
| Education | 12th / some college (vs Up to 10th) | +2.3 (+1.2 to +3.4) | 1.28 | +2.6 | +4.2 |
| Education | Graduate (vs Up to 10th) | +8.3 (+7.0 to +9.7) | 2.15 | +8.3 | +13.7 |
| Education | Postgraduate (vs Up to 10th) | +11.0 (+8.9 to +13.1) | 2.59 | +10.6 | +17.5 |
| Area | Urban (vs Rural) | +5.8 (+3.9 to +7.7) | 1.69 | +6.0 | +7.0 |
| Gender | Female (vs Male) | -4.9 (-5.8 to -3.9) | 0.63 | -4.6 | -5.9 |
| Generation | Millennials (vs Gen Z) | +1.3 (+0.4 to +2.1) | 1.12 | +1.4 | +2.6 |
| Generation | Gen X (vs Gen Z) | -0.8 (-2.3 to +0.6) | 0.92 | -0.4 | +0.4 |
| Generation | Silver Gen (vs Gen Z) | -3.6 (-6.1 to -1.1) | 0.69 | -3.5 | -2.0 |
| Risk | Stable returns, minimal loss (vs Capital preservation) | +1.6 (+0.6 to +2.5) | 1.16 | +1.4 | +2.1 |
| Risk | Better returns, some ups and downs (vs Capital preservation) | +2.7 (+1.3 to +4.1) | 1.27 | +2.3 | +3.1 |
| Risk | High returns, high risk (vs Capital preservation) | +6.7 (+4.6 to +8.8) | 1.75 | +6.9 | +7.0 |

- **Model:** weighted logit on aware listing households, n = 66,824; McFadden R2 0.151, AUC 0.770. Weight `Weight_to_Sample`.
- **Clusters:** `AOL_VAR_CENTRE` is filled for every row and usable for rural ones (village names). We used the town name for urban rows and state + village for rural rows, because a few village names recur across states: 392 urban + 969 rural = 1,361 clusters.
- **Undisclosed income:** kept as its own category (4,362 aware households). Dropping them barely moves the other estimates (column 5).
- NCCS is built from the chief earner's education and household durables, so it overlaps with income and education. Without NCCS their effects are larger (last column). Do not read the table as "class matters more than income".
- Associations only. Risk preference and income may partly reflect having invested.
- The estimator was checked against statsmodels: coefficients are identical and standard errors agree to within 0.01%.

## Task 3. Do knowledge and trust add anything?

**Finding.** Yes, modestly: naming SEBI as a market body is associated with a +5.7 (+4.5 to +7.0) point higher chance of investing, and agreeing that markets are well regulated (+3.3 (+2.4 to +4.2)) or accessible (+3.8 (+2.9 to +4.7)) with a few points each, but household profile still does most of the sorting (AUC 0.787 without these factors, 0.810 with them).

| Model | McFadden R2 | AUC |
|---|---|---|
| M0 household profile only | 0.168 | 0.787 |
| M1 + knowledge | 0.182 | 0.793 |
| M2 + SEBI named | 0.181 | 0.795 |
| M3 + market perceptions | 0.187 | 0.800 |
| M4 all | 0.207 | 0.810 |

Average marginal effects, pp (95% CI):

| Factor | Added on its own to M0 | All together (M4) | M4, random recruits only |
|---|---|---|---|
| Knowledge: Medium (vs Low) | -0.8 (-2.0 to +0.5) | -1.9 (-3.1 to -0.7) | -2.9 (-4.4 to -1.4) |
| Knowledge: High (vs Low) | +17.1 (+14.5 to +19.7) | +13.2 (+10.7 to +15.7) | +14.0 (+11.0 to +16.9) |
| SEBI named: Yes (vs No) | +7.4 (+6.1 to +8.7) | +5.7 (+4.5 to +7.0) | +4.1 (+2.8 to +5.5) |
| Well regulated: Agree (vs Neutral / disagree) | +4.0 (+3.1 to +4.9) | +3.3 (+2.4 to +4.2) | +4.1 (+3.0 to +5.3) |
| Well regulated: Don't know (vs Neutral / disagree) | -3.5 (-5.2 to -2.0) | -3.4 (-5.1 to -1.8) | -2.2 (-4.7 to +0.4) |
| Accessible: Agree (vs Neutral / disagree) | +4.5 (+3.6 to +5.4) | +3.8 (+2.9 to +4.7) | +3.2 (+2.0 to +4.4) |
| Accessible: Don't know (vs Neutral / disagree) | -3.2 (-4.6 to -1.8) | -3.0 (-4.5 to -1.6) | -1.2 (-3.4 to +0.9) |

How the household-profile effects move once these are added:

| Factor | M0 | M4 |
|---|---|---|
| NCCS: A | +15.9 (+14.4 to +17.4) | +14.6 (+13.2 to +16.0) |
| Income: 50,001-1,00,000 | +10.2 (+7.5 to +12.8) | +8.6 (+6.1 to +11.1) |
| Education: Graduate | +4.5 (+3.2 to +5.7) | +3.6 (+2.3 to +4.8) |
| Area: Urban | +6.5 (+4.8 to +8.2) | +5.5 (+3.8 to +7.2) |
| Gender: Female | -8.0 (-9.2 to -6.8) | -6.9 (-8.1 to -5.7) |

Raw shares among aware households:

| Item | Investors % | Aware non-investors % |
|---|---|---|
| Knowledge: Low | 64.6 (60.7-68.4) | 72.8 (70.9-74.7) |
| Knowledge: Medium | 22.6 (19.4-25.7) | 24.2 (22.4-26.0) |
| Knowledge: High | 12.9 (11.6-14.1) | 3.0 (2.4-3.6) |
| SEBI named: No | 53.0 (49.6-56.4) | 75.3 (73.7-76.9) |
| SEBI named: Yes | 47.0 (43.6-50.4) | 24.7 (23.1-26.3) |
| Well regulated: Neutral / disagree | 14.6 (12.9-16.4) | 22.2 (20.8-23.6) |
| Well regulated: Agree | 83.1 (81.1-85.1) | 66.8 (64.9-68.7) |
| Well regulated: Don't know | 2.3 (1.6-2.9) | 11.0 (9.9-12.2) |
| Accessible: Neutral / disagree | 14.0 (12.3-15.7) | 22.9 (21.5-24.3) |
| Accessible: Agree | 84.1 (82.2-85.9) | 67.0 (65.1-68.9) |
| Accessible: Don't know | 1.9 (1.4-2.5) | 10.1 (9.0-11.2) |
| Inflation item: Not correct | 60.2 (56.5-63.8) | 64.7 (62.6-66.8) |
| Inflation item: Correct | 39.8 (36.2-43.5) | 35.3 (33.2-37.4) |

- **Sample:** main survey, aware households, n = 43,121 (21,300 investors), weight `WeightMainM2`, clusters as in Task 2. All models include every Task 2 factor.
- **Direction is unknown.** Investing may itself raise knowledge, SEBI recognition and confidence in markets.
- **The "High knowledge" effect is really familiarity.** `Q13M` combines self-rated market familiarity (`Q11M`) with one inflation question (`Q12M`). Entered separately, familiarity is associated with +10.1 (+8.9 to +11.3) points and a correct inflation answer with +0.2 (-0.9 to +1.3). Investors naturally follow the market, so do not present this as "knowledge leads to investing".
- "Medium" knowledge means low familiarity plus a correct inflation answer, which is why it does not sit between Low and High.
- `Q1A` is a multi-select question, so "SEBI named" means SEBI was among the bodies chosen.
- The main survey holds more aware non-investors than the listing (63.3% of non-investors against 59.2%), so investors are 14.2% of aware households here against 15.1% in the listing. Use Task 1 for rates and Task 2 for profile effects.
- **Small mismatch:** the report and brief give 21,184 investors and 32,173 non-investors in the main survey; `QFL` gives 21,300 and 32,057. The 116 extra are `QFL` investors who were asked the non-investor questions. They carry 0.5% of investor weight.

## Task 4. Information sources of investors

**Finding.** Fig 9.1 reproduces to within 1 point; 90.2% of investors have at least one informal source among their usual sources, but only 10.5% rely on informal sources alone.

| Source | Ours, pooled % (95% CI) | Published | MF/ETF | Stocks | F&O | REITs/InvITs | Corporate bonds |
|---|---|---|---|---|---|---|---|
| Friends, family, colleagues | 58.9 (56.5-61.3) | 59 | 59.8 | 58.2 | 51.8 | 59.8 | 52.2 |
| Finfluencers | 55.8 (53.9-57.7) | 56 | 55.1 | 56.9 | 54.7 | 58.2 | 54.9 |
| Online communities | 34.4 (33.0-35.8) | 34 | 32.1 | 37.3 | 39.6 | 37.3 | 31.2 |
| Financial news & blogs | 27.5 (25.9-29.2) | 28 | 27.4 | 28.2 | 25.8 | 21.2 | 26.3 |
| Financial professionals | 25.0 (23.9-26.1) | 25 | 25.7 | 23.5 | 26.5 | 30.0 | 30.9 |
| Analysis reports | 24.5 (23.3-25.7) | 25 | 24.4 | 23.9 | 30.6 | 27.1 | 32.8 |
| Educational resources | 21.2 (20.1-22.3) | 21 | 20.4 | 22.0 | 20.2 | 23.4 | 25.7 |
| SEBI/NISM/exchange websites | 20.9 (19.5-22.3) | 21 | 20.3 | 21.0 | 24.6 | 25.7 | 30.4 |
| Company-run education | 16.1 (15.3-16.9) | 16 | 17.1 | 15.3 | 16.3 | 9.8 | 8.8 |
| Institution-run education | 15.5 (14.3-16.7) | 15 | 17.5 | 13.7 | 9.7 | 7.7 | 6.2 |

| Share of investors (person level) | % (95% CI) |
|---|---|
| At least one informal source | 90.2 (89.2-91.3) |
| At least two informal sources | 56.2 (54.0-58.5) |
| **Only informal sources** | 10.5 (9.1-11.8) |
| No SEBI/NISM/exchange website or institution-run programme | 63.8 (61.7-66.0) |
| None of those and no financial professional either | 46.0 (44.0-48.1) |

Only informal sources, by group:

| Group | % (95% CI) | n |
|---|---|---|
| Area: Urban | 9.3 (7.7-11.0) | 16,005 |
| Area: Rural | 12.5 (10.3-14.7) | 5,179 |
| NCCS: A | 9.4 (8.0-10.9) | 16,097 |
| NCCS: B | 13.3 (11.3-15.3) | 4,101 |
| NCCS: C/D/E | 13.0 (9.4-16.6) | 986 |
| Education: Up to 10th | 14.8 (11.9-17.7) | 2,741 |
| Education: 12th / some college | 11.1 (9.6-12.7) | 5,555 |
| Education: Graduate | 9.6 (8.0-11.1) | 10,150 |
| Education: Postgraduate | 7.5 (6.0-9.0) | 2,738 |
| Gender: Male | 10.6 (9.1-12.1) | 17,516 |
| Gender: Female | 9.9 (8.1-11.7) | 3,668 |
| Generation: Gen Z | 11.9 (10.1-13.7) | 9,193 |
| Generation: Millennials | 9.5 (8.2-10.9) | 9,671 |
| Generation: Gen X | 7.5 (5.8-9.2) | 2,143 |
| Generation: Silver Gen | 18.1 (10.2-26.0) | 177 |

- **Questions:** `A3_D3` (MF/ETF), `SS_B3`, `FO_C3`, `REIT_INVIT_E3`, `GC_BONDS_F3`, `AIF_G3`; weight `WeightMainM2`.
- **Pooling for Fig 9.1:** 25,147 investor-by-product responses stacked and weighted. Weighting products by their unweighted base, as the report describes for its tables, gives the same figures to within 0.1.
- **Pooling for the person-level table:** 21,184 investors; for the 3,963 who answered on two products we combined the sources from both. At response level, "only informal" is 11.1 (9.7-12.5).
- **Everyone picked exactly three sources, not "at most three"** (25,146 of 25,147 responses). So "only informal" means the person chose friends/family, finfluencers and online communities as all three. That makes it a strict test; always say "among their top three usual sources".
- If picks were unrelated apart from popularity, 6.0% of responses would be informal-only, against 11.1% observed.
- Informal = friends/family/colleagues, finfluencers, online communities. News, research reports, educational resources, company-run programmes, professionals and official sources all count as not informal.
- AIF has n = 83, so it is in the pooled figures but not shown alone.

## Task 5. Source co-occurrence

**Finding.** Among MF/ETF investors, sources split into two clusters: friends, finfluencers, online communities and news are chosen together, and professionals, research, educational and official sources are chosen together, with no above-chance link (1.1 times or more) between the clusters.

MF/ETF module, n = 13,862. "Observed / expected" compares how often a pair is chosen with what popularity and the three-pick rule alone would give.

| Source A | Source B | Chosen together % | Weighted Jaccard | Observed / expected | Same, stocks module |
|---|---|---|---|---|---|
| Friends, family, colleagues | Finfluencers | 36.8 | 0.47 | 1.24 | 1.19 |
| Friends, family, colleagues | Financial news & blogs | 17.7 | 0.26 | 1.32 | 1.32 |
| Friends, family, colleagues | Online communities | 17.8 | 0.24 | 1.11 | 1.05 |
| Finfluencers | Online communities | 16.2 | 0.23 | 1.13 | 1.10 |
| Finfluencers | Financial news & blogs | 12.8 | 0.18 | 1.06 | 1.10 |
| Friends, family, colleagues | Financial professionals | 11.3 | 0.15 | 0.90 | 0.91 |
| Finfluencers | Financial professionals | 9.8 | 0.14 | 0.88 | 0.86 |
| Finfluencers | Analysis reports | 9.0 | 0.13 | 0.85 | 0.86 |
| Friends, family, colleagues | Analysis reports | 9.4 | 0.12 | 0.79 | 0.83 |
| Financial professionals | Analysis reports | 5.2 | 0.12 | 1.22 | 1.18 |
| Analysis reports | Institution-run education | 4.2 | 0.11 | 1.51 | 1.39 |
| Analysis reports | Educational resources | 4.5 | 0.11 | 1.36 | 1.37 |
| Educational resources | Institution-run education | 3.8 | 0.11 | 1.65 | 1.30 |
| SEBI/NISM/exchange websites | Institution-run education | 3.8 | 0.11 | 1.66 | 1.44 |
| Friends, family, colleagues | Educational resources | 7.9 | 0.11 | 0.80 | 0.82 |
| Financial professionals | Institution-run education | 4.2 | 0.11 | 1.43 | 1.25 |
| Finfluencers | SEBI/NISM/exchange websites | 7.3 | 0.11 | 0.83 | 0.83 |
| Analysis reports | Company-run education | 3.9 | 0.10 | 1.43 | 1.51 |
| Finfluencers | Educational resources | 7.0 | 0.10 | 0.79 | 0.86 |
| Analysis reports | SEBI/NISM/exchange websites | 4.1 | 0.10 | 1.26 | 1.26 |
| Friends, family, colleagues | SEBI/NISM/exchange websites | 7.3 | 0.10 | 0.75 | 0.78 |
| Financial professionals | SEBI/NISM/exchange websites | 4.2 | 0.10 | 1.21 | 1.22 |
| Financial professionals | Company-run education | 3.8 | 0.10 | 1.33 | 1.36 |
| Online communities | Analysis reports | 5.0 | 0.10 | 0.92 | 0.96 |
| Financial professionals | Educational resources | 4.1 | 0.10 | 1.16 | 1.19 |
| Educational resources | SEBI/NISM/exchange websites | 3.4 | 0.09 | 1.28 | 1.41 |
| Online communities | Institution-run education | 4.1 | 0.09 | 1.07 | 1.46 |
| SEBI/NISM/exchange websites | Company-run education | 3.1 | 0.09 | 1.40 | 1.62 |
| Online communities | Financial news & blogs | 4.8 | 0.09 | 0.78 | 0.77 |
| Online communities | Financial professionals | 4.7 | 0.09 | 0.82 | 0.88 |
| Friends, family, colleagues | Company-run education | 6.2 | 0.09 | 0.76 | 0.77 |
| Educational resources | Company-run education | 3.0 | 0.09 | 1.35 | 1.38 |
| Finfluencers | Company-run education | 5.6 | 0.08 | 0.77 | 0.76 |
| Online communities | Company-run education | 3.8 | 0.08 | 1.03 | 0.88 |
| Finfluencers | Institution-run education | 5.6 | 0.08 | 0.74 | 0.83 |
| Online communities | Educational resources | 4.0 | 0.08 | 0.89 | 0.94 |
| Financial news & blogs | Financial professionals | 4.0 | 0.08 | 0.83 | 0.95 |
| Online communities | SEBI/NISM/exchange websites | 3.8 | 0.08 | 0.86 | 0.87 |
| Financial news & blogs | SEBI/NISM/exchange websites | 3.3 | 0.07 | 0.90 | 0.89 |
| Financial news & blogs | Analysis reports | 3.5 | 0.07 | 0.77 | 0.75 |
| Financial news & blogs | Educational resources | 3.2 | 0.07 | 0.86 | 0.77 |
| Friends, family, colleagues | Institution-run education | 5.2 | 0.07 | 0.62 | 0.59 |
| Financial news & blogs | Company-run education | 3.0 | 0.07 | 0.96 | 0.89 |
| Financial news & blogs | Institution-run education | 2.5 | 0.06 | 0.77 | 0.73 |
| Company-run education | Institution-run education | 1.8 | 0.05 | 0.93 | 0.95 |

- **Strongest overlap:** friends/family with finfluencers, Jaccard 0.47. Finfluencers with SEBI/NISM/exchange websites: 0.11, or 0.83 times the expected rate.
- **This is a network of source categories, not of people.** It says nothing about who talks to whom.
- **Raw Jaccard follows popularity**, and picking exactly three forces sources to compete. That is why the chart draws only pairs at least 1.1 times expected (our cut-off), with thickness showing Jaccard.
- **Check in the stocks module** (n = 9,797): the ratios correlate at 0.92 with MF/ETF. One link does cross the clusters there: online communities with institution-run education (1.46). Say "largely separate" if you generalise beyond MF/ETF.
- The survey may have shown options in a fixed order, which could make neighbouring options look linked. We cannot test this.
- Chart: `charts/5_source_network.png`.

## Task 6. Finfluencer credibility, reliance and knowledge

**Finding.** Investors who find finfluencers very credible rely on them most, but even among followers who call them "not credible at all", 58.4% base at least some investments on their recommendations; knowledge does not differ detectably between investors with informal-only and other source profiles.

| Perceived credibility | Share of responses % | n | Some or most investments follow finfluencers % | Most investments % | Some or most: MF/ETF | Some or most: stocks |
|---|---|---|---|---|---|---|
| Not credible at all | 6.6 | 854 | 58.4 (52.8-64.0) | 29.8 (24.7-34.9) | 58.9 (51.7-66.0) | 58.7 (51.0-66.5) |
| Somewhat credible | 66.2 | 8,612 | 59.5 (55.9-63.1) | 20.4 (17.9-22.9) | 57.5 (53.9-61.2) | 61.7 (57.3-66.0) |
| Mostly credible | 18.5 | 2,506 | 64.8 (58.8-70.8) | 23.0 (19.8-26.2) | 66.7 (60.7-72.8) | 61.9 (54.6-69.2) |
| Very credible | 8.6 | 1,130 | 72.1 (65.5-78.7) | 40.9 (34.5-47.4) | 73.4 (66.9-80.0) | 69.9 (60.7-79.0) |

- **Reproduction:** 93.4% find them somewhat, mostly or very credible (published 93); 61.5% base some or most investments on them (published 62).
- **The published "93% moderately to highly credible" is mostly lukewarm:** 66.2% said only "somewhat credible" and 27.1% said mostly or very.
- Mostly/very credible against somewhat credible: +7.7 (+2.5 to +12.8) points on some-or-most reliance and +8.3 (+4.2 to +12.4) on most. The link is weaker for stocks than for MF/ETF.
- **Base:** investors who named finfluencers as a usual source for that product, 13,102 responses from 11,912 people, `WeightMainM2`. Not all investors, and not the public.
- **Questions:** credibility `A5_D5`, `SS_B5`, `FO_C5`, `REIT_INVIT_E5`, `GC_BONDS_F5`, `AIF_G5`; reliance is the matching item 6.

Knowledge by source profile (person level):

| Source profile | Share of investors % | n | Medium or high knowledge % | Correct on inflation question % |
|---|---|---|---|---|
| Informal only | 10.5 (9.1-11.8) | 2,082 | 33.8 (29.4-38.2) | 36.8 (32.2-41.4) |
| Mixed | 79.8 (78.7-80.9) | 17,019 | 35.8 (31.9-39.8) | 40.3 (36.6-44.0) |
| No informal source | 9.8 (8.7-10.8) | 2,083 | 34.1 (28.0-40.2) | 39.0 (33.3-44.8) |

- Informal-only against everyone else: -1.8 (-6.6 to +3.0) points on medium/high knowledge. Adjusted for the Task 2 factors and number of products, informal-only against mixed: +0.6 (-3.7 to +4.8) on medium/high knowledge and -1.8 (-6.2 to +2.6) on the inflation item. None is distinguishable from zero.
- Finfluencer users and non-users are also close: 36.2 (32.9-39.6) against 34.3 (29.3-39.3).
- Overall, 35.4% of investors have medium or high knowledge (published 35.5). The measure rests on one self-rating and one question, so it is a weak test of source quality.

## Task 7. Barriers among non-investors

**Finding.** Table 7.1 reproduces (74.1 / 73.4 / 50.7 / 26.2 against 74 / 73 / 51 / 26), and the broad barriers barely differ by area, gender or class; the clearest differences are in specific reasons, such as not knowing how to start (+4.3 (+2.6 to +6.0) points, rural against urban).

| Barrier | All % (95% CI) | Published | Urban | Rural | Male | Female | A | B | C/D/E |
|---|---|---|---|---|---|---|---|---|---|
| Complexity & information gaps | 74.1 (73.0-75.2) | 74 | 74.9 | 73.5 | 74.0 | 74.4 | 74.8 | 74.4 | 72.9 |
| Risk & return concerns | 73.4 (72.4-74.5) | 73 | 74.3 | 72.7 | 73.8 | 72.7 | 72.2 | 73.5 | 74.8 |
| Trust & transparency | 50.7 (49.8-51.5) | 51 | 51.6 | 49.9 | 51.0 | 50.0 | 50.7 | 50.7 | 50.6 |
| Cost | 26.2 (25.1-27.3) | 26 | 28.4 | 24.4 | 25.6 | 27.3 | 25.0 | 26.6 | 27.0 |
| Fear of losing money | 34.2 (32.9-35.6) | 34 | 33.0 | 35.3 | 34.2 | 34.3 | 31.2 | 34.8 | 36.8 |
| Doesn't know how product works | 27.8 (26.9-28.7) | 28 | 27.0 | 28.5 | 27.8 | 27.8 | 27.4 | 27.9 | 28.1 |
| Doesn't know how to start | 26.7 (25.8-27.6) | 27 | 24.4 | 28.7 | 26.9 | 26.2 | 27.1 | 26.6 | 26.4 |
| Information overload | 20.0 (19.1-20.9) | 20 | 19.4 | 20.5 | 21.1 | 17.8 | 22.5 | 19.7 | 17.5 |
| Not enough money | 11.4 (10.6-12.2) | 11 | 10.4 | 12.2 | 10.1 | 13.8 | 9.0 | 11.6 | 13.9 |
| n responses | 44,746 | 44,746 | 27,096 | 17,650 | 29,842 | 14,904 | 24,388 | 13,610 | 6,748 |
| n people | 21,937 |  | 12,712 | 9,225 | 14,543 | 7,394 | 11,366 | 6,927 | 3,644 |

(A, B and C/D/E are NCCS classes.) Differences in points (95% CI):

| Barrier | Rural minus urban | Woman minus man respondent | NCCS C/D/E minus A |
|---|---|---|---|
| Complexity & information gaps | -1.4 (-3.7 to +0.8) | +0.4 (-1.2 to +2.0) | -1.9 (-4.2 to +0.3) |
| Risk & return concerns | -1.7 (-3.8 to +0.5) | -1.1 (-2.7 to +0.5) | +2.6 (+0.4 to +4.8) |
| Trust & transparency | -1.7 (-3.4 to +0.0) | -1.0 (-2.6 to +0.5) | -0.1 (-2.0 to +1.7) |
| Cost | -4.0 (-6.2 to -1.9) | +1.7 (+0.0 to +3.4) | +2.0 (+0.0 to +4.0) |
| Fear of losing money | +2.3 (-0.5 to +5.1) | +0.1 (-2.0 to +2.1) | +5.6 (+3.0 to +8.2) |
| Doesn't know how product works | +1.5 (-0.3 to +3.4) | +0.0 (-1.6 to +1.6) | +0.7 (-1.3 to +2.6) |
| Doesn't know how to start | +4.3 (+2.6 to +6.0) | -0.7 (-2.1 to +0.7) | -0.6 (-2.4 to +1.1) |
| Information overload | +1.0 (-0.9 to +2.9) | -3.4 (-4.7 to -2.1) | -5.0 (-6.8 to -3.2) |
| Not enough money | +1.8 (+0.2 to +3.4) | +3.7 (+2.4 to +5.0) | +4.9 (+3.3 to +6.5) |

- **Questions:** `AA2_DD2`, `SS_BB2`, `FO_CC2`, `RI_EE2`, `GC_FF2`, `AIF_GG2`; weight `WeightMainM2`; responses pooled across products. All nine rows are within 0.4 points of the published figures, and the base matches exactly.
- **Only aware non-investors were asked.** Write "aware non-investors", not "non-investors" or "Indians".
- **These are shares of responses**, one per product a person answered on, and each response had exactly three picks. Someone who did not pick cost may still find cost a barrier.
- The first two groups contain four answer options each and the last two contain two or three, so part of the 74 / 73 / 51 / 26 ranking comes from how SEBI grouped the options. Fear of losing money is the most-cited of the single reasons in this table.
- Two small differences run against expectation: urban responses name cost more often than rural ones, and NCCS A names information overload more often than C/D/E. With 27 comparisons, treat intervals that only just exclude zero as noise.
- The base includes 116 people whom `QFL` marks as investors but who were asked these questions (see Task 3); they were kept to match the published base.

## Task 8. Case-household check (Sunita)

**Finding.** Among households like Sunita's (skilled worker, artisan or petty trader; household income Rs 15,001-20,000; town under 2 lakh or rural), 60.6% are aware of a securities product and 6.7% invest, so 89.0% of the aware ones do not (n = 1,445, 858 aware).

| Occupation | Place | n | n aware | Aware % | Investor % | % of aware who do not invest |
|---|---|---|---|---|---|---|
| Skilled worker, artisan or petty trader | Town under 2 lakh or rural | 1,445 | 858 | 60.6 (55.7-65.6) | 6.7 (4.9-8.4) | 89.0 (86.1-91.9) |
| Skilled worker, artisan or petty trader | Town under 2 lakh | 600 | 329 | 50.8 (40.6-61.0) | 5.8 (3.4-8.2) | 88.5 (84.2-92.9) |
| Skilled worker, artisan or petty trader | Rural | 845 | 529 | 64.6 (59.2-70.0) | 7.0 (4.7-9.3) | 89.2 (85.6-92.7) |
| Skilled worker, artisan or petty trader | Town under 2 lakh or rural, woman respondent | 175 | 88 | 47.7 (38.0-57.4) | 6.3 (2.2-10.4) | suppressed (n < 100) |
| Skilled worker, artisan or petty trader | Maharashtra, town under 2 lakh or rural | 99 | 67 | suppressed (n < 100) | suppressed (n < 100) | suppressed (n < 100) |
| Skilled worker, artisan or petty trader | Maharashtra, all areas | 409 | 339 | 78.9 (68.8-89.1) | 10.2 (5.8-14.5) | 87.1 (81.8-92.4) |
| Same plus own-account business, shop or self-employed professional | Town under 2 lakh or rural | 2,343 | 1,470 | 64.6 (60.5-68.6) | 8.0 (6.4-9.7) | 87.6 (85.0-90.1) |
| Same plus own-account business, shop or self-employed professional | Town under 2 lakh | 863 | 491 | 54.5 (45.6-63.3) | 8.4 (5.3-11.5) | 84.6 (79.3-89.8) |
| Same plus own-account business, shop or self-employed professional | Rural | 1,480 | 979 | 68.1 (63.8-72.4) | 7.9 (6.0-9.8) | 88.4 (85.5-91.2) |
| Same plus own-account business, shop or self-employed professional | Town under 2 lakh or rural, woman respondent | 279 | 152 | 53.5 (45.5-61.5) | 6.3 (2.8-9.8) | 88.2 (81.6-94.8) |
| Same plus own-account business, shop or self-employed professional | Maharashtra, town under 2 lakh or rural | 162 | 109 | 71.3 (62.3-80.3) | 10.8 (3.8-17.9) | 84.8 (75.3-94.3) |
| Same plus own-account business, shop or self-employed professional | Maharashtra, all areas | 554 | 450 | 78.5 (69.7-87.3) | 12.2 (7.4-16.9) | 84.5 (78.8-90.2) |

- **Source:** listing sample, `Weight_to_Sample`; `Q14`, `Q10`, `SELECTED_CLASS`, `SELECTED_STATE`.
- **Fix the case text:** the plan gives Rs 18,000 as Sunita's own earnings, but the survey band is total **household** income. This comparison only holds if Rs 18,000 is her household's income.
- **Maharashtra, small town or rural:** the narrow group has n = 99 and is suppressed. The wider occupation group has n = 162 and wide intervals; use it as background only. "Maharashtra, all areas" includes Mumbai and Pune.
- Occupation is the respondent's, and the survey has no tailoring code. Sunita is fictional; these figures describe similar households, not her.

## Task 9. Grievance recourse and protection

**Finding.** 61.5% would take a grievance to the police first and 14.2% to SEBI, and only 5.6% know of SEBI's grievance mechanisms (4.9% of aware non-investors).

| Group | n | Police first | Broker first | SEBI first | Aware of SEBI grievance mechanisms | Names RBI | Names SEBI | Names RBI but not SEBI | Wants fraud/scam training |
|---|---|---|---|---|---|---|---|---|---|
| All | 53,357 | 61.5 (59.7-63.4) | 21.8 (20.3-23.2) | 14.2 (12.8-15.4) | 5.6 (4.7-6.5) | 73.2 (71.4-75.0) | 21.2 (19.8-22.6) | 54.2 (52.5-55.8) | 58.7 (57.2-60.2) |
| Investors | 21,300 | 42.6 (39.5-45.7) | 32.3 (29.8-34.7) | 23.9 (21.2-26.7) | 19.9 (17.4-22.4) | 83.5 (81.3-85.6) | 47.0 (43.6-50.4) | 39.7 (36.8-42.7) | 60.2 (58.3-62.2) |
| All non-investors | 32,057 | 63.5 (61.6-65.4) | 20.7 (19.2-22.2) | 13.1 (11.8-14.4) | 4.1 (3.4-4.9) | 72.1 (70.3-74.0) | 18.5 (17.2-19.8) | 55.7 (54.0-57.4) | 58.5 (56.9-60.1) |
| Aware non-investors | 21,821 | 61.0 (58.9-63.2) | 22.2 (20.4-23.9) | 14.1 (12.5-15.6) | 4.9 (3.9-5.8) | 78.1 (76.2-80.0) | 24.7 (23.1-26.3) | 55.8 (53.9-57.7) | 60.6 (58.9-62.4) |
| Unaware | 10,236 | 67.9 (65.4-70.3) | 18.1 (16.2-19.9) | 11.5 (9.9-13.1) | 2.8 (2.2-3.4) | 61.8 (59.2-64.4) | 7.7 (6.6-8.8) | 55.5 (53.0-58.0) | 54.9 (52.6-57.1) |
| Urban | 33,069 | 56.0 (52.8-59.2) | 24.2 (21.6-26.7) | 16.6 (14.3-18.9) | 9.4 (7.8-11.1) | 73.7 (70.6-76.8) | 24.9 (22.4-27.3) | 51.3 (48.6-54.0) | 56.8 (54.4-59.1) |
| Rural | 20,288 | 65.3 (63.2-67.4) | 20.1 (18.4-21.8) | 12.5 (11.0-13.9) | 3.1 (2.6-3.5) | 72.9 (70.7-75.0) | 18.7 (17.2-20.3) | 56.1 (54.0-58.1) | 60.0 (58.0-61.9) |
| Low knowledge | 39,544 | 62.5 (60.6-64.5) | 21.0 (19.4-22.6) | 13.8 (12.4-15.1) | 4.7 (4.0-5.5) | 70.5 (68.5-72.4) | 17.5 (16.3-18.8) | 55.0 (53.2-56.8) | 57.1 (55.5-58.7) |
| Medium knowledge | 10,282 | 58.5 (55.4-61.6) | 25.3 (23.2-27.5) | 14.4 (12.2-16.5) | 5.1 (3.3-6.9) | 85.8 (84.0-87.5) | 34.1 (31.4-36.7) | 53.9 (51.1-56.6) | 65.8 (63.0-68.7) |
| High knowledge | 3,531 | 50.8 (45.1-56.5) | 24.2 (20.5-27.8) | 24.0 (19.9-28.0) | 33.2 (27.8-38.6) | 80.3 (75.5-85.0) | 52.0 (45.8-58.2) | 32.4 (27.9-37.0) | 63.5 (60.0-67.1) |

**Low-protection group (our own definition).** 54.5 (52.5-56.5)% of aware non-investors have low knowledge AND do not name SEBI AND are unaware of its grievance mechanisms (n = 21,821).

| Among aware non-investors | % (95% CI) |
|---|---|
| Low knowledge | 72.8 (70.9-74.7) |
| Does not name SEBI | 75.3 (73.7-76.9) |
| Unaware of grievance mechanisms | 95.1 (94.2-96.1) |
| **All three: low-protection group** | 54.5 (52.5-56.5) |
| Urban | 52.8 (49.5-56.1) |
| Rural | 55.8 (53.4-58.2) |
| Last two conditions only, ignoring knowledge | 72.3 (70.7-74.0) |
| Same three conditions among investors, for comparison | 33.0 (29.4-36.5) |

- **The survey does not measure scam victimisation.** The low-protection group is a gap in knowledge and recourse, not a count of victims or a probability of being scammed. No scam-reduction percentage can be derived from this data.
- **Reproduction:** all 25 published figures checked (Tables 12.1 and 12.2, Figs 11.4 and 13.4) match to within 0.52 points.
- **Questions:** `Q16M` (one answer: whom would you approach **first** "in case of any grievances"), `Q17M`, `Q1A`, `Q20F` (multi-select), `Q13M`; weight `WeightMainM2`; n = 53,357.
- `Q16M` does not mention fraud. Going to the police about a crime is reasonable; the finding is that SEBI's own channel is little known, not that people are wrong.
- `Q1A` asks which bodies regulate **or operate** the securities market. RBI does regulate parts of it, so "names RBI but not SEBI" shows a missed regulator, not a wrong answer.
- "Unaware" means aware of none of the seven securities products. All groups were asked these questions.
- Rural minus urban for the low-protection group: +3.0 (-1.1 to +7.1) points. Low knowledge rests on one self-rating and one inflation question (Task 3).
- Chart: `charts/6_recourse.png`.

## Task 10. Following finfluencers with low knowledge

**Finding.** 41.2% of investors who follow finfluencers both base some or most investments on their recommendations and have low knowledge (n = 11,912 followers).

| Among investors who follow finfluencers | % (95% CI) |
|---|---|
| Base some or most investments on them | 62.9 (59.5-66.2) |
| Base most investments on them | 24.4 (22.0-26.7) |
| Low knowledge | 63.8 (60.3-67.2) |
| **Some or most, and low knowledge** | 41.2 (38.7-43.8) |
| Most, and low knowledge | 17.0 (15.0-19.0) |

- **Low knowledge is common either way:** 65.6 (61.7-69.5) among those who act on finfluencers and 60.6 (57.0-64.2) among followers who do not, a difference of +5.0 (+1.9 to +8.2) points. The combined figure describes a group to reach; it does not show that finfluencers attract or create low knowledge.
- **Person level:** someone who follows finfluencers for two products counts as acting on them if they do so for either. Per response the combined figure is 40.0 (37.5-42.6).
- "Follow" means they named finfluencers among their top three usual sources. Questions as in Task 6, plus `Q13M`; weight `WeightMainM2`.

## Addendum (31 Dec 2026): where aware non-investors heard of securities products
- **83.8%** of aware non-investors name friends/family, financial influencers or online investment communities as a source of awareness for at least one of seven securities product groups (n = 21,821, weight `WeightMainM2`). Friends/family 60.9%, influencers 64.0%, online communities 32.6%.
- Script: `analysis/check_noninvestor_sources.py`. The reviewer got 84.0% (CI 82.6-85.4) from six product groups.
- This is Q4M, "sources of awareness". It is not the same question as investors' "top three sources" (90%), so do not present the two as a like-for-like comparison.
