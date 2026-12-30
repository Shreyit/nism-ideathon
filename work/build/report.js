const fs=require('fs');
const {Document,Packer,Paragraph,TextRun,Table,TableRow,TableCell,WidthType,AlignmentType,HeadingLevel,Footer,PageNumber,BorderStyle,ShadingType,LevelFormat,VerticalAlign}=require('docx');
const F="Times New Roman", LINE=360;
const runs=(s,o={})=>s.split(/(\*\*[^*]+\*\*|_[^_]+_)/).filter(Boolean).map(t=>t.startsWith('**')?new TextRun({text:t.slice(2,-2),bold:true,font:F,size:24,...o}):t.startsWith('_')?new TextRun({text:t.slice(1,-1),italics:true,font:F,size:24,...o}):new TextRun({text:t,font:F,size:24,...o}));
const P=(s,o={})=>new Paragraph({children:runs(s),spacing:{line:LINE,before:0,after:o.after??60},alignment:AlignmentType.LEFT,...(o.p||{})});
const H=s=>new Paragraph({heading:HeadingLevel.HEADING_1,children:[new TextRun({text:s})]});
const N=(s,ref="steps")=>new Paragraph({numbering:{reference:ref,level:0},children:runs(s),spacing:{line:LINE,before:0,after:0}});
const C=(s,w,head)=>new TableCell({width:{size:w,type:WidthType.DXA},verticalAlign:VerticalAlign.CENTER,shading:head?{type:ShadingType.CLEAR,fill:"E3ECEA",color:"auto"}:undefined,margins:{top:30,bottom:30,left:90,right:90},children:[new Paragraph({spacing:{line:264,before:0,after:0},children:runs(s,head?{bold:true}:{})})]});
const W=[3650,5376];
const row=(a,b,h)=>new TableRow({cantSplit:true,tableHeader:!!h,children:[C(a,W[0],h),C(b,W[1],h)]});
const R=s=>new Paragraph({children:runs(s),spacing:{line:240,before:0,after:30},indent:{left:284,hanging:284}});

