# Independent review: NiveshSetu, NISM Ideathon 2026

Reviewed 31 December 2026 against the rules PDF, the evidence file, the analysis results and the SEBI report text. I also recalculated the main survey figures from the raw data. No submission file was changed.

**Verdict.** Ready to submit after two small wording corrections. The arithmetic is sound: no number is wrong, and one has the wrong base. The weakest points for a judge are the 30% estimate and how the tool reaches someone like Sunita at the moment a tip arrives.

## Must fix

### M1. "Awareness is not the missing piece" is contradicted by the submission's own figures
37% of households know no securities product (44% in rural areas, 39% among households like Sunita's). The evidence supports "awareness alone is not enough".

- **Report, section 2**
  - Current: `Awareness is not the missing piece. The survey points to four other gaps.`
  - Replace with: `Awareness alone is not enough. The survey points to four other gaps.`

- **Deck, slide 3 title**
  - Current: `People lack trusted guidance, not awareness`
  - Replace with: `Awareness is not enough: people need trusted guidance`

### M2. The 41% figure has the wrong base
It covers investors who follow finfluencers (n = 11,912), not all finfluencer followers. The survey did not ask non-investors this question. The deck does not use the figure.

- **Report, section 2**
  - Current: `Among finfluencer followers, 41% act on the recommendations and also have low knowledge.`
  - Replace with: `Among investors who follow finfluencers, 41% act on the recommendations and also have low knowledge.`

**Rule breaches:** none found in the scope of this review.

## Should fix

In order of value.

### S1. Section 9 leaves out the limits of the two studies behind the 30%
Three facts in the evidence file are missing from the report: the 40% baseline is the team's assumption, both studies compared training with no training, and the Kenyan tips gave no significant net gain in judgement. A judge who opens the Kenyan paper will find the last one.

- **Report, section 9**
  - Current: `This is a planning target, not a result.`
  - Replace with: `The 40% is our assumption and the 28% is a target, not a result.`

- **Report, section 9**
  - Current: `Our target sits within that range.`
  - Replace with: `Our target sits between the two, but both studies compared training with none.`

- **Report, section 9**
  - Current: `The Kenyan training also made people reject genuine messages, so our test includes genuine offers.`
  - Replace with: `The Kenyan tips also made people reject genuine messages, leaving no significant net gain, so our test includes genuine offers.`

- **Deck, slide 10**
  - Current: `Training can make people distrust genuine offers, so we test those too`
  - Replace with: `In Kenya, distrust of genuine messages largely cancelled the gain, so we test those too`

### S2. The informal-advice evidence is about investors, but the case is a non-investor
The 90% and 64% describe investors. Sunita does not invest. The raw data does cover her group: **84.0% of aware non-investors (95% CI 82.6-85.4, n = 21,821) name friends or family, finfluencers or online groups as a source of awareness for at least one securities product.** For official sources the share is 11.8%.

This is my calculation and is not yet in `results.md`; add it there before using it. It uses the `Q4_Q5_NONInv_Filt[...].Q4M` columns for six product groups, with weight `WeightMainM2`. It is a different question from the 90% ("sources of awareness", not "top three usual sources"), so do not present the two as a like-for-like comparison.

- **Report, section 2**
  - Current: `A tool that ignores whom people listen to will miss how they decide.`
  - Replace with: `Non-investors hear this way too: 84% of aware non-investors learned of a product through such sources.`

- **Deck, slide 3 caption**
  - Current: `Informal: friends, finfluencers and online groups.`
  - Replace with: `Informal: friends, finfluencers, online groups. 84% of aware non-investors heard of a product this way.`

### S3. The routing table misses Sunita's own situation
Her WhatsApp tipster is unregistered. The table has no row for that, and section 7 says only "go elsewhere". The evidence file (4F) gives the route: the cyber police or 1930.

- **Report, section 6 table**
  - Current: `Money lost to online fraud`
  - Replace with: `Money lost to online fraud, or an unregistered tip seller`

- **Report, section 7**
  - Current: `so a victim of an unregistered “guru” must know to go elsewhere.`
  - Replace with: `so a victim of an unregistered “guru” must go to the cyber police instead.`

- **Deck, slide 7 table**
  - Current: `Money lost to online fraud`
  - Replace with: `Money lost to online fraud, or an unregistered tip seller`

- **Deck, slide 8**
  - Current: `so victims of an unregistered “guru” must go elsewhere`
  - Replace with: `so victims of an unregistered “guru” must go to the cyber police`

### S4. The Check step can give false alarms and false comfort
A genuine bank deposit or insurance policy is not sold under SEBI registration, so "any warning sign means stop" would reject it. A pass also shows only that the payee is genuine, not that the investment is safe (evidence file, end of 4F).

- **Report, section 4**
  - Current: `Is the person registered with SEBI?`
  - Replace with: `For securities, is the person registered with SEBI?`

- **Report, section 4**
  - Current: `Any warning sign means stop.`
  - Replace with: `Any warning sign means stop. A pass means the payee is genuine, not that the investment is safe.`

### S5. The timeline cannot show the six-month effect
Section 9 expects about 10% at six months. Sessions run in months 2-3 and the plan ends in month 6, so only a three-month follow-up fits. The 245 per group is also a minimum: it assumes individual sampling, while recruitment is through community groups. The deck says this; the report does not.

- **Report, section 10**
  - Current: `Months 4–6: follow-up and published results.`
  - Replace with: `Months 4–6: three-month follow-up and published results.`

- **Report, section 10**
  - Current: `Proving the 30% target would need about 245 people in each of two groups, which is the next stage.`
  - Replace with: `Testing the 30% target, and the six-month effect, needs at least 245 people in each of two groups: the next stage.`

- **Deck, slide 11**
  - Current: `Follow-up, then publish results`
  - Replace with: `Three-month follow-up, then publish results`

- **Deck, slide 11**
  - Current: `Trial with about 245 people per group`
  - Replace with: `Six-month trial, at least 245 people per group`

### S6. No way is given to match answers, and no ethics review in the report
With no names or numbers stored, before, after and three-month answers cannot be linked. Slide 7 gives TISS "Ethics and evaluation", but the report mentions no ethics review. Both replacements add a design commitment, so the team must agree with them.

- **Report, section 4**
  - Current: `so we need not store phone numbers.`
  - Replace with: `so we store no phone numbers; a self-chosen code links the answers.`

- **Report, section 10**
  - Current: `Month 1: build and expert review.`
  - Replace with: `Month 1: build, expert review and ethics review.`

- **Deck, slide 11**
  - Current: `Build and expert review`
  - Replace with: `Build, expert review and ethics review`

### S7. Section 2 wording: "lowest" class and causal phrasing
The 13 points compare class A with classes C, D and E combined. "Makes no measurable difference" reads as cause; the result is an association.

- **Report, section 2**
  - Current: `more likely to invest than those in the lowest. Answering a question on inflation correctly makes no measurable difference.`
  - Replace with: `more likely to invest than those in the bottom three. Answering an inflation question correctly shows no measurable link.`

### S8. Citations
SEBI (2026b) is in the reference list but never cited. The broker-app rule has no source in the report, though the deck gives it.

- **Report, section 2**
  - Current: `downloads, participants and impressions.`
  - Replace with: `downloads, participants and impressions (SEBI, 2026b).`

- **Report, section 8**
  - Current: `since November 2026. A standard`
  - Replace with: `since November 2026 (SEBI, 2026d). A standard`

- **Report, references**
  - Current: `SEBI. (2026c, May 8). Circular on price data for investor education.`
  - Replace with: `SEBI. (2026c, May 8). Circular on price data for investor education. [new line] SEBI. (2026d, October 1). Circular on awareness messages in broker apps.`

### S9. The report names four gaps, the deck three
"Limited means" is missing from slide 3. The slide is already full, so add it to the notes.

- **Deck, slide 3 notes**
  - Current: `Education exists but reaches few.`
  - Replace with: `Education exists but reaches few. The report adds a fourth gap, limited means: for some families, not investing is sensible.`

### S10. The title promises "social networks", which the survey does not measure
The data covers types of information source, not who talks to whom; the analysis file lists this under "Do not use". The body text is careful, but the title is not. Change it in both files, and **only if this title has not already been registered with NISM**.

- **Report title and deck slide 1**
  - Current: `Beyond Financial Literacy: Social Networks and the Financial Awareness–Action Gap in India`
  - Replace with: `Beyond Financial Literacy: Trusted Sources and the Financial Awareness–Action Gap in India`

## Optional

- **Report, section 8 (says who acts)**
  - Current: `Investor education programmes could report a short test`
  - Replace with: `SEBI could ask investor education programmes to report a short test`

- **Report, section 6 (explains two names)**
  - Current: `The firm, then SEBI’s SCORES, then SMART ODR`
  - Replace with: `The firm, then SEBI’s SCORES portal, then SMART ODR (online dispute resolution)`

- **Report, section 5 (jargon)**
  - Current: `an offline-ready web page built with free tools`
  - Replace with: `a web page that works offline, built with free tools`

- **Deck, slide 7 notes (the question asked which bodies regulate or operate the market)**
  - Current: `73 percent of people name RBI as a market regulator and 21 percent name SEBI.`
  - Replace with: `Asked which bodies regulate or operate the market, 73 percent name RBI and 21 percent name SEBI.`

- **Report, references (full title)**
  - Current: `Economic action and social structure. American`
  - Replace with: `Economic action and social structure: The problem of embeddedness. American`

- **Report, references (full title)**
  - Current: `Can you spot a scam? Journal`
  - Replace with: `Can you spot a scam? Measuring and improving scam identification ability. Journal`

- **AI use, for the team to decide.** The evidence file found no NISM policy on AI and calls a short disclosure the safe choice. The submission has none. If AI tools were used, one accurate line after the references would cover it.

**Language.** Otherwise clean: short sentences, little jargon, and theory limited to one Granovetter citation. I found no filler worth cutting.

**Length if every report change above is applied:** net +90 words. The report now has 1,651 words including title and references, or 1,506 for sections 1-10 with headings. Both counts stay within 1,500-1,800 after the changes. That is five or six extra lines, so check the 5-page limit again after editing. If it runs over, leave out the Optional edits first, then S6 and S8.

## Number table

"Recalculated" means I reproduced the figure from the raw data with separate code. "Results" means I traced it to `results.md` but did not rerun it. R = report section, S = slide.

### Survey figures

| Number | Where | Base | Source | Status |
|---|---|---|---|---|
| 63% aware (63.1) | R1, S2 | 91,950 households | Recalculated 63.06 | OK |
| 9.5% invest | R1, S2 | 91,950 households | Recalculated 9.51; SEBI p. 32 | OK |
| 85 of 100 aware do not invest (84.9) | R1, S2 | Aware households | Recalculated 84.91 | OK |
| 90 rural, 79 urban | R1 | Aware households | Recalculated 89.97, 79.27 | OK |
| Urban 74 and 15; rural 56 and 6 | S2 chart | Households | Recalculated 74.1, 15.4, 55.6, 5.6 | OK |
| n = 91,950 | S2 | Households | SEBI p. 29 | OK |
| 1,445 similar households; 61% aware, 7% invest | R1, S2 | Similar households, all India | Recalculated 60.6, 6.7 | OK |
| ₹15,001–20,000 band | R1, S2 notes | Household income | Results, Task 8 | OK |
| 74%, 73%, 51%, 26% barriers | R2, S3 | Responses from aware non-investors | SEBI p. 44, Table 7.1 | OK |
| 90% name an informal source | R2, S3 | 21,184 investors | Recalculated 90.3 (Results 90.2) | OK; see S2 |
| 64% name no official source | R2, S3 | 21,184 investors | Recalculated 63.8 | OK; see S2 |
| 41% act on finfluencers and have low knowledge | R2 | 11,912 investors who follow finfluencers | Recalculated 41.2 | **WRONG base; M2** |
| 62% police, 14% SEBI first | R2, S3, S7 notes | 53,357 respondents | Recalculated; SEBI p. 77 | OK |
| 22% broker first | S3 chart | 53,357 respondents | Recalculated; SEBI p. 77 | OK |
| 6% know grievance mechanisms | R2, S3 | 53,357 respondents | Recalculated 5.6; SEBI p. 78 | OK |
| 55% low knowledge, SEBI and mechanisms unknown | R2, S3 | 21,821 aware non-investors | Recalculated 54.5 | OK |
| 13 points, top against lowest class | R2 | Aware households | Results, Task 2: 12.8 (10.7-14.9) | OK; comparison group is C/D/E (S7) |
| Inflation question: no measurable difference | R2 | Aware households, main survey | Results, Task 3: +0.2 (-0.9 to +1.3) | OK; wording (S7) |
| Fewer than 1% attended a programme | R2, S3 | 53,357 respondents | SEBI p. 71 | OK |
| 73% name RBI, 21% name SEBI | S7 notes | 53,357 respondents | Results, Task 9: 73.2, 21.2 | OK; see Optional |

### Effect estimates and national figures

| Number | Where | Source | Status |
|---|---|---|---|
| 40% to 28%, a 30% reduction | R9, S10 | Arithmetic correct; the 40% has no source | **UNSUPPORTED as evidence**; valid as a labelled assumption. The deck labels it, the report does not (S1) |
| US trial: about 40%, three-minute lesson | R9, S10 | Evidence 4.5 (working-paper version) | OK |
| Almost gone at six months; about 10% with a reminder | R9, S10 | Evidence 4.5: 9.5% | OK |
| Kenya: 31% to 23%, about a quarter | R9, S10 | Evidence 4.7 and 4D, the team's calculation | OK; net result left out (S1) |
| 40% to 36% at six months | R9, S10 | 10% applied to the assumed 40% | OK as an assumption |
| 40% at six months without a reminder | S10 | Evidence 4D | OK as an assumption |
| No study supports 70% | R9, S10 | Evidence 4D | OK |
| 24.03 lakh complaints | R9 | Evidence 4.10: 24,02,579 | OK |
| ₹22,495 crore | R9, S10 | Evidence 4.10; labelled as all fraud types | OK |
| About 245 per group | R10, S11 | Recalculated 241-243 by two standard formulas (80% power, 5%) | OK as a minimum (S5) |

### Plan, case and dates

| Number | Where | Source | Status |
|---|---|---|---|
| ₹18,000, ₹15,000, ₹2,000, leaving ₹1,000 | R1, S2 | Fictional case; the sum is right | OK |
| ₹15,000 budget: 5,000 + 4,000 + 3,000 + 2,000 + 1,000 | R5, S6 | Team estimate; adds up | OK |
| 60–100 adults; months 1, 2–3, 4–6 | R10, S11 | Proposal; report and deck agree | OK; follow-up is three months (S5) |
| Two or three phones, three students | R5, S6 | Proposal | OK |
| 1930 helpline | R6, S5, S7, S9 | Evidence 4F | OK |
| 2013 Investment Advisers Regulations | R7, S8 | Evidence 1.1 | OK |
| 29 January 2025 circular, 2025/11 | R7, S8 | Evidence 1.3 | OK |
| 30-day price data rule, July 2026; circular 8 May 2026 | R7, S8 | Evidence 1.4 | OK |
| Data rules: November 2025, May 2027 | R7, S8 | Evidence 1.11 | OK |
| Broker-app messages: November 2026; circular 1 October 2026 | R8, S9 | Evidence, 2026 steps table | OK; uncited in the report (S8) |
| Press releases 64/2025 and 61/2026; Annual Report ch. 8 | S4 | Evidence 2.1, 2.6 | OK |
| MHA reply 11 February 2026, PRID 2226441 | R refs, S10 | Evidence 4.10 | OK |
| RBI release, 2016 | S7 | Evidence 4F | OK |
| Journal volumes and pages | R refs | `references.md` | OK; two titles shortened |

**Report against deck:** every shared number agrees. The differences are the number of gaps (S9) and two limits that only the deck states: the 40% is an assumption, and the 245 is before clustering and dropout.

## Claim check

- **"Do not use" and "Must NOT claim" lists:** no 2015 comparison, victim count, 70% claim, "first" or "only" claim, or loss-reduction claim. The one item touched is the title (S10).
- **Causal wording:** one phrase (S7).
- **SEBI rules:** nothing goes beyond the evidence file.
- **Plans presented as done:** none. The report says no partner has been approached; the deck calls its screen an illustration and its timeline a proposal.

## Rules check

| Rule | Result |
|---|---|
| Ten required headings | Met in both files, in order |
| 12 slides at most, 10 core | Met: 12, including title and thank-you |
| About 1,500–1,800 words | Met: 1,651 in total, 1,506 for sections 1-10 |
| 1 Case: summary, context, relevance | Met |
| 2 Lacunae: gaps, why mechanisms fall short | Met |
| 3 Idea: clear statement, aim | Met |
| 4–6 Framework; hardware, software, people; agencies | Met: SEBI, RBI, police and Home Ministry all covered |
| 7 Framework and limitations | Met |
| 8 Proposals and alignment | Met |
| 9 Effectiveness and its basis | Met |
| 10 Implementation, scale and sustainability, risks | Met |

Page count, font, spacing and layout are being checked separately and were not reviewed.

## Scores

| Section | Assesses | Score /5 | The one change that would raise it most |
|---|---|---|---|
| 1 Case study | Relevance to theme | 5 | None needed |
| 2 Lacunae | Problem identification | 4 | Correct the awareness claim (M1) |
| 3 Idea | Originality, problem-solving | 4 | Say in one line why this is not simply a new screen in Saarthi |
| 4 Solution | Feasibility, viability | 3 | Show how the check reaches Sunita when a tip arrives (question 1 below) |
| 5 Resources | Feasibility, viability | 4 | State in the report, as the deck does, that student time is not costed |
| 6 Stakeholders | Regulatory awareness | 4 | Add the unregistered tip seller (S3) |
| 7 Regulatory perspective | Regulatory understanding | 5 | None needed beyond S3 |
| 8 Policy changes | Originality, practicality | 3 | Say who acts and through what (first Optional item) |
| 9 Scam reduction | Impact, value creation | 4 | State the limits of the two studies (S1) |
| 10 Impact, feasibility | Impact, scale, sustainability | 3 | Name who would run and pay for it after the pilot |

## Three hardest questions

**1. "Fewer than 1% attend investor education. Why would Sunita attend yours, and how does it help when the tip arrives on WhatsApp weeks later?"**
Not answered. This is the strongest argument against the idea: the submission says people act on informal channels, then delivers through sessions. One possible answer, if the team agrees to add it, is a check card that users can forward to the group where the tip appeared.

**2. "SEBI already has Saarthi, SEBI Check, Jagrook and SIAT. Why not add two questions to Saarthi?"**
Partly answered. Section 3 and slide 4 say clearly what is added, but not why it should be separate. A sound reply is that the pilot tests whether routing by barrier and source works, and SEBI could adopt it if it does.

**3. "Where does 30% come from?"**
Partly answered. The report calls it a target and gives two studies. It does not say that the baseline is assumed, that both studies compared training with none, or that the Kenyan study found no significant net gain. S1 closes this.
