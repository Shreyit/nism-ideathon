// One source for the paper: writes <out>.docx and <out>.tex with identical text.
// usage: node paper.js <docx path> <tex path>
const fs = require('fs');
const D = require('docx');
const META = {
  title: ["NiveshSetu: Beyond Financial Literacy", "Social Networks and the Financial Awareness–Action Gap in India"],
  author: "Shreyit Sinha",
  lines: ["Tata Institute of Social Sciences, Mumbai", "Mentor: Dr. Purushottam Bhandare"],
  event: "NISM Ideathon 2026, December 2026",
};
const abstract = "This paper asks why most Indian households that know of securities products do not invest, and proposes a response. In weighted data on 91,950 households from the Investor Survey 2025 of the Securities and Exchange Board of India (SEBI), 84.9% of aware households do not invest. Socio-economic position is strongly associated with investing, whereas a correct answer to an inflation question is not. Most investors use informal sources, and few respondents know SEBI’s grievance mechanisms. The paper proposes NiveshSetu, a free guide that helps people check a financial tip before acting on it and directs them to official help. It sets a planning target of 30% fewer unsafe choices in test scenarios and outlines a feasibility pilot.";
const keywords = "financial literacy; investor protection; information sources; financial fraud; household finance; India";

const B = [
["h", "Case Study Overview"],
["p", "Consider Sunita, a fictional 36-year-old who stitches clothes at home in a small town in Maharashtra. Her household earns about ₹18,000 a month, spends ₹15,000 on essentials and repays ₹2,000 on a loan. She has heard of mutual funds and shares. A relative has lost money in shares, an online video promises to double her savings in six months, and a WhatsApp group offers “guaranteed” tips. She cannot judge whom to trust, so she does nothing or risks trusting the wrong person."],
["p", "Her position is common. This paper analyses respondent-level data from SEBI’s Investor Survey 2025 (SEBI, 2026a). Estimates are weighted, and confidence intervals (CIs) are clustered by town or village. Table 1 shows that 63.1% of households know of a securities product but only 9.5% invest. Among households similar to Sunita’s, 60.6% are aware and 6.7% invest."],
["t", { cap: "Awareness and investment by household group, 2025 (weighted %)", w: [3300, 1100, 1000, 1000, 2626], al: "lrrrr",
  rows: [["Household group", "n", "Aware", "Invest", "Aware but not investing, % of aware (95% CI)"],
    ["All households", "91,950", "63.1", "9.5", "84.9 (83.1–86.7)"],
    ["Urban", "64,237", "74.1", "15.4", "79.3 (76.9–81.6)"],
    ["Rural", "27,713", "55.6", "5.6", "90.0 (89.1–90.9)"],
    ["Highest socio-economic class (A)", "41,068", "84.0", "24.0", "71.4 (68.6–74.1)"],
    ["Lowest three classes (C, D, E)", "20,161", "44.7", "2.4", "94.7 (93.5–95.8)"],
    ["Similar to the case household", "1,445", "60.6", "6.7", "89.0 (86.1–91.9)"]],
  note: "Author’s analysis of SEBI (2026a). Similar households are those of skilled workers, artisans and petty traders in villages and towns of under 2 lakh people, with a household income of ₹15,001–20,000 a month." }],

["h", "Lacunae Identified"],
["p", "Awareness alone is not enough. The data show four further gaps."],
["p", "_Doubt._ Aware non-investors cite complexity and information gaps (74% of responses), risk and returns (73%) and trust (51%) far more often than cost (26%) (SEBI, 2026a, p. 44)."],
["p", "_Informal advice._ Economic decisions are embedded in social relationships (Granovetter, 1985). Among investors, 90.2% name family and friends, financial influencers (“finfluencers”) or online groups among their top three sources, and 63.8% name no official source. Among investors who follow finfluencers, 41.2% act on their recommendations and also have low knowledge. Of aware non-investors, 83.8% learned of a securities product through informal channels."],
["p", "_Weak protection._ With a grievance, 62% of respondents would first approach the police and 14% would approach SEBI; only 6% know SEBI’s grievance mechanisms (SEBI, 2026a, pp. 77–78). Of aware non-investors, 54.5% have low knowledge, do not name SEBI as a market body and do not know these mechanisms. This is a gap in protection, not a count of victims: the survey does not ask about scams."],
["p", "_Limited means._ In a logistic regression of 66,824 aware households, those in the highest socio-economic class were 12.8 percentage points (95% CI 10.7 to 14.9) more likely to invest than those in the lowest three. In an extended model, a correct answer to an inflation question showed no measurable association (0.2 points; −0.9 to 1.3). For some families, not investing is a sensible choice."],
["p", "Existing mechanisms do not close these gaps. SEBI’s Jagrook campaign, Saarthi app, SEBI Check and Investor Awareness Test are useful, but fewer than 1% of respondents had attended an investor education programme (SEBI, 2026a, p. 71), and results are reported mainly as reach (SEBI, 2026b)."],

["h", "Idea Statement"],
["p", "NiveshSetu is a free, phone-based guide that helps people check a financial tip before acting on it and find the right official help. It recommends no product and handles no money. A well-informed decision to wait counts as success. It adds a final step to existing investor education: it identifies what holds a household back and whom it listens to, directs it to a suitable official resource, and measures whether its judgement improves. A review of existing services found no public tool that combines these functions."],

["h", "Proposed Solution: Framework and Design"],
["p", "Each session has five steps, on a light mobile page or a printed card used with a facilitator, first in Hindi and English and then in Marathi."],
["n", ["**Ask.** The user states what holds them back and whom they listen to. No name, phone number, Aadhaar, PAN or bank details are collected.",
  "**Check.** For securities, is the person registered with SEBI? Does SEBI Check confirm the account or “@valid” UPI ID? Are returns guaranteed? Is the user being rushed? Any warning sign means stop. A pass shows that the payee is genuine, not that the investment is safe.",
  "**Practise.** The user makes choices for fictional households facing genuine offers, fake offers and a month of low income.",
  "**Explain.** The user states in their own words what could go wrong. If unclear, a simpler card follows.",
  "**Route.** The user receives one official resource or contact suited to their answers. The community group repeats the card after three months, and a self-chosen code links responses without phone numbers."]],
["p", "The check card can be forwarded on WhatsApp to the group in which a tip appears. Sunita practises refusing the offer to double her money, sees why an emergency fund comes first, is directed to SEBI’s free beginner course and decides to wait. For her, that is a good result."],

["h", "Resources Required"],
["p", "_Hardware_ comprises existing laptops, two or three shared phones and printed cards. _Software_ comprises a web page that works offline, built with free tools, with fixed and visible rules and no automated advice. _Human resources_ comprise three students, a faculty mentor, a bilingual reviewer and community facilitators, ideally from SEBI’s trainer network. The estimated pilot budget is ₹15,000: outreach ₹5,000, translation and review ₹4,000, materials ₹3,000, hosting ₹2,000 and contingency ₹1,000. Student time is not costed."],

["h", "Stakeholders and Regulators Involved"],
["p", "The police are the right contact for fraud but not for every complaint. NiveshSetu teaches who handles what (Table 2)."],
["t", { cap: "Where to go for help", w: [3800, 4326, 900], al: "lll",
  rows: [["Situation", "First contact", "Agency"],
    ["Before paying a broker, adviser or fund", "SEBI Check; list of registered intermediaries", "SEBI"],
    ["Complaint against a regulated firm", "The firm, then SCORES, then SMART ODR", "SEBI"],
    ["Online fraud or unregistered tip seller", "Helpline 1930 or cybercrime.gov.in", "Police"],
    ["Illegal deposit scheme", "Sachet portal", "RBI"]],
  note: "SCORES is SEBI’s complaints portal; SMART ODR is its online dispute resolution system." }],
["p", "NISM could review the content; exchanges, depositories and the mutual fund association could share official material; and self-help groups and worker associations could reach households. These are proposals; none of these bodies has yet been approached."],

["h", "Regulatory Perspective"],
["p", "_Existing framework._ Under the SEBI (Investment Advisers) Regulations, 2013, giving paid investment advice as a business requires registration, and advice includes financial planning. NiveshSetu therefore names no real product and never assesses a user’s own finances. SEBI also bars regulated entities from associating with unregistered persons who give advice or claim returns (SEBI, 2025). Since July 2026, price data used for education must be at least 30 days old (SEBI, 2026c); the tool uses none. Most duties under the 2025 data protection rules begin in May 2027, but the pilot would follow them from the start: adults only, clear notice, opt-in consent and easy withdrawal."],
["p", "_Limitations._ SCORES covers regulated entities only, so a victim of an unregistered adviser must turn to the cyber police. The finfluencer rules work through regulated entities, so followers must judge other tipsters themselves. Education is measured by reach, which does not show whether people can recognise a bad offer."],

["h", "Suggested Regulatory and Policy Changes"],
["p", "No new law is needed. Three steps are possible within existing systems."],
["n", ["**One entry point.** SEBI, RBI and the Ministry of Home Affairs could share one “Where do I complain?” page that directs people to SCORES, Sachet or 1930.",
  "**Measured judgement.** SEBI could ask investor education programmes to report a short test before, after and three months later, alongside attendance.",
  "**A wider check.** Broker apps have had to show SEBI awareness messages since November 2026 (SEBI, 2026d). Banks and self-help groups could carry a standard “Check before you pay” message in regional languages to people who do not use such apps."]],

["h", "Probability of Scam Reduction and Risk Mitigation"],
["p", "The planning target is a 30% reduction in unsafe choices in test scenarios, from 40% to 28%, immediately after a session. The 40% is an assumption and the 28% is a target, not a result. In a US trial, a three-minute lesson cut willingness to invest in fraudulent offers by about 40% (Burke et al., 2022). In Kenya, scam tips cut missed scams by about a quarter, from 31% to 23% (Kubilay et al., 2023). The target lies between these estimates, although both studies compared training with none."],
["p", "Effects fade. In the US trial the gain almost vanished after six months without a reminder and was about 10% with one. The design therefore includes a reminder, and the expected level at six months is 36%, not 28%. The Kenyan tips also led people to reject genuine messages, leaving no significant net gain, so the test includes genuine offers. No study reviewed supports a figure near 70%, and no fall in national losses is claimed. The need is clear: Indians reported 24.03 lakh financial cyber-fraud complaints worth ₹22,495 crore in 2025, across all types of fraud (Ministry of Home Affairs, 2026)."],

["h", "Impact and Feasibility"],
["p", "_Implementation._ Month 1 covers the build, expert review and ethics review. Months 2–3 cover a feasibility pilot with 60–100 consenting adults in community groups. Months 4–6 cover a three-month follow-up and publication. The next stage, a test of the 30% target and the six-month effect, needs at least 245 people in each of two groups."],
["p", "_Scalability and sustainability._ The cards are cheap to copy and translate, and SEBI’s existing trainers and self-help groups could use them. If the pilot works, SEBI could build these steps into Saarthi. NiveshSetu would take no commissions or advertising and sell no data."],
["p", "_Risks and limitations._ Users may mistake education for advice, links may go out of date, and people may come to suspect every offer. The responses are clear wording, dated links and genuine offers in every test. The survey findings are associations, not causes, and one member answered for each household."],
["p", "The aim is not to turn Sunita into an investor. It is that, when the next tip arrives, she pauses, checks and knows whom to call."],
];
const refs = [
"Burke, J., Kieffer, C., Mottola, G., & Perez-Arce, F. (2022). Can educational interventions reduce susceptibility to financial fraud? _Journal of Economic Behavior & Organization, 198_, 250–266.",
"Granovetter, M. (1985). Economic action and social structure: The problem of embeddedness. _American Journal of Sociology, 91_(3), 481–510.",
"Kubilay, E., Raiber, E., Spantig, L., Cahlíková, J., & Kaaria, L. (2023). Can you spot a scam? Measuring and improving scam identification ability. _Journal of Development Economics, 165_, 103147.",
"Ministry of Home Affairs. (2026, February 11). _Rajya Sabha reply on financial cyber fraud_. Press Information Bureau, PRID 2226441.",
"SEBI. (2025, January 29). _Association with unregistered persons_ (Circular SEBI/HO/MIRSD/MIRSD-PoD-1/P/CIR/2025/11).",
"SEBI. (2026a). _Investor survey 2025_ [Report and respondent-level data].",
"SEBI. (2026b). _Annual report 2025–26_.",
"SEBI. (2026c, May 8). _Price data for investor education_ (Circular HO/47/17/12(11)2025-MRD-POD3/I/11107/2026).",
"SEBI. (2026d, October 1). _Investor awareness messages in broker applications_ (Circular).",
];

