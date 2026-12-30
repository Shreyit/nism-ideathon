# NiveshSetu | Complete research and submission plan
**NISM Ideathon 2026**  
**Research title:** Beyond Financial Literacy: Social Networks and the Financial Awarenessâ€“Action Gap in India  
**Subtitle:** Evidence from SEBI Investor Surveys 2015 and 2025  
**Primary theme:** Informed Investing and Investor Behaviour. Supporting theme: Investor Education and Financial Inclusion.  
**Status:** Research and implementation proposal; no new respondent-level results, prototype testing or pilot outcomes are claimed.

## 1. Submission specifications and strategy

The uploaded NISM *Ideathon 2026 Deliverables from Students* PDF, pp. 1â€“3, calls for a real or hypothetical case study and root-cause analysis, an A4 report of 4â€“5 pages (Times New Roman, 12 pt, 1.5 line spacing, approximately 1,500â€“1,800 words), and ten core slides. The maximum is twelve slides including title and thank-you slides. The report elaborates on the presentation. The banner shows 31 December 2026 as the deadline; confirm the actual submission cutoff separately. The ten core slides must cover the case, lacunae, idea, design, resources, stakeholders, regulatory perspective, policy changes, risk mitigation, and feasibility. Clarity, practical implementation and evidence-based impact matter more than elaborate theory.

**Submission strategy:** use the official survey findings as completed secondary evidence; present original statistical analysis as proposed unless it has actually been run. Use the 2025 survey as the main empirical dataset, and 2015 as a cautious historical reference. Show one case and one implementable solution rather than three loosely connected research projects. Do not make delivery dependent on recovering the 2015 ZIP.

## 2. Problem statement, case and novelty

SEBI reports 63% household awareness of securities products and 9.5% participation, an aggregate difference of 53.5 percentage points. This difference is not automatically the proportion of aware non-investors; that requires the joint distribution. National participation is 15% in urban areas and 6% in rural areas (2025 report, p. 38). The non-investor barriers include information accessibility and complexity (74%), concerns about risk and returns (73%), trust and transparency (51%), and costs (26%) (p. 45). Among investor information sources, personal contacts (59%), finfluencers (56%), online investment communities (34%), professionals (25%), and institutional websites (21%) stand out (Fig. 9.1, p. 61). These are overlapping response categories, with different populations across charts. They motivate hypotheses, not causal conclusions.

**Hypothetical case:** Sunita, a 36-year-old self-employed tailoring worker in semi-urban Maharashtra, earns an illustrative â‚¹18,000 in a typical month, spends â‚¹15,000 on essentials and pays â‚¹2,000 toward debt. Her remaining â‚¹1,000 is not necessarily investible surplus. Income varies. She hears about mutual funds and shares from relatives and online content. A relative's losses discourage her; an influencer promises unrealistic returns. She cannot easily verify competing advice. Her awareness is present but comprehension, trust and economic capacity may constrain action. The figures and persona are fictional, not survey observations.

**Root causes to investigate:** (1) uneven economic capacity; (2) limited access to credible sources within trusted networks; (3) information complexity and misunderstanding; (4) subjective risk and institutional distrust. Existing investor education, risk disclosures and grievance platforms already address important parts of the problem. The proposed gap is not the absence of education, but the need for context-sensitive delivery, independent verification and measured comprehension within social networks. SEBI's existing Investor Awareness Test and learning pathways make a generic quiz alone insufficient as a novelty claim.

**Idea:** NiveshSetu is a multilingual, low-bandwidth educational decision-support tool that assesses barriers, maps reported sources, directs households to verified materials, teaches risk through simple scenarios, and supports trained community educators. It neither recommends securities nor executes transactions. A household's informed decision to defer investment is a successful outcome.

## 3. Research questions and hypotheses

Main question: How are information channels, social influence, risk perceptions, trust and household resources associated with securities-market participation among aware Indian households?

