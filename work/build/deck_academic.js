// Dense academic deck. usage: node deck_academic.js <out.pptx> <apply_theme.js>
const pptxgen = require('pptxgenjs');
const { applyTheme } = require(process.argv[3]);
const OUT = process.argv[2];
const THEME = { name: "NiveshSetu Academic", headFontFace: "Cambria", bodyFontFace: "Calibri", colors: { dk1: "1F2A2A", lt1: "FFFFFF", dk2: "0E4A47", lt2: "EAF2F0", accent1: "0E4A47", accent2: "C8742A", accent3: "A63D2F", accent4: "6FA39B", accent5: "F3D9B8", accent6: "5B6B6A", hlink: "0E4A47", folHlink: "5B6B6A" } };
const pres = new pptxgen(); pres.layout = "LAYOUT_WIDE"; pres.theme = { headFontFace: "Cambria", bodyFontFace: "Calibri" };
pres.title = "NiveshSetu: Beyond Financial Literacy"; pres.author = "Divy Gauba, Shreyit Sinha, Utkarsh Rangari"; pres.company = "Tata Institute of Social Sciences, Mumbai";
const C = pres.SchemeColor, S = pres.ShapeType, X = 0.45, WID = 12.43;
const FS = 12.5, TS = 12;
pres.defineSlideMaster({ title: "TITLE", background: { color: C.text2 }, objects: [
  { placeholder: { options: { name: "title", type: "title", x: 0.8, y: 0.95, w: 11.7, h: 0.95, fontSize: 44, bold: true, color: C.background1, align: "left", valign: "bottom", margin: 0 }, text: "" } },
  { placeholder: { options: { name: "body", type: "body", x: 0.8, y: 2.0, w: 11.7, h: 0.9, fontSize: 22, color: C.accent5, align: "left", valign: "top", margin: 0 }, text: "" } }] });
pres.defineSlideMaster({ title: "CONTENT", background: { color: C.background1 }, objects: [
  { placeholder: { options: { name: "title", type: "title", x: X, y: 0.46, w: WID, h: 0.52, fontSize: 25, bold: true, color: C.text2, align: "left", valign: "middle", margin: 0 }, text: "" } },
  { placeholder: { options: { name: "heading", type: "body", x: X, y: 0.2, w: WID, h: 0.27, fontSize: 13, bold: true, color: C.accent3, align: "left", valign: "middle", margin: 0 }, text: "" } },
  { placeholder: { options: { name: "source", type: "body", x: X, y: 7.0, w: 11.7, h: 0.36, fontSize: 10, color: C.accent6, align: "left", valign: "middle", margin: 0 }, text: "" } }],
  slideNumber: { x: 12.28, y: 7.02, w: 0.6, h: 0.3, fontSize: 11, color: C.accent6, align: "right" } });