/* ---------- LaTeX ---------- */
const esc = s => s.replace(/\\/g, "\\textbackslash{}").replace(/([&%$#_{}])/g, "\\$1").replace(/−/g, "\\ensuremath{-}").replace(/₹/g, "₹");
const inl = s => s.split(/(\*\*[^*]+\*\*|_[^_]+_)/).filter(Boolean).map(t => t.startsWith("**") ? `\\textbf{${esc(t.slice(2, -2))}}` : t.startsWith("_") ? `\\textit{${esc(t.slice(1, -1))}}` : esc(t)).join("");
let tn = 0;
const texTable = t => {
  tn++;
  const W = t.w.reduce((a, b) => a + b, 0), n = t.w.length;
  const cols = t.w.map((x, i) => `>{\\${t.al[i] === "r" ? "raggedleft" : "raggedright"}\\arraybackslash}p{\\dimexpr ${(x / W).toFixed(4)}\\linewidth-${i === 0 || i === n - 1 ? 1 : 2}\\tabcolsep\\relax}`).join("");
  const r = t.rows.map((x, i) => x.map(c => i ? inl(c) : `\\textbf{${inl(c)}}`).join(" & ") + " \\\\" + (i ? "" : "\\midrule")).join("\n");
  return `\\begin{table}[!ht]\\singletable\n\\textbf{Table ${tn}.} \\textit{${inl(t.cap)}}\\par\\vspace{3pt}\n\\noindent\\begin{tabular}{@{}${cols}@{}}\\toprule\n${r}\n\\bottomrule\\end{tabular}\\par\\vspace{3pt}\n{\\tablenote\\textit{Note.} ${inl(t.note)}\\par}\\end{table}`;
};
const texBody = B.map(([k, v]) => k === "h" ? `\\section{${inl(v)}}` : k === "p" ? inl(v) + "\\par" : k === "n" ? `\\begin{steps}\n${v.map(x => "\\item " + inl(x)).join("\n")}\n\\end{steps}` : texTable(v)).join("\n\n");
const tex = `\\documentclass[12pt,a4paper]{article}
\\usepackage[a4paper,margin=1in]{geometry}
\\usepackage{fontspec,booktabs,array,microtype,fancyhdr}
\\setmainfont[Path=./fonts/,BoldFont=timesbd.ttf,ItalicFont=timesi.ttf,BoldItalicFont=timesbi.ttf]{times.ttf}
\\usepackage[hidelinks,pdfusetitle]{hyperref}
\\hypersetup{pdftitle={${META.title.join(". ")}},pdfauthor={${META.author}},pdfsubject={NISM Ideathon 2026},pdfkeywords={${keywords}}}
\\makeatletter
\\renewcommand\\normalsize{\\@setfontsize\\normalsize{12}{LEADpt}}\\normalsize
\\newcommand\\single{\\@setfontsize\\single{12}{14}}
\\newcommand\\singletable{\\@setfontsize\\singletable{11}{13.2}\\setlength\\parindent{0pt}}
\\newcommand\\tablenote{\\@setfontsize\\tablenote{10}{12}}
\\newcommand\\reffont{\\@setfontsize\\reffont{11}{13}}
\\renewcommand\\section{\\@startsection{section}{1}{0pt}{-7pt plus -2pt minus -2pt}{1pt}{\\normalsize\\bfseries}}
\\renewcommand\\@seccntformat[1]{\\csname the#1\\endcsname.\\hspace{0.45em}}
\\makeatother
\\setlength\\parindent{0.3in}\\setlength\\parskip{0pt}
\\setlength\\textfloatsep{10pt plus 2pt minus 3pt}\\setlength\\intextsep{8pt plus 2pt minus 2pt}\\setlength\\floatsep{8pt}
\\renewcommand\\arraystretch{1.02}\\setlength\\tabcolsep{5pt}
\\renewcommand\\topfraction{.9}\\renewcommand\\textfraction{.05}\\renewcommand\\floatpagefraction{.8}
\\newenvironment{steps}{\\begin{list}{\\arabic{enumi}.}{\\usecounter{enumi}\\setlength\\topsep{0pt}\\setlength\\itemsep{0pt}\\setlength\\parsep{0pt}\\setlength\\partopsep{0pt}\\setlength\\leftmargin{0.3in}\\setlength\\labelwidth{0.2in}\\setlength\\labelsep{0.1in}}}{\\end{list}}
\\pagestyle{fancy}\\fancyhf{}\\renewcommand\\headrulewidth{0pt}\\fancyfoot[C]{\\small\\thepage}
\\widowpenalty=10000\\clubpenalty=10000\\emergencystretch=1.5em
\\begin{document}
\\begin{center}
{\\fontsize{16}{20}\\selectfont\\bfseries ${inl(META.title[0])}\\\\[1pt]${"\\fontsize{13}{17}\\selectfont "}${inl(META.title[1])}\\par}\\vspace{7pt}
{\\single ${META.author}\\\\ {\\itshape ${META.lines.map(inl).join("\\\\ ")}}\\\\ ${inl(META.event)}\\par}
\\end{center}
\\vspace{1pt}
{\\leftskip=0.3in\\rightskip=0.3in\\parindent=0pt\\reffont\\textbf{Abstract.} ${inl(abstract)}\\par\\vspace{4pt}\\textit{Keywords:} ${inl(keywords)}\\par}
\\vspace{2pt}

${texBody}

\\section*{References}
{\\reffont\\parindent=0pt\\everypar{\\hangindent=0.3in\\hangafter=1}\\parskip=1.5pt
${refs.map(r => inl(r) + "\\par").join("\n")}}
\\end{document}
`;
fs.writeFileSync(process.argv[3], tex.replace("LEAD", process.argv[4] || "20.7"));

/* ---------- Word ---------- */
const F = "Times New Roman", LINE = 360, J = D.AlignmentType.JUSTIFIED;
const runs = (s, o = {}) => s.split(/(\*\*[^*]+\*\*|_[^_]+_)/).filter(Boolean).map(t => t.startsWith("**") ? new D.TextRun({ text: t.slice(2, -2), font: F, size: 24, ...o, bold: true }) : t.startsWith("_") ? new D.TextRun({ text: t.slice(1, -1), font: F, size: 24, ...o, italics: true }) : new D.TextRun({ text: t, font: F, size: 24, ...o }));
const ctr = (s, o = {}, after = 0) => new D.Paragraph({ alignment: D.AlignmentType.CENTER, spacing: { line: 240, before: 0, after }, children: runs(s, o) });
const none = { style: D.BorderStyle.NONE, size: 0, color: "auto" }, rule = z => ({ style: D.BorderStyle.SINGLE, size: z, color: "000000" });
let wn = 0;
const wordTable = t => {
  wn++;
  const tot = t.w.reduce((a, b) => a + b, 0);
  return [new D.Paragraph({ keepNext: true, spacing: { line: 240, before: 100, after: 50 }, children: [...runs(`**Table ${wn}.** `, { size: 22 }), ...runs(t.cap, { size: 22, italics: true })] }),
  new D.Table({ width: { size: tot, type: D.WidthType.DXA }, columnWidths: t.w, borders: { top: rule(8), bottom: rule(8), left: none, right: none, insideHorizontal: none, insideVertical: none },
    rows: t.rows.map((r, i) => new D.TableRow({ cantSplit: true, tableHeader: !i, children: r.map((c, j) => new D.TableCell({ width: { size: t.w[j], type: D.WidthType.DXA }, margins: { top: 10, bottom: 10, left: 60, right: 60 }, verticalAlign: D.VerticalAlign.BOTTOM, borders: { top: i ? none : rule(8), bottom: !i ? rule(4) : i === t.rows.length - 1 ? rule(8) : none, left: none, right: none },
      children: [new D.Paragraph({ keepNext: true, alignment: t.al[j] === "r" ? D.AlignmentType.RIGHT : D.AlignmentType.LEFT, spacing: { line: 240, before: 0, after: 0 }, children: runs(c, { size: 22, bold: !i }) })] })) })) }),
  new D.Paragraph({ spacing: { line: 240, before: 40, after: 80 }, children: runs("_Note._ " + t.note, { size: 20 }) })];
};
let hn = 0, ln = 0; const nums = [];
const kids = [ctr(META.title[0], { size: 32, bold: true }, 20), ctr(META.title[1], { size: 26, bold: true }, 60), ctr(META.author), ...META.lines.map(x => ctr(x, { italics: true })), ctr(META.event, {}, 80),
  new D.Paragraph({ alignment: J, indent: { left: 432, right: 432 }, spacing: { line: 240, after: 60 }, children: runs("**Abstract.** " + abstract, { size: 22 }) }),
  new D.Paragraph({ indent: { left: 432, right: 432 }, spacing: { line: 240, after: 60 }, children: runs("_Keywords:_ " + keywords, { size: 22 }) })];
for (const [k, v] of B) {
  if (k === "h") kids.push(new D.Paragraph({ heading: D.HeadingLevel.HEADING_1, children: [new D.TextRun({ text: `${++hn}. ${v}` })] }));
  if (k === "p") kids.push(new D.Paragraph({ alignment: J, indent: { firstLine: 432 }, spacing: { line: LINE, before: 0, after: 0 }, children: runs(v) }));
  if (k === "n") { const ref = "list" + (++ln); nums.push(ref); v.forEach(x => kids.push(new D.Paragraph({ alignment: J, numbering: { reference: ref, level: 0 }, spacing: { line: LINE, before: 0, after: 0 }, children: runs(x) }))); }
  if (k === "t") kids.push(...wordTable(v));
}
kids.push(new D.Paragraph({ heading: D.HeadingLevel.HEADING_1, children: [new D.TextRun({ text: "References" })] }));
refs.forEach(r => kids.push(new D.Paragraph({ spacing: { line: 240, before: 0, after: 0 }, indent: { left: 432, hanging: 432 }, children: runs(r, { size: 21 }) })));
const doc = new D.Document({ creator: META.author, title: META.title.join(". "), description: "NISM Ideathon 2026 project report", keywords,
  styles: { default: { document: { run: { font: F, size: 24 } }, heading1: { run: { font: F, size: 24, bold: true, color: "000000" }, paragraph: { spacing: { line: LINE, before: 60, after: 0 }, keepNext: true } } } },
  numbering: { config: nums.map(reference => ({ reference, levels: [{ level: 0, format: D.LevelFormat.DECIMAL, text: "%1.", alignment: D.AlignmentType.LEFT, style: { paragraph: { indent: { left: 432, hanging: 288 } }, run: { font: F, size: 24 } } }] })) },
  sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1440, bottom: 1440, left: 1440, right: 1440 } } },
    footers: { default: new D.Footer({ children: [new D.Paragraph({ alignment: D.AlignmentType.CENTER, children: [new D.TextRun({ children: [D.PageNumber.CURRENT], font: F, size: 20 })] })] }) }, children: kids }] });
D.Packer.toBuffer(doc).then(b => fs.writeFileSync(process.argv[2], b));
const strip = s => s.replace(/\*\*|_/g, ""), wc = s => strip(s).split(/\s+/).filter(Boolean).length;
const prose = B.reduce((a, [k, v]) => a + (k === "n" ? v.reduce((x, y) => x + wc(y), 0) : k === "t" ? 0 : wc(v)), 0), tab = B.filter(b => b[0] === "t").reduce((a, [, t]) => a + wc(t.cap) + wc(t.note) + t.rows.flat().reduce((x, y) => x + wc(y), 0), 0);
console.log({ abstract: wc(abstract), prose, tables: tab, total: wc(abstract) + prose + tab, references: refs.reduce((a, r) => a + wc(r), 0) });
