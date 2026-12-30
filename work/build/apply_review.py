import sys
def ap(path,eds):
    s=open(path,encoding='utf8').read()
    for a,b in eds:
        assert s.count(a)==1,(s.count(a),a)
        s=s.replace(a,b)
    open(path,'w',encoding='utf8').write(s); print(path,len(eds),'edits')
ap('build/report.js',[
("Awareness is not the missing piece. The survey","Awareness alone is not enough. The survey"),
("Among finfluencer followers, 41% act","Among investors who follow finfluencers, 41% act"),
("A tool that ignores whom people listen to will miss how they decide.","Non-investors hear this way too: 84% of aware non-investors learned of a securities product through such sources."),
("than those in the lowest. Answering a question on inflation correctly makes no measurable difference.","than those in the lowest three. Answering an inflation question correctly shows no measurable link."),
("downloads, participants and impressions.","downloads, participants and impressions (SEBI, 2026b)."),
("Is the person registered with SEBI? Does","For securities, is the person registered with SEBI? Does"),
("Any warning sign means stop.","Any warning sign means stop. A pass means the payee is genuine, not that the investment is safe."),
("so we need not store phone numbers.","so we store no phone numbers; a self-chosen code links the answers."),
("then add Marathi.\"","then add Marathi. The check card can also be forwarded on WhatsApp, so it can reach the group where a tip appears.\""),
("an offline-ready web page built with free tools, with fixed","a web page that works offline, built with free tools, with fixed"),
('row("Money lost to online fraud"','row("Money lost to online fraud or an unregistered tip seller"'),
("then **SEBI’s** SCORES, then SMART ODR","then **SEBI’s** SCORES portal, then SMART ODR (online dispute resolution)"),
("must know to go elsewhere.","must go to the cyber police instead."),
("Investor education programmes could report a short test","SEBI could ask investor education programmes to report a short test"),
("since November 2026. A standard","since November 2026 (SEBI, 2026d). A standard"),
("This is a planning target, not a result.","The 40% is our assumption and the 28% is a target, not a result."),
("Our target sits within that range.","Our target sits between the two, but both studies compared training with none."),
("The Kenyan training also made people reject genuine messages, so our test","The Kenyan tips also made people reject genuine messages, leaving no significant net gain, so our test"),
("Month 1: build and expert review.","Month 1: build, expert review and ethics review."),
("Months 4–6: follow-up and","Months 4–6: three-month follow-up and"),
("Proving the 30% target would need about 245 people in each of two groups, which is the next stage.","Testing the 30% target, and the six-month effect, needs at least 245 people in each of two groups: the next stage."),
("Fixed rules make every answer easy to audit and update.","If the pilot works, SEBI could build these steps into Saarthi instead of running a separate service."),
("Economic action and social structure. _American","Economic action and social structure: The problem of embeddedness. _American"),
("Can you spot a scam? _Journal","Can you spot a scam? Measuring and improving scam identification ability. _Journal"),
('R("SEBI. (2026c, May 8). _Circular on price data for investor education_."),','R("SEBI. (2026c, May 8). _Circular on price data for investor education_."),\nR("SEBI. (2026d, October 1). _Circular on awareness messages in broker apps_."),'),
])
ap('build/deck.js',[
("People lack trusted guidance, not awareness","Awareness is not enough: people need trusted guidance"),
("Informal: friends, finfluencers and online groups.","Informal: friends, finfluencers, online groups. 84% of aware non-investors heard of a product this way."),
("Education exists but reaches few.\"","Education exists but reaches few. The report adds a fourth gap, limited means: for some families, not investing is sensible. The 84 percent figure is for non-investors' sources of awareness, a different question from investors' top three sources.\""),
('td("Money lost to online fraud")','td("Money lost to online fraud or an unregistered tip seller")'),
("73 percent of people name RBI as a market regulator and 21 percent name SEBI.","Asked which bodies regulate or operate the market, 73 percent name RBI and 21 percent name SEBI."),
("victims of an unregistered “guru” must go elsewhere","victims of an unregistered “guru” must go to the cyber police"),
("Training can make people distrust genuine offers, so we test those too","In Kenya, distrust of genuine messages largely cancelled the gain, so we test those too"),
('"Build and expert review"','"Build, expert review and ethics review"'),
('"Follow-up, then publish results"','"Three-month follow-up, then publish results"'),
('"Trial with about 245 people per group"','"Six-month trial, at least 245 people per group"'),
("Proving the 30 percent target needs about 245 people in each of two groups.","Testing the 30 percent target and the six-month effect needs at least 245 people in each of two groups. If the pilot works, SEBI could build these steps into Saarthi."),
("so no phone numbers are stored.","so no phone numbers are stored; a self-chosen code links the answers. The check card can also be forwarded on WhatsApp, so it reaches the group where a tip appears. A pass means the payee is genuine, not that the investment is safe."),
])