const HEADS = ["Case Study Overview", "Lacunae Identified", "Idea Statement", "Solution Framework / Design", "Resources Required", "Stakeholders & Regulators Involved", "Regulatory Perspective", "Suggested Regulatory / Policy Changes", "Probability of Scam Reduction / Risk Mitigation", "Impact & Feasibility"];
let hi = 0;
const mk = (title, src, notes) => { const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Core slides" }); s.addText(`${hi + 1}. ${HEADS[hi++]}`, { placeholder: "heading" }); s.addText(title, { placeholder: "title" }); s.addText(src, { placeholder: "source" }); s.addNotes(notes); return s; };
// "**bold** plain" -> runs
const rich = (t, o = {}) => t.split(/(\*\*[^*]+\*\*)/).filter(Boolean).map(r => r.startsWith("**") ? { text: r.slice(2, -2), options: { ...o, bold: true, color: o.hot || C.text2 } } : { text: r, options: { ...o } });
const T = (s, t, x, y, w, h, o = {}) => s.addText(typeof t === "string" ? rich(t, o.hot ? { hot: o.hot } : {}) : t, { x, y, w, h, fontSize: FS, color: C.text1, align: "left", valign: "top", margin: 0, isTextBox: true, ...o });
const H = (s, t, x, y, w, o = {}) => T(s, t, x, y, w, 0.28, { fontSize: 15, bold: true, color: C.text2, valign: "middle", ...o });
const L = (s, items, x, y, w, h, o = {}) => { const out = []; items.forEach((t, i) => { const r = rich(t); r.forEach((q, j) => { q.options = { ...q.options, ...(j === 0 ? { bullet: { indent: 11 } } : {}), ...(j === r.length - 1 && i < items.length - 1 ? { breakLine: true } : {}), paraSpaceAfter: o.gap ?? 3 }; out.push(q); }); }); T(s, out, x, y, w, h, o); };
const box = (s, x, y, w, h, fill, name) => s.addShape(S.rect, { x, y, w, h, fill: { color: fill || C.background2 }, line: { color: fill || C.background2 }, objectName: name || "Panel" });
const rl = (pt, c) => ({ type: "solid", pt, color: c || "0E4A47" }), no = { type: "none" };
// booktabs-style table: rules above and below the header and at the foot only
const TB = (s, rows, x, y, w, colW, o = {}) => {
  const n = rows.length, fs = o.fs || TS;
  const body = rows.map((r, i) => r.map((c, j) => ({ text: rich(String(c) || " ", i ? {} : { bold: true }), options: { fontSize: fs, bold: !i, color: i ? C.text1 : C.text2, align: (o.al || "")[j] === "r" ? "right" : "left", valign: i ? (o.va || "middle") : "bottom", border: [i === 0 ? rl(1.5) : i === 1 ? rl(0.75) : rl(0.25, "D5DFDD"), no, i === n - 1 ? rl(1.5) : i === 0 ? rl(0.75) : rl(0.25, "D5DFDD"), no], ...(o.hl && o.hl.includes(i) ? { fill: { color: C.background2 } } : {}) } })));
  s.addTable(body, { x, y, w, colW, ...(o.rowH ? { rowH: o.rowH } : {}), margin: [0.025, 0.07, 0.025, 0.05], objectName: o.name || "Table" });
};
const cap = (s, a, b, x, y, w) => T(s, [{ text: a + ". ", options: { bold: true, color: C.text2 } }, { text: b, options: { italic: true } }], x, y, w, 0.25, { fontSize: 12, valign: "middle" });
const ax = () => ({ catAxisLabelFontFace: "+mn-lt", valAxisLabelFontFace: "+mn-lt", dataLabelFontFace: "+mn-lt", legendFontFace: "+mn-lt", catAxisLabelFontSize: 11, dataLabelFontSize: 11, catAxisLabelColor: C.text1, dataLabelColor: C.text1, valAxisHidden: true, valGridLine: { style: "none" }, catGridLine: { style: "none" }, valAxisLineShow: false, showValue: true, dataLabelPosition: "outEnd", dataLabelFontBold: true });
const HB = (s, lab, val, x, y, w, h, max, alt, o = {}) => s.addChart(pres.ChartType.bar, [{ name: o.name || "Share (%)", labels: lab.slice().reverse(), values: val.slice().reverse() }], { x, y, w, h, barDir: "bar", barGapWidthPct: 35, chartColors: [C.accent2], ...ax(), showLegend: false, valAxisMinVal: o.min ?? 0, valAxisMaxVal: max, dataLabelFormatCode: o.fmt || "0", altText: alt, ...(o.extra || {}) });
let s;

/* 1 Title */
pres.addSection({ title: "Title" });
s = pres.addSlide({ masterName: "TITLE", sectionTitle: "Title" });
T(s, "NISM Ideathon 2026", 0.8, 0.5, 6, 0.35, { color: C.accent5, fontSize: 16, bold: true });
s.addText("NiveshSetu: Beyond Financial Literacy", { placeholder: "title" });
s.addText("Social Networks and the Financial Awareness–Action Gap in India", { placeholder: "body" });
T(s, [{ text: "Divy Gauba  |  Shreyit Sinha  |  Utkarsh Rangari", options: { bold: true, breakLine: true } }, { text: "Tata Institute of Social Sciences (TISS), Mumbai", options: { breakLine: true } }, { text: "Mentor: Dr. Purushottam Bhandare" }], 0.8, 2.75, 11.7, 1.0, { color: C.background1, fontSize: 16 });
s.addShape(S.line, { x: 0.8, y: 4.0, w: 11.7, h: 0, line: { color: C.accent4, width: 1 }, objectName: "Rule" });
T(s, "Abstract", 0.8, 4.15, 3, 0.32, { color: C.accent5, fontSize: 16, bold: true });
T(s, "We ask why most Indian households that know of securities products do not invest, and propose a response. In weighted data on 91,950 households from SEBI’s Investor Survey 2025, 84.9% of aware households do not invest. Socio-economic position is strongly associated with investing; a correct answer to an inflation question is not. Nine in ten investors use informal sources, and only 6% of respondents know SEBI’s grievance mechanisms. NiveshSetu is a free guide that helps people check a financial tip before acting on it and sends them to the right official help. We set a planning target of 30% fewer unsafe choices in test scenarios, and outline a six-month, ₹15,000 feasibility pilot that needs no new law.", 0.8, 4.5, 11.7, 1.75, { color: C.background1, fontSize: 15 });
T(s, [{ text: "Keywords: ", options: { bold: true } }, { text: "financial literacy; investor protection; information sources; financial fraud; household finance; India" }], 0.8, 6.45, 11.7, 0.35, { color: C.background2, fontSize: 13 });
s.addNotes("NiveshSetu means a bridge to investing. The abstract gives the whole argument: awareness is common, investing is rare, and the missing piece is trusted help at the moment a tip arrives. Say the message in three words: pause, check, decide.");

/* 2 Case */
pres.addSection({ title: "Core slides" });
s = mk("Sunita knows of mutual funds but cannot tell whom to trust", "Source: SEBI Investor Survey 2025, respondent-level data; authors’ weighted analysis. CIs clustered by 1,361 towns and villages. NCCS: class by chief earner’s education and durables owned. Sunita is fictional.",
  "Start with Sunita, then move to the table. Her household earns 18,000 rupees and has about 1,000 left. Three voices pull her in different directions. The table shows she is typical: 85 of every 100 aware households do not invest, 90 in rural areas. Among households like hers, 61 percent are aware and 7 percent invest. The 18,000 rupees is household income, which is how the survey records it.");
H(s, "The case", X, 1.1, 4.1);
T(s, "Sunita is 36 and stitches clothes at home in a small town in Maharashtra. She has heard of mutual funds and shares, but gets three signals that she cannot check.", X, 1.4, 4.1, 0.65);
TB(s, [["Household budget", "₹ a month"], ["Income", "18,000"], ["Essentials", "15,000"], ["Loan repayment", "2,000"], ["**Left over**", "**1,000**"]], X, 2.12, 4.1, [2.7, 1.4], { al: "lr", name: "Budget" });
L(s, ["**Relative:** “I lost money in shares.”", "**Video:** “Double your savings in six months.”", "**WhatsApp group:** “Guaranteed tips. Join today.”"], X, 3.52, 4.1, 0.8);
T(s, "She does nothing, or one day trusts the wrong person. Both come from one gap: she cannot judge a tip.", X, 4.36, 4.1, 0.45);
H(s, "Relevance to the theme", X, 5.02, 4.1);
L(s, ["**Investor awareness:** she knows products, not safeguards.", "**Financial literacy:** knowledge alone does not settle whom to trust.", "**Securities market:** fear and fraud both keep small savers away."], X, 5.32, 4.1, 1.5);
cap(s, "Table 1", "Awareness and investment by household group, 2025 (weighted %)", 4.85, 1.1, 8.0);
TB(s, [["Household group", "n", "Aware", "Invest", "Aware, not investing (95% CI)"],
  ["All households", "91,950", "63.1", "9.5", "**84.9** (83.1–86.7)"], ["Urban", "64,237", "74.1", "15.4", "79.3 (76.9–81.6)"], ["Rural", "27,713", "55.6", "5.6", "90.0 (89.1–90.9)"],
  ["NCCS A (highest class)", "41,068", "84.0", "24.0", "71.4 (68.6–74.1)"], ["NCCS B", "30,721", "66.0", "5.1", "92.3 (91.3–93.3)"], ["NCCS C/D/E", "20,161", "44.7", "2.4", "94.7 (93.5–95.8)"],
  ["Respondent is a man", "56,259", "66.1", "11.3", "83.0 (81.0–84.9)"], ["Respondent is a woman", "35,691", "58.0", "6.6", "88.7 (86.8–90.5)"],
  ["**Households like Sunita’s**", "1,445", "60.6", "6.7", "**89.0** (86.1–91.9)"]], 4.85, 1.38, 8.03, [2.75, 1.0, 0.85, 0.85, 2.58], { al: "lrrrr", hl: [1, 9], name: "Table 1" });
cap(s, "Figure 1", "Aware and investing households (%)", 4.85, 4.35, 4.4);
s.addChart(pres.ChartType.bar, [{ name: "Aware", labels: ["All", "Urban", "Rural", "Like Sunita’s"], values: [63, 74, 56, 61] }, { name: "Invest", labels: ["All", "Urban", "Rural", "Like Sunita’s"], values: [9.5, 15, 6, 7] }], { x: 4.75, y: 4.6, w: 4.5, h: 2.35, barDir: "col", barGapWidthPct: 45, chartColors: [C.accent4, C.accent2], ...ax(), showLegend: true, legendPos: "t", legendFontSize: 11, legendColor: C.text1, valAxisMinVal: 0, valAxisMaxVal: 88, dataLabelFormatCode: "General", altText: "Aware and investing households: all 63 and 9.5 percent, urban 74 and 15, rural 56 and 6, households like Sunita's 61 and 7" });
H(s, "Data and method", 9.45, 4.35, 3.43);
L(s, ["**Listing sample:** 91,950 households. **Main survey:** 53,357 respondents.", "**Aware:** knows at least one of seven securities products.", "**Like Sunita’s:** skilled worker, artisan or petty trader; ₹15,001–20,000 household income; village or town under 2 lakh.", "**Check:** our estimates match SEBI’s published figures to within one point."], 9.45, 4.65, 3.43, 2.3, { fontSize: 12 });

/* 3 Lacunae */
s = mk("Awareness is not enough: four gaps separate knowing from investing safely", "Sources: SEBI Investor Survey 2025, pp. 44–45, 61, 71, 77–78; authors’ weighted analysis. Fig. 2: 44,746 responses. Fig. 3: 25,147 responses. Fig. 4: weighted logit, n = 66,824 (inflation item: extended model, n = 43,121), against NCCS C/D/E, income up to ₹10,000, schooling to 10th, rural, wrong answer, man. Associations only.",
  "Take the four gaps in turn. Doubt: complexity and risk come far ahead of cost. Informal advice: friends and finfluencers lead, official websites come eighth. Weak protection: even investors rarely know the grievance system. Limited means: class, income and education go with investing, while a correct inflation answer does not. That last point is the evidence behind our title. These are associations, not causes, and the survey does not ask about scams.");
// four light cards, one per gap, drawn first so the content sits on top
[[X, 1.04, 2.57, "Gap 1"], [6.78, 1.04, 2.57, "Gap 2"], [X, 3.73, 2.45, "Gap 3"], [6.78, 3.73, 2.45, "Gap 4"]].forEach(([x, y, h, n]) => s.addShape(S.roundRect, { x, y, w: 6.1, h, rectRadius: 0.07, fill: { color: C.background2, transparency: 45 }, line: { color: C.accent4, width: 0.75, transparency: 35 }, objectName: n + " card" }));
const qx = [X + 0.14, 6.92], qw = 5.8;
H(s, "Gap 1. Doubt", qx[0], 1.1, qw); H(s, "Gap 2. Informal advice", qx[1], 1.1, qw);
H(s, "Gap 3. Weak protection", qx[0], 3.79, qw); H(s, "Gap 4. Limited means", qx[1], 3.79, qw);
cap(s, "Figure 2", "Barriers, aware non-investors (%)", qx[0], 1.37, 3.3);
HB(s, ["Complexity", "Risk and returns", "Trust, transparency", "Fear of losing money", "How product works", "How to start", "Cost", "Information overload"], [74, 73, 51, 34, 28, 27, 26, 20], qx[0] - 0.05, 1.56, 3.3, 2.02, 90, "Barriers: complexity 74, risk 73, trust 51, fear of loss 34, product 28, how to start 27, cost 26, overload 20 percent");
L(s, ["Complexity and risk are cited almost three times as often as cost.", "The pattern barely changes by class: complexity is 75% in NCCS A and 73% in C/D/E.", "“How to start” is 4.3 points higher in rural areas (CI 2.6–6.0).", "**Implication:** cheaper products alone will not close the gap."], qx[0] + 3.32, 1.17, 2.56, 2.4, { fontSize: 12 });
cap(s, "Figure 3", "Investors’ top three sources (%)", qx[1], 1.37, 3.3);
HB(s, ["Friends, family", "Finfluencers", "Online groups", "News and blogs", "Professionals", "Analysis reports", "Education resources", "Official websites"], [59, 56, 34, 28, 25, 25, 21, 21], qx[1] - 0.05, 1.56, 3.3, 2.02, 72, "Sources: friends 59, finfluencers 56, online groups 34, news 28, professionals 25, reports 25, education 21, official websites 21 percent");
L(s, ["**90.2%** name an informal source; **63.8%** name no official one.", "Only 10.5% rely on informal sources alone, so official links can fit existing habits.", "**41.2%** of investors who follow finfluencers act on them and have low knowledge.", "**83.8%** of aware non-investors heard of a product informally."], qx[1] + 3.32, 1.17, 2.56, 2.4, { fontSize: 12 });
cap(s, "Table 2", "Recourse and recognition (%)", qx[0], 4.06, 3.4);
TB(s, [["", "Investors", "Aware, not investing", "Unaware"], ["Police first", "42.6", "61.0", "67.9"], ["SEBI first", "23.9", "14.1", "11.5"], ["Names SEBI", "47.0", "24.7", "7.7"], ["Knows SEBI grievance route", "19.9", "4.9", "2.8"]], qx[0], 4.32, 3.4, [1.1, 0.74, 0.79, 0.77], { al: "lrrr", fs: 11, name: "Table 2" });
L(s, ["**54.5%** of aware non-investors (CI 52.5–56.5) have low knowledge, do not name SEBI **and** do not know its grievance route.", "This is a gap in protection, not a count of victims.", "58.7% of all respondents want training on fraud and scams."], qx[0] + 3.52, 3.86, 2.36, 2.28, { fontSize: 12 });
cap(s, "Figure 4", "Change in chance of investing (points)", qx[1], 4.06, 3.4);
HB(s, ["NCCS A", "Income ₹50k–1 lakh", "Graduate", "Urban", "Inflation answer right", "Woman respondent"], [12.8, 11.2, 8.3, 5.8, 0.2, -4.9], qx[1] - 0.05, 4.25, 3.4, 1.9, 17, "Associations in percentage points: NCCS A 12.8, income 11.2, graduate 8.3, urban 5.8, inflation 0.2, woman respondent minus 4.9", { min: -9, fmt: "+0.0;-0.0", name: "Percentage points", extra: { catAxisLabelPos: "low" } });
L(s, ["Class, income and education go with investing. A correct inflation answer does not (0.2; CI −0.9 to 1.3).", "Naming SEBI goes with +5.7 points (CI 4.5–7.0), though investing may itself teach this.", "For some families, not investing is sensible."], qx[1] + 3.42, 3.86, 2.46, 2.28, { fontSize: 12 });
box(s, X, 6.3, WID, 0.63);
T(s, "**Why current mechanisms are insufficient.** Fewer than 1% of respondents have attended an investor education programme, although 91% of those who did found it useful. SEBI’s annual report counts mainly reach: downloads, participants and impressions. It does not show whether people can spot a bad offer or know where to complain.", X + 0.12, 6.3, WID - 0.24, 0.63, { valign: "middle", fontSize: 12.5, hot: C.accent3 });

/* 4 Idea */
s = mk("NiveshSetu adds the missing last step: check a tip, then find the right help", "Sources: SEBI Annual Report 2025–26, ch. 8; SEBI press releases 64/2025 and 61/2026; NISM SIAT page. Novelty rests on our own search of public tools. The mapping from Weaver’s levels to outcomes is ours.",
  "Read the idea statement aloud. Then be open about what exists: India does not lack investor education. The table shows each official service and the part it leaves open. We found no public tool that combines routing by barrier and source, counting waiting as success, and testing judgement with genuine and fake offers. We do not claim to be first. The theory is only a lens: people decide inside relationships, losses loom large, and a message works only if it changes what people do.");
box(s, X, 1.1, WID, 0.92, C.text2, "Idea statement");
T(s, "NiveshSetu is a free, phone-based guide that helps people check a financial tip before acting on it and find the right official help. It recommends no product and handles no money. A well-informed decision to wait counts as success.", X + 0.2, 1.1, WID - 0.4, 0.92, { color: C.background1, fontSize: 16, bold: true, valign: "middle" });
cap(s, "Table 3", "What already exists, and what NiveshSetu adds", X, 2.12, 8.1);
TB(s, [["Existing service", "What it does well", "What it leaves open", "What we add"],
  ["Project Jagrook; Samajh Se Investing Simple", "National multilingual campaign; free course with 7 modules and 28 chapters", "Same path for every learner", "Start from the person’s own barrier"],
  ["Saarthi app", "7.2 lakh downloads; calculators, modules, videos", "User must know what to look for", "One matched resource, not a library"],
  ["SEBI Check; “@valid” UPI IDs", "Confirms that a payee is genuine", "Few people know when to use it", "A habit: check before you pay"],
  ["Investor Awareness Test (SIAT)", "25 questions, six languages, learning path", "Tests knowledge; needs email and Aadhaar", "Tests judgement; needs no identity"],
  ["SMARTs trainers", "822 trainers in 245 districts", "Counted by programmes and attendance", "A short before-and-after test they can use"]], X, 2.4, 8.1, [1.85, 2.35, 1.95, 1.95], { fs: 12, name: "Table 3" });
T(s, "**Defensible claim.** India does not lack investor education. We found no public tool that combines (a) routing by barrier and information source, (b) informed waiting as a success, and (c) a test of judgement with both genuine and fake offers. We link to official services and do not copy them.", X, 5.45, 8.1, 0.8, { hot: C.accent3 });
H(s, "What it seeks to achieve", 8.85, 2.12, 4.03);
L(s, ["**Understand:** explain in one’s own words what could go wrong.", "**Check:** confirm registration and payee before paying.", "**Act:** know which agency handles which problem.", "**Decide:** invest, wait or refuse for a stated reason."], 8.85, 2.42, 4.03, 1.55);
H(s, "Conceptual basis", 8.85, 4.0, 4.03);
L(s, ["**Embeddedness:** economic decisions sit inside social relationships, so the tool asks whom people listen to (Granovetter, 1985).", "**Loss aversion:** losses weigh more than equal gains, in line with fear of loss as a barrier (34%) (Kahneman & Tversky, 1979).", "**Communication:** we adapt Weaver’s three levels to reach, understanding and action (Shannon & Weaver, 1949)."], 8.85, 4.3, 4.03, 2.15, { fontSize: 12 });
T(s, "**Research question.** Does a short, routed check improve judgement on genuine and fake offers more than official material alone?", X, 6.4, WID, 0.4, { valign: "middle", fontSize: 14 });

/* 5 Solution */
s = mk("Five short steps take a user from a tip to the right help", "Sources: Drexler et al. (2014); Carpena et al. (2019); Burke et al. (2022); Kubilay et al. (2023). Teach-back is a design choice; we found no strong trial of it for investors. Screen is an illustration, not a working product.",
  "Walk through Sunita's session. Ask: she fears loss and listens to relatives and videos. Check: the video promises guaranteed returns, so she stops. Practise: she handles genuine offers, fake offers and a low-income month. Explain: she says what could go wrong. Route: she is sent to SEBI's free beginner course and decides to wait. Each step has a reason in the evidence column. A pass means the payee is genuine, not that the investment is safe.");
cap(s, "Table 4", "The NiveshSetu session", X, 1.08, 9.3);
TB(s, [["Step", "What the user does", "Why it is designed this way", "What we record"],
  ["**1. Ask**", "Says what holds them back and whom they listen to", "Barriers and sources differ, so advice should too (slide 3)", "Barrier, sources"],
  ["**2. Check**", "Answers four questions: registered with SEBI? Confirmed on SEBI Check? Returns guaranteed? Being rushed?", "Simple rules raised good practice by 6–12 points; standard training did not (Dominican Republic)", "Checks completed"],
  ["**3. Practise**", "Chooses for fictional households facing genuine offers, fake offers and a low-income month", "Scam tips alone made people reject genuine messages too (Kenya)", "Unsafe choices; genuine offers wrongly rejected"],
  ["**4. Explain**", "Says in their own words what could go wrong; if unclear, gets a simpler card", "Shows understanding, not recall (our design choice)", "Clear or unclear"],
  ["**5. Route**", "Gets one official resource or contact; the group repeats the card after three months", "Education worked better with goals and counselling (Ahmedabad); effects fade without a reminder (US)", "Resource used; three-month test"]], X, 1.35, 9.3, [1.0, 3.25, 3.35, 1.7], { fs: 12, name: "Table 4" });
cap(s, "Table 5", "Routing rules (fixed and visible to the user)", X, 4.62, 5.6);
TB(s, [["If the user says…", "NiveshSetu points to…"], ["“I may lose money”", "SEBI course module on fraud and checking"], ["“I don’t know how to start”", "SEBI’s free beginner course; Saarthi"], ["“I don’t trust them”", "SEBI Check; registered-intermediary list"], ["“I have little left over”", "Emergency-fund lesson; waiting is a good result"], ["“I have already paid”", "1930 helpline at once"]], X, 4.88, 5.6, [2.15, 3.45], { fs: 12, name: "Table 5" });
H(s, "Delivery and safeguards", 6.3, 4.62, 3.45);
L(s, ["Light web page or printed card with a facilitator", "Hindi and English first, then Marathi", "Check card can be forwarded on WhatsApp to the group where a tip appears", "No name, phone number, Aadhaar, PAN or bank details; a self-chosen code links answers", "Fictional households and products only"], 6.3, 4.92, 3.45, 2.0, { fontSize: 12, gap: 2 });
s.addShape(S.roundRect, { x: 10.0, y: 1.1, w: 2.88, h: 5.0, rectRadius: 0.24, fill: { color: C.text1 }, line: { color: C.text1 }, objectName: "Phone" });
s.addShape(S.roundRect, { x: 10.12, y: 1.26, w: 2.64, h: 4.68, rectRadius: 0.14, fill: { color: C.background1 }, line: { color: C.background1 }, objectName: "Screen" });
T(s, "Check this tip", 10.28, 1.38, 2.32, 0.32, { bold: true, fontSize: 15, color: C.text2 });
T(s, "“Double your savings in six months”", 10.28, 1.72, 2.32, 0.48, { fontSize: 12, italic: true });
[["Registered with SEBI?", "No"], ["SEBI Check confirms?", "No"], ["Guaranteed returns?", "Yes"], ["Asked to hurry?", "Yes"]].forEach(([q, a], i) => { const y = 2.32 + i * 0.53; box(s, 10.28, y, 2.32, 0.44, C.background2, "Question"); T(s, q, 10.36, y, 1.7, 0.44, { fontSize: 12, valign: "middle" }); T(s, a, 12.05, y, 0.47, 0.44, { fontSize: 12, bold: true, color: C.accent3, align: "right", valign: "middle" }); });
s.addText("Stop. Do not pay.", { shape: S.rect, x: 10.28, y: 4.5, w: 2.32, h: 0.46, fill: { color: C.accent3 }, line: { color: C.accent3 }, color: C.background1, bold: true, fontSize: 14, align: "center", valign: "middle", margin: 0, objectName: "Warning" });
T(s, "Already paid? Call 1930 now.", 10.28, 5.05, 2.32, 0.7, { fontSize: 12, bold: true, color: C.text2, align: "center", valign: "middle" });
T(s, "**A pass** means the payee is genuine, not that the investment is safe.", 10.0, 6.2, 2.88, 0.7, { fontSize: 12, hot: C.accent3 });

/* 6 Resources */
s = mk("A six-month pilot needs ₹15,000 and tools we already have", "Budget is the team’s own estimate, not a vendor quote. Student and mentor time is not costed. Cost per participant = ₹15,000 divided by 100 and by 60 participants.",
  "The pilot is deliberately cheap because it reuses what exists: our laptops, free software and official SEBI content. The largest cost is outreach. The cost per participant is 150 to 250 rupees, and most of that is one-off work such as translation. Student time is not costed, so a scaled version would need its own budget.");
cap(s, "Table 6", "Resources by type", X, 1.08, 7.6);
TB(s, [["Type", "Item", "Purpose", "Source"],
  ["**Hardware**", "Laptops", "Build the page, analyse results", "Already owned"], ["", "Two or three shared phones", "Sessions for people without a smartphone", "Team"], ["", "Printed check cards", "Offline use and take-home reminder", "Materials budget"],
  ["**Software**", "Web page that works offline", "Runs the five steps on low bandwidth", "Free tools; hosting budget"], ["", "Fixed, visible rules", "Every answer can be audited; no automated advice", "Team"], ["", "Analysis scripts", "Before, after and three-month comparison", "Free tools"],
  ["**Human**", "Three student members", "Data; content; fieldwork", "Team"], ["", "Faculty mentor", "Academic and ethics guidance", "TISS"], ["", "Bilingual reviewer", "Accuracy in Hindi, then Marathi", "Review budget"], ["", "Community facilitators", "Lead groups and repeat the card", "Ideally SEBI’s trainers"]], X, 1.35, 7.6, [1.05, 2.2, 2.75, 1.6], { fs: 12, name: "Table 6" });
cap(s, "Figure 5", "Pilot budget: ₹15,000", 8.35, 1.08, 4.5);
HB(s, ["Outreach, travel", "Translation, review", "Materials", "Hosting", "Contingency"], [5000, 4000, 3000, 2000, 1000], 8.25, 1.32, 4.63, 2.35, 6300, "Pilot budget: outreach 5000, translation 4000, materials 3000, hosting 2000, contingency 1000 rupees", { fmt: '"₹"#,##0', name: "Budget (₹)" });
H(s, "What the budget means", 8.35, 3.8, 4.53);
L(s, ["**₹150–250 per participant** for 60–100 people.", "**One-off:** translation, review and build (₹4,000 plus student time). These do not recur when more groups join.", "**Recurring:** outreach, cards and hosting.", "**Largest risk:** travel to community groups. We hold ₹1,000 in contingency and prefer groups that already meet."], 8.35, 4.1, 4.53, 1.9);
box(s, X, 5.25, 7.6, 1.6);
H(s, "What we deliberately do not need", X + 0.15, 5.33, 7.3);
L(s, ["**No new app:** we link to Saarthi, SEBI Check and SEBI’s course.", "**No live market data:** all products are fictional.", "**No identity data:** nothing that could expose a participant.", "**No paid promotion, commissions or advertising:** the guide stays neutral."], X + 0.15, 5.63, 7.3, 1.15, { gap: 2 });
T(s, "**Team roles.** One member leads data and evaluation, one leads content and translation, and one leads fieldwork and partners. The mentor reviews each stage before it reaches participants.", 8.35, 6.05, 4.53, 0.87);

/* 7 Stakeholders */
s = mk("Each problem has a different door, and we teach which one", "Sources: SEBI Investor Survey 2025, pp. 77–78, 85, and authors’ analysis (n = 53,357); SEBI SCORES FAQ; MHA replies in Parliament (2026); RBI press release (2016). Partner roles are proposals; none has been approached yet.",
  "Going to the police is right for fraud, but not for a complaint about a registered broker. Table 7 is the core of the Route step. Asked which bodies regulate or operate the market, 73 percent name RBI and 21 percent name SEBI. RBI does regulate parts of the market, so this shows a missed regulator and not a wrong answer. All partner roles are proposals.");
cap(s, "Table 7", "Who handles what", X, 1.08, 7.9);
TB(s, [["Situation", "First contact", "If unresolved, or limits", "Agency"],
  ["Before paying a broker, adviser or fund", "SEBI Check; list of registered intermediaries", "A pass does not mean the product suits you", "**SEBI**"],
  ["Complaint against a regulated firm", "The firm itself", "SCORES (firm must respond in 21 days), then SMART ODR", "**SEBI**"],
  ["Money lost to online fraud", "Call 1930 at once", "cybercrime.gov.in; state police investigate", "**Police, Home Ministry**"],
  ["Unregistered “guru” or tip seller", "Cyber police or 1930", "SCORES cannot take this complaint", "**Police**"],
  ["Illegal deposit scheme", "Sachet portal", "Covers schemes that raise deposits illegally", "**RBI**"]], X, 1.35, 7.9, [2.2, 2.0, 2.45, 1.25], { fs: 12, name: "Table 7" });
cap(s, "Figure 6", "First contact for a grievance (%)", 8.6, 1.08, 4.28);
s.addChart(pres.ChartType.bar, [{ name: "Investors", labels: ["Police", "Broker", "SEBI"], values: [43, 32, 24] }, { name: "Aware, not investing", labels: ["Police", "Broker", "SEBI"], values: [61, 22, 14] }], { x: 8.5, y: 1.3, w: 4.38, h: 2.35, barDir: "col", barGapWidthPct: 45, chartColors: [C.accent4, C.accent2], ...ax(), showLegend: true, legendPos: "t", legendFontSize: 11, legendColor: C.text1, valAxisMinVal: 0, valAxisMaxVal: 72, altText: "First contact: investors police 43, broker 32, SEBI 24; aware non-investors police 61, broker 22, SEBI 14 percent" });
cap(s, "Table 8", "Proposed partners and roles", X, 4.05, 7.9);
TB(s, [["Partner", "Proposed role", "Why they might take part"],
  ["NISM", "Reviews content; advises on the test", "Evidence on what improves judgement"],
  ["SEBI", "Confirms links; could adopt in Saarthi", "Reaches households others miss"],
  ["RBI; Home Ministry (I4C); police", "Confirm help routes and wording", "Fewer misdirected complaints"],
  ["Exchanges, depositories, AMFI", "Share official material and trainers", "Fits their investor education work"],
  ["Self-help and worker groups", "Host sessions; repeat the card", "Protects members from fraud"],
  ["TISS", "Ethics review and evaluation", "Student research and fieldwork"]], X, 4.32, 7.9, [2.4, 2.8, 2.7], { fs: 12, name: "Table 8" });
H(s, "What the survey shows", 8.6, 3.8, 4.28);
L(s, ["Asked which bodies regulate or operate the market, **73.2%** name RBI and **21.2%** name SEBI.", "**54.2%** name RBI but not SEBI. RBI does regulate parts of the market, so this is a missed regulator, not a wrong answer.", "Rural respondents turn to the police first more often (65%) than urban ones (56%).", "Knowledge of SEBI’s grievance route: **9.4%** urban, **3.1%** rural."], 8.6, 4.1, 4.28, 2.05, { fontSize: 12 });
T(s, "**Status.** All roles are proposals. No partner has been approached or has agreed.", 8.6, 6.35, 4.28, 0.5, { hot: C.accent3 });

/* 8 Regulation */
s = mk("NiveshSetu stays on the education side of a clear legal line", "Sources: SEBI (Investment Advisers) Regulations, 2013, as amended to 25 Nov 2025, regs 2(1)(h), 2(1)(l), 4(a); SEBI circulars of 29 Jan 2025, 20 Mar 2026 and 8 May 2026; SCORES circular of 20 Sep 2023; DPDP Rules, 2025. Not legal advice.",
  "The key boundary is investment advice. Giving advice as a paid business needs registration, and the regulations count financial planning as advice. General comments that name no product are exempt. So we name no product and never analyse a user's own finances. The price-data limit is now 30 days, changed in 2026. Most data protection duties start in May 2027, but the pilot would follow them from the first day.");
cap(s, "Table 9", "Existing framework and what it means for the design", X, 1.08, 8.2);
TB(s, [["Instrument", "What it says", "What we do"],
  ["Investment Advisers Regulations, 2013", "Paid investment advice needs registration. Advice includes financial planning. General comments that name no product are exempt", "Charge nothing, name no product, never analyse a user’s own finances"],
  ["Circular on unregistered persons, Jan 2025", "Regulated firms may not associate with unregistered persons who advise or claim returns. Pure educators are outside this", "Give no advice and make no return claims; teach users to check registration"],
  ["Price-data circular, May 2026", "Since 1 July 2026, price data used in education must be at least 30 days old", "Use fictional products and no market prices"],
  ["Mutual fund circular, March 2026", "Every scheme shows a six-level Riskometer, reviewed monthly", "Teach users to read it, without rating any fund"],
  ["SCORES 2.0 and SMART ODR", "Firm first; response within 21 calendar days; then conciliation and arbitration", "Teach the correct order of complaint"],
  ["Data protection rules, Nov 2025", "Most duties, including notice, begin in May 2027", "Follow them from day one"]], X, 1.35, 8.2, [1.95, 3.45, 2.8], { fs: 12, name: "Table 9" });
box(s, 8.9, 1.1, 3.98, 2.95, C.accent5, "Limitations");
H(s, "Limits of current rules", 9.05, 1.18, 3.7, { color: C.accent3 });
L(s, ["**Coverage:** SCORES takes complaints about regulated entities only. A victim of an unregistered “guru” must go to the cyber police.", "**Reach of finfluencer rules:** they bind regulated firms, so followers must judge other tipsters themselves.", "**Measurement:** education is counted by reach, not by whether people can spot a bad offer.", "**Fragmentation:** SCORES, Sachet and 1930 are separate systems, and the user must know which to choose."], 9.05, 1.5, 3.7, 3.0, { fontSize: 12, hot: C.accent3 });
H(s, "Where education ends", 8.9, 4.2, 3.98);
TB(s, [["We ask or use", "We never say or use"], ["“Is this person registered?”", "“Buy this fund”"], ["“What could go wrong?”", "“You can afford this”"], ["Fictional households", "A user’s own finances"]], 8.9, 4.5, 3.98, [2.15, 1.83], { fs: 12, name: "Boundary" });
H(s, "Data safeguards in the pilot", X, 5.4, 8.2);
L(s, ["**Adults only,** with a separate plain-language notice that lists each item collected and why.", "**Opt-in consent,** and withdrawal that is as easy as joining. The notice states when data will be deleted.", "**Nothing identifying:** no name, phone number, Aadhaar, PAN or account data. We do not rely on the research exemption."], X, 5.7, 8.2, 1.15);
T(s, "**Our reading.** Free education that names no product and gives no personal recommendation is not registered advice.", 8.9, 5.75, 3.98, 0.8, { fontSize: 12 });

/* 9 Policy */
s = mk("Three changes can work within existing systems, without a new law", "Sources: SEBI Investor Survey 2025; SEBI Annual Report 2025–26, ch. 8; SEBI circular on broker-app messages, 1 Oct 2026; MHA (2026). These are the team’s proposals; no agency has endorsed them.",
  "No new law is needed. First, one page that sends people to the right agency. Second, report judgement alongside attendance. Third, carry the awareness message that broker apps already show to people who do not use broker apps. For each one the table gives the problem, the legal or institutional home, who acts and how we would know that it worked. The indicators are suggestions, not commitments by any agency.");
cap(s, "Table 10", "Proposed policy interventions", X, 1.08, WID);
TB(s, [["", "1. One front door", "2. Measure judgement", "3. Carry the check further"],
  ["**Proposal**", "One shared “Where do I complain?” page that asks three questions and sends people to SCORES, Sachet or 1930", "A short test before, after and three months later, reported alongside attendance", "A standard “Check before you pay” message in regional languages, through banks and self-help groups"],
  ["**Problem it addresses**", "62% go to the police first and 6% know SEBI’s grievance route; SCORES cannot take complaints about unregistered persons", "Programmes report reach; 63,176 programmes and 38.9 lakh participants in 2025–26 do not show whether judgement improved", "Broker-app messages reach people who already have an app, while 90% of aware rural households do not invest"],
  ["**Existing base**", "SCORES, Sachet, 1930 and cybercrime.gov.in all operate today", "SIAT, run with NISM; SMARTs trainers; existing programme reports", "Awareness messages in broker apps since 1 November 2026; SEBI Check; “@valid” UPI IDs"],
  ["**Who acts**", "SEBI, RBI and the Home Ministry (I4C)", "SEBI asks; NISM designs; programme partners report", "SEBI, AMFI, exchanges, banks and state livelihood missions"],
  ["**Instrument**", "Joint web page and a common script for helplines", "Reporting format for investor education programmes", "Standard message and artwork, free to reuse"],
  ["**Indicator**", "Share of complaints sent to the right agency first time", "Change in unsafe choices and in genuine offers wrongly rejected", "SEBI Check use in districts with and without the message"],
  ["**Main risk**", "Agencies may disagree on ownership; begin with links only", "Extra work for trainers; keep it to a few questions", "Message fatigue; use one line and one action"]], X, 1.35, WID, [1.6, 3.61, 3.61, 3.61], { fs: 12, name: "Table 10" });
H(s, "Order of work", X, 5.5, 6.0);
L(s, ["**First:** the shared page, because it needs only links and wording.", "**Next:** the test, piloted by NiveshSetu and offered to NISM.", "**Then:** the message, once the wording has been tested with users."], X, 5.8, 6.0, 1.1);
H(s, "Alignment with the existing framework", 6.8, 5.5, 6.08);
L(s, ["All three build on systems the agencies already run.", "None changes who may give advice or who handles a complaint.", "All support the Investor Charter: deal only with registered entities, and expect timely redress."], 6.8, 5.8, 6.08, 1.1);

/* 10 Scam reduction */
s = mk("We estimate 30% fewer unsafe choices at first and 10% at six months", "Sources: Burke et al. (2022), read in working-paper form; Kubilay et al. (2023); Roy et al. (2025), not peer reviewed; Langton et al. (2026) and Jensen et al. (2025), abstracts only; MHA reply, Rajya Sabha, 11 Feb 2026. Fig. 7 shows assumptions, not results.",
  "This is a planning target, not a result. The 40 percent baseline is our assumption. A US trial found about a 40 percent fall in willingness to invest in fraudulent offers. In Kenya missed scams fell by about a quarter, but people also rejected more genuine messages, so there was no significant net gain. We chose 30 percent, between the two. Both studies compared training with none. The effect fades to about 10 percent at six months even with a reminder. No study we found supports 70 percent.");
cap(s, "Figure 7", "Unsafe choices in test scenarios (assumed, %)", X, 1.08, 4.4);
s.addChart(pres.ChartType.bar, [{ name: "Unsafe choices (%)", labels: ["Before", "Right after", "6 months, reminder", "6 months, none"], values: [40, 28, 36, 40] }], { x: X - 0.1, y: 1.32, w: 4.5, h: 2.75, barDir: "col", barGapWidthPct: 45, chartColors: ["6FA39B", "C8742A", "C8742A", "6FA39B"], ...ax(), showLegend: false, valAxisMinVal: 0, valAxisMaxVal: 47, dataLabelFormatCode: '0"%"', altText: "Assumed unsafe choices: before 40, right after 28, six months with reminder 36, six months without reminder 40 percent" });
cap(s, "Table 11", "What trials of fraud education have found", 5.05, 1.08, 7.83);
TB(s, [["Study", "Design", "Result", "What it means for us"],
  ["Burke et al. (2022), US", "Online trial, 1,776 people; 3-minute lesson", "Willingness to invest in fraud down about 40%; almost gone at six months; 9.5% with a reminder", "Upper end; reminder is essential"],
  ["Kubilay et al. (2023), Kenya", "Online trial, 1,000 people; scam tips", "Missed scams 31% to 23%; genuine messages rejected more often; no significant net gain", "Lower end; test genuine offers"],
  ["Roy et al. (2025), India", "Trial of a scam game, 3,000 people", "Better at spotting scams, still seen at 21 days", "Practice can work in India"],
  ["Langton et al. (2026), US", "Mailings to 2,253 past fraud victims", "Repeat victims down 5 points in four months", "Tailored messages can help"],
  ["Jensen et al. (2025), Denmark", "One mass message from a bank", "No significant effect", "Mass messages alone are weak"]], 5.05, 1.35, 7.83, [1.65, 1.9, 2.55, 1.73], { fs: 11, name: "Table 11" });
H(s, "How we reach 30%", X, 4.3, 4.3);
L(s, ["**Baseline:** 40% unsafe choices (our assumption).", "**Range from trials:** a fall of 25–40%, so 40% becomes 30% to 24%.", "**Target:** 30%, so 40% becomes 28%.", "**At six months:** about 10%, so 36%.", "**Caution:** both trials compared training with none. Against official material the gap should be smaller."], X, 4.6, 4.3, 1.85);
H(s, "How the design reduces risk", 5.05, 4.3, 3.75);
L(s, ["**Before paying:** four checks and one stop rule", "**After paying:** 1930 at once, when speed matters", "**Over time:** a reminder at three months", "**Against over-suspicion:** genuine offers in every test, scored separately"], 5.05, 4.6, 3.75, 1.6);
box(s, 9.0, 4.3, 3.88, 1.7, C.accent5, "Not claimed");
H(s, "What we do not claim", 9.15, 4.4, 3.6, { color: C.accent3 });
L(s, ["A 70% reduction: no study we found supports it.", "Lower national losses, or fewer victims.", "A lasting effect from one session.", "That these trials tested NiveshSetu."], 9.15, 4.72, 3.6, 1.25);
T(s, "**Scale of the problem.** Indians reported 24.03 lakh financial cyber-fraud complaints worth ₹22,495 crore in 2025, up from 2.63 lakh and ₹551 crore in 2021. This covers all types of financial cyber fraud, not only investment scams.", X, 6.45, WID, 0.42, { valign: "middle", fontSize: 12, hot: C.accent3 });

/* 11 Impact */
s = mk("Start small, publish the results, then scale through existing channels", "The timeline is a proposal. Sample size assumes 40% against 28%, 80% power and a 5% two-sided test, before clustering and dropout. SMARTs figures: SEBI Annual Report 2025–26, ch. 8.",
  "Month one is build and review. Months two and three are the pilot with 60 to 100 adults. Months four to six are the three-month follow-up and publication. The pilot tests whether this works in practice. Testing the 30 percent target and the six-month effect needs at least 245 people in each of two groups. If the pilot works, SEBI could build these steps into Saarthi. Close with Sunita: she pauses, checks and knows whom to call.");
cap(s, "Table 12", "Implementation plan", X, 1.08, 6.1);
TB(s, [["Stage", "Work", "Output"], ["**Month 1**", "Build; expert, language and ethics review", "Tested page and card"], ["**Months 2–3**", "Pilot with 60–100 consenting adults in community groups", "Before and after results"], ["**Months 4–6**", "Three-month follow-up; analysis", "Public report, including what failed"], ["**Next stage**", "Six-month trial, at least 245 people in each of two groups", "Test of the 30% target"]], X, 1.35, 6.1, [1.15, 3.05, 1.9], { fs: 12, name: "Table 12" });
cap(s, "Table 13", "How we would measure success", 6.8, 1.08, 6.08);
TB(s, [["Outcome", "Measure", "When"], ["Judgement", "Unsafe choices in test scenarios", "Before, after, 3 months"], ["Balance", "Genuine offers wrongly rejected", "Before, after, 3 months"], ["Understanding", "Clear answer to “what could go wrong?”", "After, 3 months"], ["Recourse", "Right agency chosen for five situations", "Before, after, 3 months"], ["Feasibility", "Completion, time taken, dropout", "Throughout"]], 6.8, 1.35, 6.08, [1.25, 2.98, 1.85], { fs: 12, name: "Table 13" });
cap(s, "Table 14", "Key risks and responses", X, 3.68, 6.1);
TB(s, [["Risk", "Response"], ["Education is mistaken for advice", "Clear wording; no products; no personal finances"], ["People suspect every offer", "Genuine offers in every test, scored separately"], ["Links or rules go out of date", "Every link dated and checked before each round"], ["Sensitive answers are exposed", "No identity data; deletion date stated"], ["Low turnout or dropout", "Groups that already meet; short sessions"], ["Partners do not join", "Pilot can run with TISS and local groups"]], X, 3.95, 6.1, [2.5, 3.6], { fs: 12, name: "Table 14" });
H(s, "Scalability", 6.8, 3.72, 2.95);
L(s, ["Cards are cheap to copy and translate.", "822 SMARTs trainers already work in 245 districts.", "If the pilot works, SEBI could build these steps into Saarthi.", "Fixed rules make the content easy to audit and update."], 6.8, 4.02, 2.95, 2.0, { fontSize: 12 });
H(s, "Sustainability", 9.95, 3.72, 2.93);
L(s, ["No commissions, advertising or data sales.", "Low running cost: hosting and printing.", "Uses official content, so there is little to maintain.", "Results and materials are published for others to reuse."], 9.95, 4.02, 2.93, 2.0, { fontSize: 12 });
box(s, 6.8, 5.82, 6.08, 1.08, C.accent5, "Limits");
T(s, "**Limits of our evidence.** Survey findings are associations, not causes. One member answered for each household. Low knowledge rests on two questions. The pilot tests feasibility and cannot prove the 30% target.", 6.95, 5.82, 5.8, 1.08, { valign: "middle", hot: C.accent3 });
T(s, "**Expected impact.** Our aim is not to turn Sunita into an investor. It is that, when the next tip arrives, she pauses, checks and knows whom to call.", X, 6.1, 6.1, 0.75, { valign: "middle", fontSize: 14 });

/* 12 Close */
pres.addSection({ title: "Close" });
s = pres.addSlide({ masterName: "TITLE", sectionTitle: "Close" });
s.addText("Thank you", { placeholder: "title" });
s.addText("When the next tip arrives, Sunita pauses, checks and knows whom to call.", { placeholder: "body" });
T(s, "Divy Gauba  |  Shreyit Sinha  |  Utkarsh Rangari.  Tata Institute of Social Sciences (TISS), Mumbai", 0.8, 2.6, 11.7, 0.35, { color: C.background1, fontSize: 15 });
s.addShape(S.line, { x: 0.8, y: 3.1, w: 11.7, h: 0, line: { color: C.accent4, width: 1 }, objectName: "Rule" });
T(s, "References", 0.8, 3.2, 4, 0.32, { color: C.accent5, fontSize: 16, bold: true });
const R1 = ["Burke, J., Kieffer, C., Mottola, G., & Perez-Arce, F. (2022). Can educational interventions reduce susceptibility to financial fraud? Journal of Economic Behavior & Organization, 198, 250–266.", "Carpena, F., Cole, S., Shapiro, J., & Zia, B. (2019). The ABCs of financial education. Management Science, 65(1), 346–369.", "Drexler, A., Fischer, G., & Schoar, A. (2014). Keeping it simple. American Economic Journal: Applied Economics, 6(2), 1–31.", "Granovetter, M. (1985). Economic action and social structure. American Journal of Sociology, 91(3), 481–510.", "Jensen, R. I. T., Gerlings, J., & Ferwerda, J. (2025). Do awareness campaigns reduce financial fraud? European Journal on Criminal Policy and Research, 31(4), 717–752.", "Kahneman, D., & Tversky, A. (1979). Prospect theory. Econometrica, 47(2), 263–291."];
const R2 = ["Kubilay, E., Raiber, E., Spantig, L., Cahlíková, J., & Kaaria, L. (2023). Can you spot a scam? Journal of Development Economics, 165, 103147.", "Langton, L., et al. (2026). Calling all fraud fighters! Journal of Consumer Affairs, 60(2), e70059.", "Ministry of Home Affairs. (2026, February 11). Rajya Sabha reply on financial cyber fraud. PIB, PRID 2226441.", "Roy, A., Narsi G, & Mukherjee, S. (2025). ShieldUp! arXiv:2503.12341.", "SEBI. (2026a). Investor Survey 2025 [Report and respondent-level data].", "SEBI. (2026b). Annual Report 2025–26.", "Shannon, C. E., & Weaver, W. (1949). The mathematical theory of communication. University of Illinois Press.", "SEBI regulations and circulars are cited on slides 8 and 9."];
[[R1, 0.8], [R2, 6.8]].forEach(([r, x]) => T(s, r.map((t, i) => ({ text: t, options: { breakLine: i < r.length - 1, paraSpaceAfter: 4 } })), x, 3.58, 5.7, 3.5, { color: C.background2, fontSize: 12 }));
s.addNotes("Invite questions. The likely ones are: where does 30 percent come from (slide 10), why not simply add this to Saarthi (slides 4 and 11), and how it reaches Sunita when the tip arrives (the check card can be forwarded on WhatsApp, slide 5).");

(async () => { await pres.writeFile({ fileName: OUT }); await applyTheme(OUT, THEME); console.log("deck written"); })().catch(e => { console.error(e); process.exit(1); });