const body=[
new Paragraph({heading:HeadingLevel.TITLE,children:[new TextRun({text:"NiveshSetu. Beyond Financial Literacy: Social Networks and the Financial Awareness–Action Gap in India"})]}),
new Paragraph({alignment:AlignmentType.CENTER,spacing:{line:264,after:0},children:runs("Divy Gauba, Shreyit Sinha, Utkarsh Rangari")}),
new Paragraph({alignment:AlignmentType.CENTER,spacing:{line:264,after:80},children:runs("Tata Institute of Social Sciences, Mumbai | Mentor: Dr. Purushottam Bhandare")}),

H("1. Case study overview"),
P("Sunita is 36 and stitches clothes at home in a small town in Maharashtra. Her household earns about ₹18,000 a month, spends ₹15,000 on essentials and repays ₹2,000 on a loan. She has heard of mutual funds and shares. A relative lost money in shares, a video promises to double her savings in six months, and a WhatsApp group offers “guaranteed” tips. She cannot tell whom to believe. So she does nothing, or one day she trusts the wrong person."),
P("Sunita is fictional, but her situation is common. We analysed the household-level data behind SEBI’s Investor Survey 2025. It shows that 63% of households know of a securities product but only 9.5% invest. In other words, **85 of every 100 aware households do not invest**: 90 in rural areas and 79 in urban areas. Among 1,445 surveyed households like Sunita’s (skilled workers, artisans and petty traders in small towns and villages, with a household income of ₹15,001–20,000), 61% are aware and 7% invest."),

H("2. Lacunae identified"),
P("Awareness alone is not enough. The survey points to four other gaps."),
P("**Doubt.** Aware non-investors cite complexity and information gaps (74% of responses), risk and returns (73%) and trust (51%) far more than cost (26%) (SEBI, 2026a, p. 44)."),
P("**Informal advice.** Economic decisions are embedded in social relationships (Granovetter, 1985). In our analysis, 90% of investors name family and friends, finfluencers or online groups among their top three sources, and 64% name no official source. Among investors who follow finfluencers, 41% act on the recommendations and also have low knowledge. Non-investors hear this way too: 84% of aware non-investors learned of a securities product through such sources."),
P("**Weak protection.** With a grievance, 62% would go to the police first and 14% to SEBI; only 6% know SEBI’s grievance mechanisms (pp. 77–78). We find that 55% of aware non-investors have low knowledge, do not name SEBI as a market body and do not know its grievance mechanisms. This is a gap in protection, not a count of victims: the survey does not ask about scams."),
P("**Limited means.** Among otherwise similar aware households, those in the top socio-economic class are 13 percentage points more likely to invest than those in the lowest three. Answering an inflation question correctly shows no measurable link. For some families, not investing is sensible."),
P("Current mechanisms do not close these gaps. SEBI’s Jagrook campaign, Saarthi app, SEBI Check and Investor Awareness Test are useful, but fewer than 1% of respondents had attended an investor education programme (p. 71), and results are reported mainly as reach: downloads, participants and impressions (SEBI, 2026b)."),

H("3. Idea statement"),
P("**NiveshSetu is a free, phone-based guide that helps people check a financial tip before acting on it, and find the right official help.** It recommends no product and handles no money. A well-informed decision to wait counts as success. We do not claim to invent investor education. We add a last step that asks what holds a household back and whom it listens to, sends it to the right official resource, and measures whether its judgement improves. We found no public tool that combines these."),

H("4. Proposed solution"),
P("A session has five short steps, on a light mobile page or a printed card used with a facilitator. We would start in Hindi and English, then add Marathi. The check card can also be forwarded on WhatsApp, so it can reach the group where a tip appears.",{after:0}),
N("**Ask.** What holds you back, and whom do you listen to? We collect no name, phone number, Aadhaar, PAN or bank details."),
N("**Check.** For securities, is the person registered with SEBI? Does SEBI Check confirm the account or “@valid” UPI ID? Are returns guaranteed? Are you being rushed? Any warning sign means stop. A pass means the payee is genuine, not that the investment is safe."),
N("**Practise.** The user makes choices for fictional households facing genuine offers, fake offers and a month of low income."),
N("**Explain.** The user says in their own words what could go wrong. If the answer is unclear, a simpler card follows."),
N("**Route.** The user gets one official resource or contact that fits their answers. The community group repeats the card after three months, so we store no phone numbers; a self-chosen code links the answers."),
P("Sunita practises refusing the “double your money” offer, sees why an emergency fund comes first, and is sent to SEBI’s free beginner course. She decides to wait. For her, that is a good result, and we would record it as one.",{p:{spacing:{line:LINE,before:60,after:60}}}),

H("5. Resources required"),
P("**Hardware:** our laptops, two or three shared phones and printed cards. **Software:** a web page that works offline, built with free tools, with fixed, visible rules and no automated advice. **People:** three student members for data, content and fieldwork; our mentor; a bilingual reviewer; and community facilitators, ideally from SEBI’s existing trainer network. **Pilot budget (our estimate):** ₹15,000, made up of outreach ₹5,000, translation and review ₹4,000, materials ₹3,000, hosting ₹2,000 and contingency ₹1,000."),

H("6. Stakeholders and regulators"),
P("Going to the police is right for fraud, but not for every complaint. NiveshSetu teaches who handles what:"),
new Table({width:{size:9026,type:WidthType.DXA},columnWidths:W,rows:[
 row("Situation","Where to go",true),
 row("Before paying a broker, adviser or fund","**SEBI:** SEBI Check and the list of registered intermediaries"),
 row("Complaint against a SEBI-regulated firm","**The firm,** then **SEBI’s** SCORES portal, then SMART ODR (online dispute resolution)"),
 row("Money lost to online fraud or an unregistered tip seller","**Police:** call 1930 at once, or use cybercrime.gov.in"),
 row("Illegal deposit scheme","**RBI:** the Sachet portal"),
]}),
P("We propose that NISM review the content, that exchanges, depositories and AMFI share official material, and that self-help groups and worker associations help reach households. None of them has been approached yet.",{p:{spacing:{line:LINE,before:100,after:60}}}),

H("7. Regulatory perspective"),
P("**Existing framework.** Under the SEBI (Investment Advisers) Regulations, 2013, giving investment advice as a paid business requires registration, and advice includes personal financial planning. NiveshSetu therefore names no real product and never assesses a user’s own finances. SEBI bars regulated entities from associating with unregistered persons who give advice or claim returns (SEBI, 2025). Since July 2026, price data used in education must be at least 30 days old (SEBI, 2026c); we use none. Most duties under the data protection rules notified in November 2025 begin in May 2027, but our pilot would follow them from the first day: adults only, clear notice, opt-in consent and easy withdrawal."),
P("**Limitations.** SCORES covers regulated entities only, so a victim of an unregistered “guru” must go to the cyber police instead. The finfluencer rules work through regulated entities, so followers must still judge other tipsters themselves. Education is counted by reach, which does not show whether people can spot a bad offer."),

H("8. Suggested regulatory and policy changes"),
P("No new law is needed. We suggest three steps within existing systems.",{after:0}),
N("**One front door.** SEBI, RBI and the Ministry of Home Affairs could share one “Where do I complain?” page that directs people to SCORES, Sachet or 1930.","policy"),
N("**Measure judgement.** SEBI could ask investor education programmes to report a short test before, after and three months later, alongside attendance.","policy"),
N("**Carry the check further.** Broker apps have had to show SEBI awareness messages since November 2026 (SEBI, 2026d). A standard “Check before you pay” message in regional languages could also reach people who do not use such apps, through banks and self-help groups.","policy"),

H("9. Probability of scam reduction and risk mitigation"),
P("**Our estimate is a 30% reduction in unsafe choices, from 40% to 28%, in test scenarios immediately after a session.** The 40% is our assumption and the 28% is a target, not a result. In a US trial, a three-minute lesson cut willingness to invest in fraudulent offers by about 40% (Burke et al., 2022). In Kenya, scam tips cut missed scams by about a quarter, from 31% to 23% (Kubilay et al., 2023). Our target sits between the two, but both studies compared training with none."),
P("Effects fade. In the US trial the gain almost vanished after six months without a reminder, and was about 10% with one. We therefore include a reminder and expect about 10% at six months: from 40% to 36%, not 28%. The Kenyan tips also made people reject genuine messages, leaving no significant net gain, so our test includes genuine offers."),
P("We found no study supporting a figure as high as 70%, and we do not claim that national losses will fall. The need is clear, though: Indians reported 24.03 lakh financial cyber-fraud complaints worth ₹22,495 crore in 2025, across all types of fraud (Ministry of Home Affairs, 2026)."),

H("10. Impact and feasibility"),
P("**Implementation.** Month 1: build, expert review and ethics review. Months 2–3: a feasibility pilot with 60–100 consenting adults in community groups. Months 4–6: three-month follow-up and published results. Testing the 30% target, and the six-month effect, needs at least 245 people in each of two groups: the next stage."),
P("**Scale and sustainability.** The cards are cheap to copy, simple to translate and can be used by SEBI’s existing trainers and self-help groups. If the pilot works, SEBI could build these steps into Saarthi instead of running a separate service. We would take no commissions or advertising and sell no data."),
P("**Risks and limitations.** Users may mistake education for advice, links may go out of date, and people may become suspicious of everything. We respond with clear wording, dated links and genuine offers in every test. Our survey findings show associations, not causes, and one member answered for each household."),
P("Our aim is not to turn Sunita into an investor. It is that when the next tip arrives, she pauses, checks and knows whom to call."),

new Paragraph({heading:HeadingLevel.HEADING_1,children:[new TextRun({text:"References"})]}),
R("Burke, J., Kieffer, C., Mottola, G., & Perez-Arce, F. (2022). Can educational interventions reduce susceptibility to financial fraud? _Journal of Economic Behavior & Organization, 198_, 250–266."),
R("Granovetter, M. (1985). Economic action and social structure: The problem of embeddedness. _American Journal of Sociology, 91_(3), 481–510."),
R("Kubilay, E., et al. (2023). Can you spot a scam? Measuring and improving scam identification ability. _Journal of Development Economics, 165_, 103147."),
R("Ministry of Home Affairs. (2026, February 11). _Rajya Sabha reply on financial cyber fraud_. PIB, PRID 2226441."),
R("SEBI. (2025, January 29). _Circular 2025/11 on association with unregistered persons_."),
R("SEBI. (2026a). _Investor Survey 2025_ (report and respondent-level data; weighted analysis by the authors)."),
R("SEBI. (2026b). _Annual Report 2025–26_."),
R("SEBI. (2026c, May 8). _Circular on price data for investor education_."),
R("SEBI. (2026d, October 1). _Circular on awareness messages in broker apps_."),
];
const num=(ref)=>({reference:ref,levels:[{level:0,format:LevelFormat.DECIMAL,text:"%1.",alignment:AlignmentType.LEFT,style:{paragraph:{indent:{left:360,hanging:360}},run:{font:F,size:24}}}]});
const h=(size,extra={})=>({run:{font:F,size,bold:true,color:"000000"},paragraph:{spacing:{line:LINE,before:80,after:0},keepNext:true,...extra}});
const doc=new Document({creator:"Divy Gauba, Shreyit Sinha, Utkarsh Rangari",title:"NiveshSetu: Beyond Financial Literacy",description:"NISM Ideathon 2026 project report",
 styles:{default:{document:{run:{font:F,size:24}},title:h(28,{alignment:AlignmentType.CENTER,spacing:{line:288,before:0,after:60}}),heading1:h(24)}},
 numbering:{config:[num("steps"),num("policy")]},
 sections:[{properties:{page:{size:{width:11906,height:16838},margin:{top:1440,bottom:1440,left:1440,right:1440}}},
  footers:{default:new Footer({children:[new Paragraph({alignment:AlignmentType.CENTER,children:[new TextRun({children:[PageNumber.CURRENT],font:F,size:20})]})]})},
  children:body}]});
Packer.toBuffer(doc).then(b=>fs.writeFileSync(process.argv[2],b));