| Objective | Hypothesis (to test, not a finding) | Analysis |
|---|---|---|
| Measure awareness and action | H1: Awarenessâ€“participation gaps differ across socioeconomic groups | Weighted cross-tabs |
| Explain economic and risk barriers | H2: Resource constraints and conservative risk preferences are associated with non-participation among aware households | Stratified analysis; weighted logistic regression with common-universe predictors |
| Study information channels | H3: Formal/informal source profiles are associated with different knowledge and intention outcomes within eligible respondents | Source network, cross-tabs, regression |
| Study influence and credibility | H4: Perceived finfluencer credibility is associated with reported reliance among eligible investors | Ordinal cross-tabs/regression |
| Study changes over time | H5: Common concepts show differences across survey years after valid harmonisation, if possible | Separate-year descriptive profiles; conditional harmonised analysis |
| Evaluate solution | H6: Contextual, network-supported education improves scenario-based decision quality versus generic materials | Proposed controlled pilot |

## 4. Theoretical framework

- Granovetter (1973, 1985): weak ties may provide novel information; economic decisions are embedded in social relationships. Do not infer tie strength from a family/peer source flag.
- Burt (1992): structural holes and brokerage motivate bridges between informal networks and institutional knowledge. Actual brokerage requires relational data.
- Coleman (1988): social capital motivates trusted, collective learning, but trust is not the same as accuracy.
- Prof. Bino Paul's research on migrant construction workers and street-vendor networks offers an Indian informal-economy lens. Verify the exact assigned readings and empirical findings with the instructor before quoting or attributing them.
- Shannon (1948): entropy measures statistical diversity/uncertainty. Weaver (1949), pp. 4â€“8, distinguishes transmission, meaning and effects. Operationalise these as reach, comprehension and decision quality, respectively; not as interchangeable measures.
- Simon (1955), Kahneman and Tversky (1979), Sen (1999): bounded rationality, perceived gains/losses and substantive capability. Conservative choices may be rational rather than biased.

Conceptual model: socioeconomic resources + source exposure + trust â†’ knowledge and risk perception â†’ intention and reported behaviour. These arrows represent hypotheses, not established causal effects. Shared environments, homophily and reverse causality are plausible alternatives.

## 5. Data sources, variable extraction and coding plan

The 2015 report describes 204,694 listing households and 50,453 main-survey households. It explicitly warns in Box I (printed pp. 6â€“7) that targeted sampling towards demat-heavy areas limits comparisons with random samples. The 2025 report describes a 91,950-household listing survey and a 53,357-respondent main survey with boosters (pp. 10â€“19). Use the correct weights and sample universes. The raw respondent ZIPs and original saved Markdown file are not mounted in the current session; the earlier Markdown text is available in the conversation and is the basis for this reconstructed plan. Exact columns, response coding, weights and routing are not verified. No raw survey analysis is claimed.

### Priority variables and source locator

| Group | Variables to extract | Role and universe | Report locator (2025; 2015) |
|---|---|---|---|
| Awareness | Any securities awareness; product-specific awareness | Eligibility/exposure, listing | Ch. 4, Tables 4.1â€“4.3; Ch. 4 Fig. 4.1â€“4.2, Ch. 5 Fig. 5.3 |
| Participation | Current holding of common products (shares and mutual funds if equivalent); any securities holding | Primary outcome, listing | Ch. 5 Tables 5.1â€“5.4; Ch. 4 Fig. 4.6â€“4.7, Ch. 5 Fig. 5.1â€“5.2 |
| Intention/status | Intender; non-intender; current investor; dormant; lapser | Secondary outcomes, appropriate module | Ch. 6, 8, 10; 2015 comparability to check |
| Knowledge | Product knowledge items; knowledge classification; knowledge of how to begin | Predictor or barrier, eligible respondents | Ch. 5 Box 5, Ch. 7 Table 7.1, Ch. 8 Fig. 8.2; Ch. 4 barriers, Ch. 10 education |
| Social/financial sources | Personal contacts; professional advice; online groups; finfluencers; media; research; official websites; education channels | Binary source flags within each module | Ch. 7 Table 7.3 (non-investor awareness media); Ch. 9 Fig. 9.1 (investor usual sources); 2015 Ch. 6 Fig. 6.4 (IPO), Ch. 7 Fig. 7.3 (MF), Ch. 8 |
| Social inf[?997;1nluence | Peer/adviser recommendations; peer influence triggers; perceived finfluencer credibility; decisions based on influencers | Motivation/association; eligible investor or non-investor subgroups | Ch. 7 Table 7.2; Ch. 9 Table 9.1 and pp. 61â€“62; 2015 Ch. 8 Fig. 8.3â€“8.4 |
| Trust | Product/institution distrust, transparency concerns; adviser trust | Barrier or proxy; distinguish from regulator awareness | Ch. 7 Table 7.1; Ch. 13 Fig. 13.5; 2015 Ch. 8 Fig. 8.4 |
| Risk and returns | Risk tolerance, fear of loss, return uncertainty, perceived product risk/return, objectives and horizon | Predictor, barrier or profile as routed | Ch. 7, 9, 13; 2015 Ch. 9 Fig. 9.1â€“9.7 |
| Economic barriers | Cost, minimum investment, fees, liquidity; financial resources | Non-investor barriers or financial profile | Ch. 7 Table 7.1, Ch. 13; 2015 Ch. 4 Figs. 4.3â€“4.4, 4.8â€“4.9 |
| Complexity | Information overload, product complexity, difficulty starting, access/process barriers | Reported barrier, product-specific | Ch. 7 Table 7.1 and p. 45; 2015 Ch. 4 Fig. 4.8â€“4.9 |
| Demographics | Income band, occupation, age, education, gender, rural/urban, state, socioeconomic class | Controls/moderators; distinguish respondent and chief earner | Ch. 2, 4, 5; 2015 Ch. 3â€“5 |
| Intervention design | Education channel, format, language, topic preference, education exposure, grievance awareness | Implementation outcomes or profile | Ch. 11â€“12; 2015 Ch. 10 |
| Survey design | Respondent/household ID, year, listing/main marker, product ID, weights, strata/PSU if released, eligibility | Required for reproducible analysis | Both methodology chapters and codebooks |

Earlier MD question identifiers (Q21.a, QRT, Q4, QA3â€“QA6, QAA2â€“GG2 and other product modules) are candidate labels from presentation material, not confirmed raw column names. Validate before use. The full dictionary should record file, raw column, exact question, labels, value codes, missing codes, unit, survey weight, eligibility, response cap, year, harmonisation status, analysis role and provenance. Encode structural skips as NA, not zero. Use 0/1 only for valid binary responses; retain ordinal risk and credibility categories unless a defensible recode is specified.

**New primary variables:** income volatility, emergency buffer, household obligations if unavailable, frequency and share of advice from each channel, trust in specific contacts, relationship type, contact-to-contact ties, advice verification, and scenario-based decision quality. Collect only with consent and minimal identifying information. Occupation is not a direct measure of irregular income.

## 6. Analysis workflow and deliverable charts

| Step | Method | Output | Decision enabled |
|---|---|---|---|
| 1 | Audit both datasets, sample design, skip logic, missing values and weights | Variable crosswalk, coverage counts | Which claims are supportable? |
| 2 | Reproduce 2025 published listing estimates | Awareness and participation bars | Validate cleaning and weighting |
| 3 | Weighted cross-tabs of awareness/participation by demographic group | Urban/rural, education and income gap chart | Identify underserved groups |
| 4 | Profile barriers and motivations within non-investors | Barrier heatmap by segment | Choose content modules |
| 5 | Construct source co-occurrence network within one eligible module | Weighted source network | Select bridging channels |
| 6 | Model participation among aware households with shared predictors; separately model intention among non-investors | Adjusted marginal effects and uncertainty | Prioritise associated factors |
| 7 | Model credibility versus reliance and knowledge within eligible investor groups | Association plot | Design verification prompts |
| 8 | Compare historical concepts only where valid | Side-by-side evidence matrix | Historical context without spurious trends |
| 9 | Implement rules and prototype | Three screens and case walkthrough | Demonstrate practical utility |
| 10 | Pilot evaluation after consent/approval | Effect estimates and limitations | Test whether it works |

Weighted awareness rate = sum(w_i A_i)/sum(w_i); participation rate similarly. Aggregate gap = 100 Ã— (awareness âˆ’ participation). Aware non-participation = sum(w_i A_i(1âˆ’Y_i))/sum(w_i A_i). Use same products and population. Report weighted estimates and unweighted eligible n, design-aware intervals where available. The first two rates alone do not prove the joint measure.

Regression: logit Pr(Y=1 | A=1) = intercept + knowledge + risk + trust + source flags + household controls, but only include predictors measured in a shared eligible universe. If common predictors are unavailable, fit a reduced model. Never use investor-only responses to predict whether a respondent is an investor, or non-investor-only reasons as universal predictors. Model non-investor intention and investor behaviour separately. Prefer interpretable marginal effects to complex ML. Report associations, not causation. Do not claim a predictive or explanatory result before fitting.

### Social network analysis and Shannon

Let B_ij=1 if eligible respondent i selected source j, otherwise 0 for valid nonselection. Use one row per unique respondent in a common module or use product-specific networks separately. For survey-weighted source co-occurrence use C=Báµ€WB (W diagonal weights); remove diagonal for edges. Normalise with weighted Jaccard C_jk/(C_jj+C_kkâˆ’C_jk), using the original diagonal counts. Report node popularity separately; show only supported links. Plot a source-category network (not actual friendships). Avoid enormous respondent projection BBáµ€; unnecessary. Assess formal-source overlap with peer/digital sources, source breadth, and segments based on source flags. Aggregate published percentages alone cannot recover co-occurrence.

For respondent-level exposure shares p_j, H=âˆ’Î£p_j logâ‚‚p_j; normalize by logâ‚‚m for fixed m categories. Binary or top-three selections do not supply exposure shares; equal weighting yields only logâ‚‚(number selected). Use source breadth and flags as the main metrics. Cohort entropy of normalized weighted source mentions is possible if clearly labelled as a distribution of mentions, not person-level attention. Credibility and comprehension must be measured independently. True interpersonal centrality, diffusion, tie strength and brokerage require separate consented relational data; do not invent them.

### 2015â€“2025 comparison gate

2015's targeted sampling is explicitly different from 2025's random listing approach. Start with qualitative comparison of reported barriers and sources and carefully labelled original-year summaries. Only compare rates quantitatively if product definitions, question wording, reference periods, survey universes, and weighting/selection differences can be defensibly addressed. Restrict to common products; harmonise income bands (inflation-aware), demographics and geography. IPO/MF-specific 2015 sources are not interchangeable with overall 2025 sources. Do not compare finfluencers directly when no corresponding 2015 measure exists. Treat as repeated cross-sections, not a panel; don't attribute changes to digitalisation causally. If the 2015 raw ZIP is inaccessible, use published figures as context, not a national trend estimate. No raw 2015â€“2025 difference should appear without validation.

## 7. Solution architecture and strategy

Prototype flow: consent and language â†’ short barrier/source questionnaire â†’ transparent rule-based diagnostic â†’ curated educational card and official source link â†’ simple risk/cash-flow scenario â†’ comprehension check and teach-back â†’ optional community educator/referral â†’ anonymous evaluation (opt-in). Start with Hindi and English; Marathi is a proposed extension after bilingual review. Mobile web/PWA with downloadable cards; no bank or demat credentials, transaction execution, product recommendations or unsupported AI risk ratings. Use human-reviewed translations, versioned source links, a correction/report button and local/offline storage where practical.

| Observed self-reported barrier | Intervention |
|---|---|
| Knowledge or complexity | Plain-language, visual risk/return explanation and teach-back |
| Financial constraints | Hypothetical cash-flow stress scenario; explain liquidity and obligations; no investment pressure |
| Peer/digital dependence | Independent verification checklist and official resources; invite optional community educator |
| Low trust or unclear recourse | Explain investor rights, official registration checks and grievance pathways |
| Information overload | Short topic-specific cards with provenance rather than more generic content |

For a first demo, show Sunita's onboarding, self-reported information source map, a risk explanation, one cash-flow shock scenario and a comprehension question. No elaborate GNN or live LLM needed. A later RAG assistant may retrieve approved educational resources only, with citations and human-reviewed fallback. Compare against SEBI's existing Investor Awareness Test, education content and Riskometer; the proposed differentiator is combined network/context-aware routing and measured comprehension, not the individual features alone. Novelty beyond that needs a landscape review.

## 8. Resources, stakeholders and regulatory alignment

Hardware: ordinary team laptops, mobile devices for accessibility testing, internet access, optional assisted kiosk. Software: Python/pandas, R survey, NetworkX, lightweight web front end (e.g. Streamlit for demo), local storage, Git, optional later hosting. People: 2â€“4 students dividing data, theory/regulation, UX/development and report/QA, with mentor, bilingual reviewer and community educator. Proposed pilot planning budget â‚¹15,000: hosting/tools â‚¹2,000; translation/content review â‚¹4,000; outreach/travel â‚¹5,000; participant materials/accessibility â‚¹3,000; contingency â‚¹1,000. Illustrative, not vendor quotes; student labour excluded.

Stakeholders: SEBI for securities-market investor protection/education and official sources; NISM for education and proposed curriculum/educator support; exchanges/depositories/AMFI for existing educational resources; SHGs/worker associations/CSCs for optional assisted outreach; faculty for ethics and evaluation. No partnership or regulatory approval is claimed. RBI is relevant only to general banking/payment education; police/cybercrime channels only if appropriate to a fraud incident.

Existing mechanisms: SEBI Act investor-protection mandate; SEBI Investment Advisers Regulations, 2013 (as amended), registered advice boundary; mutual fund Riskometer disclosures; Investor Charter; SCORES/ODR for eligible securities-market grievances; existing awareness programmes and SIAT learning pathways. Refer users to relevant official channels; do not imply SCORES handles every scam. For legal compliance before real deployment, review latest consolidated rules and applicable data protection obligations. Use consent, purpose limitation, minimal data, no public individual rankings, restricted access and deletion procedures. No paid promotion, commissions, personalised buy/sell or allocation recommendations, or claim of SEBI certification.

Proposed policy improvements (not existing mandates): pilot a network-assisted education module within existing investor education programmes; adopt comprehension and verification indicators alongside reach; standardise accessible regional-language risk explanations; publish anonymised evaluation metrics with minimum cell sizes. No statutory amendment is needed for a research-only prototype; seek appropriate institutional approval before formal adoption.

## 9. Impact, risk mitigation and pilot

Primary endpoint: share of participants making a predefined safer, informed choice in a standardized financial scenario (including appropriate deferral). Secondary endpoints: risk comprehension score (0â€“10), independent source-verification task success, knowledge retention at 2â€“4 weeks, usability across language/literacy groups, and optional referral completion. Do not use market participation as the sole outcome.

Proposed feasibility pilot: 60â€“100 consenting adults across comparable community groups; if practical randomise groups rather than individuals to reduce spillovers, with usual SEBI educational materials as control and NiveshSetu plus community facilitation as intervention. Collect baseline, immediate post-test and short follow-up. Use alternate equivalent scenario forms, a prespecified rubric, group-aware analysis, baseline-adjusted differences and confidence intervals. This is exploratory; a powered confirmatory sample depends on baseline rates, target effect, clustering and attrition. No real money is used. Use synthetic cases until ethics approval and consent. Check that the intervention does not increase undue risk appetite or shame non-investors.

Illustrative planning target, not a result: reduce unsafe choices in test scenarios from 40% in control to 28% with intervention. Absolute reduction 12 percentage points; relative reduction (40âˆ’28)/40=30%. These baselines and effect are assumptions only. Do not advertise 30% scam reduction or claim effectiveness without data. Risk mitigation is measured first through proxy behaviour, not actual scam incidence. Qualitative justification: more direct official-source access, understandable risk explanations and active verification practice. Real-world outcomes require longer follow-up.

Risks: nonrepresentative sample, survey comparability, self-report and reverse causality, stigma, bad translations, outdated links, misinformation and accidental advice. Mitigate with careful labelling, module-level analysis, human review, source dates, opt-out, privacy and pilot feedback. Scaling: reuse approved cards, train local facilitators, operate a lightweight web app and seek institutional support without commissions or user-data monetisation.

## 10. PPTX production blueprint (12 total slides)

| Actual slide | NISM core slot | Slide headline and content | Visual/evidence |
|---|---|---|---|
| 1 | Title | NiveshSetu: Beyond Financial Literacy; team and institution | Clean Indian academic theme |
| 2 | 1 â€” Case Study Overview | Sunita: aware, uncertain, irregular income; why this matters | Persona and 63% vs 9.5% bars |
| 3 | 2 â€” Lacunae Identified | Four barriers: complexity, risk, trust, cost; explain social channels | 74/73/51/26% chart with source |
| 4 | 3 â€” Idea Statement | A network-aware educational decision-support tool; not a trading platform | One-line solution, theory-to-feature mapping |
| 5 | 4 â€” Solution framework/design | Assess â†’ verify â†’ simulate â†’ learn â†’ check understanding | Flow diagram and mockup; peer/institution source chart inset |
| 6 | 5 â€” Resources required | Hardware, software, human roles and illustrative pilot budget | Three resource columns |
| 7 | 6 â€” Stakeholders/regulators | SEBI, NISM, community organisations, MIIs, faculty | Stakeholder map; proposed roles |
| 8 | 7 â€” Regulatory Perspective | Existing education, Riskometer, registered adviser boundary, grievance routing; privacy | Existing mechanism vs proposed complement |
| 9 | 8 â€” Suggested Regulatory/Policy Changes | Pilot network-assisted delivery, comprehension metrics and regional language content | Three policy proposals; no endorsement claimed |
| 10 | 9 â€” Risk Mitigation | Controlled pilot; unsafe-choice target 40% â†’ 28%, explicitly illustrative | Scenario target bars, absolute/relative difference and caveat |
| 11 | 10 â€” Impact & Feasibility | Phase plan, scalability, limitations, 2015/2025 comparison gate | Roadmap and success measures |
| 12 | Thank You | Informed choices, not participation at any cost; team contact if desired | Short references/QR only if verified |

Put report/table/page references in small footers on evidence slides. Use readable fonts and restrained Indian context (not regulator logos implying endorsement). No additional appendix slides. The research method is embedded in slides 3â€“5 and 10â€“11; the report carries the detailed explanation. If time is short use only verified secondary charts and a clearly illustrative prototype diagram.

## 11. Report structure and word budget

| Report section | Target words | Content |
|---|---:|---|
| 1. Case overview | 180 | Sunita, national problem and theme |
| 2. Lacunae and root causes | 300 | Evidence, network theory, research question, survey design caveat |
| 3. Idea statement | 120 | NiveshSetu, novelty and boundaries |
| 4. Proposed solution and research method | 350 | User journey, variables, source co-occurrence, comparison gate |
| 5. Resources | 100 | Hardware, software, people, estimated costs |
| 6. Stakeholders | 100 | Institutional roles and outreach |
| 7. Regulatory perspective | 160 | Education, advice boundary, disclosure, redress and privacy |
| 8. Policy suggestions | 110 | Three practical improvements |
| 9. Risk mitigation and evaluation | 170 | Pilot, outcomes, illustrative target |
| 10. Impact, feasibility and conclusion | 110 | Rollout, limitations and central message |
| Total body | 1,700 | Target; compact references and page-count check |

Use A4, 12 pt Times New Roman, 1.5 line spacing, standard margins; title compact rather than a separate cover if needed. References compact but complete. Verify final pagination after export; adjust prose to fit 4â€“5 pages without violating prescribed typography. Avoid past-tense claims about proposed research. Keep complex formulas in the internal plan rather than spending precious report space on mathematics.

## 12. Team execution plan

Today (submission-critical): (1) lock title and case, confirm form/cutoff; (2) verify chart numbers and sources; (3) prepare a consistent prototype mockup; (4) write 1,700-word report and 12-slide deck in parallel; (5) cross-check all numbers, claims and citation labels; (6) review page count, word count, slide count and submission format before upload. A four-person team may divide into data/evidence, theory/regulatory, product/UX and editorial/presentation; combine roles if fewer. Do not delay submission for unavailable microdata.

After submission / future implementation: weeks 1â€“2 data audit and descriptive analysis; weeks 3â€“4 source-network analysis and rule-based prototype; weeks 5â€“6 accessibility testing and ethical approval preparation; subsequent pilot only after approval and recruitment. Timeline is a proposed team plan, not completed work or a guaranteed schedule.

## 13. Evidence and references

- NISM. *Ideathon 2026 Deliverables from Students*, uploaded PDF, pp. 1â€“3.
- SEBI. *Investor Survey 2015*, printed pp. 6â€“7, chapters 3â€“10. https://www.sebi.gov.in/sebi_data/attachdocs/1491452612271.pdf
- SEBI. *Investor Survey 2025*, published Jan 2026, pp. 10â€“19, 25â€“42, 44â€“49, 54â€“65, 67â€“87. In particular, printed p. 38, p. 45, Fig. 9.1 on p. 61 and p. 62. https://www.sebi.gov.in/reports-and-statistics/research/jan-2026/investor-survey-2025-_99170.html
- SEBI. Investor education, awareness test and learning resources: https://investor.sebi.gov.in/ ; Riskometer: https://investor.sebi.gov.in/riskometer.html ; Investment advisers: https://investor.sebi.gov.in/investment_advisor.html ; Investor Charter: https://investor.sebi.gov.in/Investor-charter.html ; SCORES: https://scores.sebi.gov.in/
- Granovetter, M. (1973). The strength of weak ties. *American Journal of Sociology*, 78(6), 1360â€“1380. https://doi.org/10.1086/225469
- Granovetter, M. (1985). Economic action and social structure: The problem of embeddedness. *American Journal of Sociology*, 91(3), 481â€“510. https://doi.org/10.1086/228311
- Burt, R. S. (1992). *Structural Holes*. Harvard University Press.
- Coleman, J. S. (1988). Social capital in the creation of human capital. *American Journal of Sociology*, 94, S95â€“S120.
- Shannon, C. E. (1948). A mathematical theory of communication. *Bell System Technical Journal*, 27, 379â€“423, 623â€“656. Uploaded paper, Section 6.
- Shannon, C. E., & Weaver, W. (1949). *The Mathematical Theory of Communication*. University of Illinois Press. Weaver's contribution, pp. 4â€“8 (uploaded reading).
- Simon, H. A. (1955). A behavioral model of rational choice. *Quarterly Journal of Economics*, 69(1), 99â€“118.
- Kahneman, D., & Tversky, A. (1979). Prospect theory: An analysis of decision under risk. *Econometrica*, 47(2), 263â€“291.
- Sen, A. (1999). *Development as Freedom*. Verify exact edition and Prof. Bino Paul course references with mentor before submission.

**Final QA:** The existing MD file itself could not be reopened in this session; plan reconstructed from its complete earlier text. Raw ZIPs, codebooks and exact survey question routing were not available. Survey numbers above are published evidence, not original analysis. Hypothetical household, rules, target, budget and pilot design are choices made for this proposal; all need validation. No claims of partnerships, working deployed app, or actual impact. The submission should consistently label facts, proposed methods and illustrative assumptions.

