"""SEBI Investor Survey 2025 microdata analysis (NISM Ideathon 2026).
Run: work/.venv/bin/python work/analysis/analysis.py
Reads work/data/resp25.csv (read-only). Writes results.json, results.md and charts/ beside this file.
results.md and results.json are rewritten after every task, so partial results are usable."""
import json, re, itertools, os
from pathlib import Path
import numpy as np, pandas as pd

HERE = Path(__file__).resolve().parent
CSV = HERE.parent / "data" / "resp25.csv"
CH = HERE / "charts"; CH.mkdir(exist_ok=True)

# ------------------------------------------------------------------ load
SRC = {"MF/ETF": "A3_D3", "Stocks": "SS_B3", "F&O": "FO_C3", "REITs/InvITs": "REIT_INVIT_E3",
       "Corporate bonds": "GC_BONDS_F3", "AIF": "AIF_G3"}
CRED = {"MF/ETF": ("A5_D5", "A6_D6"), "Stocks": ("SS_B5", "SS_B6"), "F&O": ("FO_C5", "FO_C6"),
        "REITs/InvITs": ("REIT_INVIT_E5", "REIT_INVIT_E6"), "Corporate bonds": ("GC_BONDS_F5", "GC_BONDS_F6"),
        "AIF": ("AIF_G5", "AIF_G6")}
BAR = {"MF/ETF": "AA2_DD2", "Stocks": "SS_BB2", "F&O": "FO_CC2", "REITs/InvITs": "RI_EE2",
       "Corporate bonds": "GC_FF2", "AIF": "AIF_GG2"}
REG, ACC = "g_Q1B[{_1}].Q1B", "g_Q1B[{_4}].Q1B"
COLS = ["Resp_ID_DP", "SELECTED_STATE", "URBANRURAL", "Q1", "SECNEW", "QFL", "SELECTED_CLASS", "AOL_VAR_CENTRE",
        "Q3D", "Q10", "Q14", "QRT", "Q21A", "INT_TYPE", "WeightMainM2", "Weight_to_Sample", "Life_Stage", "Q1A",
        "Q11M", "Q12M", "Q13M", "Q16M", "Q17M", "Q20F", REG, ACC] + list(SRC.values()) + list(BAR.values()) + [c for t in CRED.values() for c in t]
d = pd.read_csv(CSV, usecols=COLS, skiprows=[1], low_memory=False)

# ------------------------------------------------------------------ recodes
AW = ["Mutual Funds (", "Exchange Trade Funds", "Futures & Options", "Stocks / Shares",
      "Real Estate Investment Trusts", "Corporate Bonds", "Alternate Investment Fund"]
d["aware"] = d.Q21A.map(lambda s: any(a in s for a in AW)).astype(float)
d["inv"] = (d.QFL == "INVESTOR").astype(float)
d["Area"] = d.URBANRURAL
d["NCCS"] = d.SECNEW.str[0].map({"A": "A", "B": "B", "C": "C/D/E", "D": "C/D/E", "E": "C/D/E"})
def edu(s):
    if re.match("Illit|Liter|School|10th", s): return "Up to 10th"
    if re.match("12th|Some", s): return "12th / some college"
    return "Graduate" if s.startswith("Graduate") else "Postgraduate"
d["Education"] = d.Q3D.map(edu)
def inc(s):
    if s.startswith("Do not"): return "Not disclosed"
    if s.startswith("Upto"): return "Up to 10,000"
    lo = int(re.sub(r"\D", "", re.match(r"(?:More than )?Rs\.\s*([\d,]+)", s).group(1)))
    for cut, lab in [(10000, "Up to 10,000"), (15000, "10,001-15,000"), (20000, "15,001-20,000"), (30000, "20,001-30,000"),
                     (50000, "30,001-50,000"), (100000, "50,001-1,00,000")]:
        if lo < cut: return lab
    return "Above 1,00,000"
d["Income"] = d.Q10.map(inc)
d["Gender"] = d.Q1
d["Generation"] = d.Life_Stage.replace({"Generation X": "Gen X", "Baby Boomers": "Silver Gen"})
def occ(s):
    if re.match("Businessmen|Shop Owner|Trader /|Petty", s): return "Business / trade"
    if re.match("Self|Doctor", s): return "Self-employed professional"
    if re.match("Clerk|Officer|Superv|Teacher|Service|Postman", s): return "Salaried"
    if re.match("Artisan|Skilled", s): return "Skilled worker"
    if s.startswith("Unskilled"): return "Unskilled worker"
    if re.match("Agri|Leased|Owner", s): return "Agriculture & allied"
    if re.match("Retired|Unemp", s): return "Retired / unemployed"
    return {"Student": "Student", "Homemaker / Housewife": "Homemaker"}.get(s, "Other")
d["Occupation"] = d.Q14.map(occ)
def rt(s):
    return ("Capital preservation" if s.startswith("Pres") else "Stable returns, minimal loss" if s.startswith("I need")
            else "Better returns, some ups and downs" if s.startswith("I aim") else "High returns, high risk")
d["Risk"] = d.QRT.map(rt)
ORD = {"Area": ["Urban", "Rural"], "NCCS": ["A", "B", "C/D/E"],
       "Education": ["Up to 10th", "12th / some college", "Graduate", "Postgraduate"],
       "Income": ["Up to 10,000", "10,001-15,000", "15,001-20,000", "20,001-30,000", "30,001-50,000", "50,001-1,00,000",
                  "Above 1,00,000", "Not disclosed"],
       "Gender": ["Male", "Female"], "Generation": ["Gen Z", "Millennials", "Gen X", "Silver Gen"],
       "Occupation": ["Salaried", "Self-employed professional", "Business / trade", "Student", "Skilled worker", "Homemaker",
                      "Retired / unemployed", "Unskilled worker", "Agriculture & allied", "Other"],
       "Risk": ["Capital preservation", "Stable returns, minimal loss", "Better returns, some ups and downs", "High returns, high risk"]}
# cluster id: urban agglomeration/town name; for rural, state + village (four village names recur across states)
d["cl"] = np.where(d.URBANRURAL == "Urban", "U|" + d.AOL_VAR_CENTRE, "R|" + d.SELECTED_STATE + "|" + d.AOL_VAR_CENTRE)
L = d[d.INT_TYPE == "Random"].copy(); L["w"] = L.Weight_to_Sample
M = d[d.WeightMainM2.notna()].copy(); M["w"] = M.WeightMainM2
assert len(L) == 91950 and len(M) == 53357 and L.cl.notna().all()

# ------------------------------------------------------------------ statistics
def infl(df, y):
    """weighted proportion of y within df, and its cluster-level influence values"""
    w = df.w.to_numpy(); v = np.asarray(y, float); p = (w * v).sum() / w.sum()
    return p, pd.Series(w * (v - p) / w.sum(), index=df.cl.to_numpy()).groupby(level=0).sum()
def se(u): g = len(u); return float(np.sqrt((u ** 2).sum() * g / (g - 1)))
def prop(df, y):
    p, u = infl(df, y); s = se(u)
    return {"pct": round(100 * p, 2), "lo": round(100 * (p - 1.96 * s), 2), "hi": round(100 * (p + 1.96 * s), 2), "n": int(len(df))}
def diff(a, ya, b, yb):
    p, u = infl(a, ya); q, v = infl(b, yb); s = se(u.sub(v, fill_value=0))
    return {"diff_pp": round(100 * (p - q), 2), "lo": round(100 * (p - q - 1.96 * s), 2), "hi": round(100 * (p - q + 1.96 * s), 2)}

class Logit:
    """Survey-weighted logit, Newton-Raphson, cluster-robust sandwich, AMEs by discrete change + delta method."""
    def __init__(s, df, facs, y="inv"):
        s.df, s.facs = df, facs; cols = [np.ones(len(df))]; s.names = [("const", "")]
        for f, lv in facs.items():
            assert df[f].isin(lv).all(), f
            for l in lv[1:]: cols.append((df[f] == l).to_numpy(float)); s.names.append((f, l))
        X = s.X = np.column_stack(cols); w = s.w = df.w.to_numpy() / df.w.mean(); y = s.y = np.asarray(df[y], float)
        b = np.zeros(X.shape[1])
        for _ in range(60):
            p = 1 / (1 + np.exp(-X @ b)); H = (X * (w * p * (1 - p))[:, None]).T @ X
            step = np.linalg.solve(H, X.T @ (w * (y - p))); b += step
            if abs(step).max() < 1e-10: break
        else: raise RuntimeError("no convergence")
        s.b, s.p = b, 1 / (1 + np.exp(-X @ b)); A = np.linalg.inv(H)
        U = pd.DataFrame(X * (w * (y - s.p))[:, None]).groupby(df.cl.to_numpy()).sum().to_numpy(); G = s.G = len(U)
        s.V = A @ (U.T @ U) @ A * G / (G - 1)
        ll = (w * (y * np.log(s.p) + (1 - y) * np.log(1 - s.p))).sum(); pb = np.average(y, weights=w)
        s.r2 = 1 - ll / (w.sum() * (pb * np.log(pb) + (1 - pb) * np.log(1 - pb)))
        o = np.argsort(s.p); r = pd.DataFrame({"p": s.p[o], "a": (w * y)[o], "z": (w * (1 - y))[o]}).groupby("p").sum()
        s.auc = float((r.a * (r.z.cumsum() - r.z / 2)).sum() / (r.a.sum() * r.z.sum()))
    def ame(s):
        out = []
        for f, lv in s.facs.items():
            idx = [i for i, n in enumerate(s.names) if n[0] == f]; X0 = s.X.copy(); X0[:, idx] = 0
            p0 = 1 / (1 + np.exp(-X0 @ s.b))
            for i in idx:
                X1 = X0.copy(); X1[:, i] = 1; p1 = 1 / (1 + np.exp(-X1 @ s.b))
                e = np.average(p1 - p0, weights=s.w)
                g = np.average((p1 * (1 - p1))[:, None] * X1 - (p0 * (1 - p0))[:, None] * X0, axis=0, weights=s.w)
                q = float(np.sqrt(g @ s.V @ g))
                out.append({"var": f, "level": s.names[i][1], "ref": lv[0], "ame_pp": round(100 * e, 2),
                            "lo": round(100 * (e - 1.96 * q), 2), "hi": round(100 * (e + 1.96 * q), 2),
                            "odds_ratio": round(float(np.exp(s.b[i])), 2)})
        return out
    def fit(s): return {"n": len(s.df), "clusters": s.G, "mcfadden_r2": round(float(s.r2), 4), "auc": round(s.auc, 4)}

# ------------------------------------------------------------------ output helpers
R, SEC = {}, {}
HEAD = ""
def save():
    (HERE / "results.json").write_text(json.dumps(R, indent=1, ensure_ascii=False, default=lambda o: o.item()))
    (HERE / "results.md").write_text(HEAD + "\n\n".join(SEC.values()) + "\n")
def tab(head, rows):
    return "\n".join(["| " + " | ".join(head) + " |", "|" + "---|" * len(head)] + ["| " + " | ".join(map(str, r)) + " |" for r in rows])
f1 = lambda x: f"{x:.1f}"
ci = lambda r: f"{r['pct']:.1f} ({r['lo']:.1f}-{r['hi']:.1f})"
sg = lambda x: f"{x:+.1f}"
aci = lambda r, k="ame_pp": f"{r[k]:+.1f} ({r['lo']:+.1f} to {r['hi']:+.1f})"

# ================================================================== TASK 1
def task1():
    t = {"overall": {"aware": prop(L, L.aware), "investor": prop(L, L.inv)}}
    A = L[L.aware == 1]; t["overall"]["aware_not_investing"] = prop(A, 1 - A.inv)
    seg = []
    for f in ["Area", "NCCS", "Education", "Income", "Gender", "Generation", "Occupation"]:
        for l in ORD[f]:
            g = L[L[f] == l]; a = g[g.aware == 1]
            seg.append({"segment": f, "level": l, "n": len(g), "n_aware": len(a), "aware": prop(g, g.aware),
                        "investor": prop(g, g.inv), "aware_not_investing": prop(a, 1 - a.inv)})
    t["segments"] = seg
    pub = {("Area", "Urban"): (74, 15), ("Area", "Rural"): (56, 6), ("NCCS", "A"): (84, 24), ("NCCS", "B"): (66, 5), ("NCCS", "C/D/E"): (45, 2),
           ("Education", "Up to 10th"): (47, 3), ("Education", "12th / some college"): (68, 8), ("Education", "Graduate"): (81, 19),
           ("Education", "Postgraduate"): (86, 27), ("Gender", "Male"): (66, 11), ("Gender", "Female"): (58, 7), ("Generation", "Gen Z"): (66, 9),
           ("Generation", "Millennials"): (62, 11), ("Generation", "Gen X"): (58, 8), ("Generation", "Silver Gen"): (50, 6),
           ("Occupation", "Salaried"): (81, 23), ("Occupation", "Self-employed professional"): (74, 17), ("Occupation", "Student"): (73, 9),
           ("Occupation", "Business / trade"): (71, 15), ("Occupation", "Retired / unemployed"): (63, 6), ("Occupation", "Homemaker"): (54, 6),
           ("Occupation", "Unskilled worker"): (51, 3), ("Occupation", "Agriculture & allied"): (49, 4)}
    t["published_check"] = [{"segment": s["segment"], "level": s["level"], "aware": s["aware"]["pct"], "aware_pub": pub[k][0],
                             "investor": s["investor"]["pct"], "investor_pub": pub[k][1]} for s in seg if (k := (s["segment"], s["level"])) in pub]
    t["max_abs_gap_vs_published"] = round(max(max(abs(x["aware"] - x["aware_pub"]), abs(x["investor"] - x["investor_pub"])) for x in t["published_check"]), 2)
    R["task1_conversion_gap"] = t

# ================================================================== TASK 2
BASE = {"Income": ORD["Income"], "NCCS": ["C/D/E", "B", "A"], "Education": ORD["Education"], "Area": ["Rural", "Urban"],
        "Gender": ["Male", "Female"], "Generation": ORD["Generation"], "Risk": ORD["Risk"]}
def task2():
    A = L[L.aware == 1]; m = Logit(A, BASE); t = {"model": m.fit(), "ame": m.ame()}
    t["base_rate"] = prop(A, A.inv); t["clusters_rural"] = int(A[A.Area == "Rural"].cl.nunique()); t["clusters_urban"] = int(A[A.Area == "Urban"].cl.nunique())
    B = A[A.Income != "Not disclosed"]; f = dict(BASE); f["Income"] = ORD["Income"][:-1]
    m2 = Logit(B, f); t["sens_drop_not_disclosed"] = {"model": m2.fit(), "ame": m2.ame()}
    t["n_not_disclosed"] = int((A.Income == "Not disclosed").sum())
    f = {k: v for k, v in BASE.items() if k != "NCCS"}; m3 = Logit(A, f); t["sens_without_nccs"] = {"model": m3.fit(), "ame": m3.ame()}
    # cross-check of the hand-written estimator against statsmodels
    import statsmodels.api as sm
    s = sm.GLM(m.y, m.X, family=sm.families.Binomial(), var_weights=m.w).fit(cov_type="cluster", cov_kwds={"groups": pd.factorize(A.cl)[0]})
    t["check_vs_statsmodels"] = {"max_abs_coef_diff": float(abs(s.params - m.b).max()), "max_rel_se_diff": float(abs(s.bse / np.sqrt(np.diag(m.V)) - 1).max())}
    R["task2_who_converts"] = t

# ================================================================== TASK 3
def agree(s): return "Don't know" if s.startswith("Don") else "Agree" if s.endswith("y Agree") else "Neutral / disagree"
def task3():
    A = M[M.aware == 1].copy()
    A["Knowledge"] = A.Q13M.str.split().str[0]
    A["SEBI named"] = np.where(A.Q1A.str.contains("SEBI", regex=False), "Yes", "No")
    A["Well regulated"] = A[REG].map(agree); A["Accessible"] = A[ACC].map(agree)
    A["Inflation item"] = np.where(A.Q12M == "Less than today", "Correct", "Not correct")
    K = {"Knowledge": ["Low", "Medium", "High"]}; S = {"SEBI named": ["No", "Yes"]}
    P = {k: ["Neutral / disagree", "Agree", "Don't know"] for k in ["Well regulated", "Accessible"]}
    I = {"Inflation item": ["Not correct", "Correct"]}
    t = {"n_aware": len(A), "n_investors": int(A.inv.sum()), "investor_rate_among_aware": prop(A, A.inv)}
    N = M[M.inv == 0]; t["aware_share_of_noninvestors_main"] = prop(N, N.aware); NL = L[L.inv == 0]; t["aware_share_of_noninvestors_listing"] = prop(NL, NL.aware)
    t["descriptives"] = [{"var": v, "level": l, "investors": prop(g := A[A.inv == 1], g[v] == l), "aware_noninvestors": prop(h := A[A.inv == 0], h[v] == l)}
                         for v, lv in {**K, **S, **P, **I}.items() for l in lv]
    specs = {"M0 household profile only": {}, "M1 + knowledge": K, "M2 + SEBI named": S, "M3 + market perceptions": P, "M4 all": {**K, **S, **P}}
    t["models"] = {}
    for k, x in specs.items(): m = Logit(A, {**BASE, **x}); t["models"][k] = {**m.fit(), "ame": m.ame()}
    m = Logit(A, {**BASE, **I, **S, **P}); t["sens_inflation_item_only"] = {**m.fit(), "ame": m.ame()}
    A["Familiarity"] = np.where(A.Q11M.str.startswith("I am"), "Familiar", "Little / don't know")
    m = Logit(A, {**BASE, "Familiarity": ["Little / don't know", "Familiar"], **I, **S, **P}); t["sens_familiarity_and_inflation"] = {**m.fit(), "ame": m.ame()}
    # random-listing recruits only: investors re-scaled so the investor share of weight is unchanged
    B = A[A.INT_TYPE == "Random"].copy(); r0 = A.w[A.inv == 1].sum() / A.w[A.inv == 0].sum()
    B["w"] = np.where(B.inv == 1, B.w * r0 * B.w[B.inv == 0].sum() / B.w[B.inv == 1].sum(), B.w)
    m = Logit(B, {**BASE, **K, **S, **P}); t["sens_random_recruits_only"] = {**m.fit(), "ame": m.ame()}
    R["task3_knowledge_trust"] = t

# ================================================================== TASKS 4-6 data
CAT = {"Friends, family, colleagues": "Friends, Family", "Finfluencers": "Financial Influencers", "Online communities": "Online Investment",
       "Financial news & blogs": "Financial News", "Financial professionals": "Financial Professionals", "Analysis reports": "Market or company",
       "Educational resources": "Educational Resources", "SEBI/NISM/exchange websites": "Websites of SEBI",
       "Company-run education": "run by different", "Institution-run education": "run by prominent", "Other": "Others ("}
C10 = list(CAT)[:-1]; INF = C10[:3]; OFF = ["SEBI/NISM/exchange websites", "Institution-run education"]
PUB91 = dict(zip(C10, [59, 56, 34, 28, 25, 25, 21, 21, 16, 15]))
def longsrc():
    out = []
    for p, c in SRC.items():
        q = M[M[c].notna()].copy(); q["product"] = p
        for k, s in CAT.items(): q[k] = q[c].str.contains(s, regex=False).astype(int)
        q["cred"], q["rely"] = q[CRED[p][0]], q[CRED[p][1]]; out.append(q)
    return pd.concat(out)
S_ = longsrc()
S_["informal_only"] = ((S_[INF].sum(axis=1) == S_[list(CAT)].sum(axis=1))).astype(int)
Pp = M[M.Resp_ID_DP.isin(S_.Resp_ID_DP)].set_index("Resp_ID_DP").join(S_.groupby("Resp_ID_DP")[list(CAT)].max())
Pp["nprod"] = S_.groupby("Resp_ID_DP").size()
Pp["n_inf"] = Pp[INF].sum(axis=1); Pp["n_for"] = Pp[list(CAT)].sum(axis=1) - Pp.n_inf
Pp["profile"] = np.select([Pp.n_for == 0, Pp.n_inf == 0], ["Informal only", "No informal source"], "Mixed")

def maxent(df):
    """Expected triple shares if picks were unrelated apart from popularity and the forced three-pick rule (fits the 11 margins)."""
    k = list(CAT); df = df[df[k].sum(axis=1) == 3]  # drops the single two-pick response
    mar = np.average(df[k], axis=0, weights=df.w); tr = np.array(list(itertools.combinations(range(11), 3)))
    D = np.zeros((len(tr), 11)); D[np.arange(len(tr))[:, None], tr] = 1; lam = mar.copy() + 1e-9
    for _ in range(5000):
        q = lam[tr].prod(axis=1); q /= q.sum(); lam *= mar / np.maximum(D.T @ q, 1e-300)
        if abs(D.T @ q - mar).max() < 1e-9: break
    else: raise RuntimeError('margins not fitted')
    return k, D, q

def task4():
    t = {"picks_per_response": S_[list(CAT)].sum(axis=1).value_counts().to_dict(), "responses": len(S_), "respondents": len(Pp),
         "answered_two_products": int((Pp.nprod == 2).sum())}
    ub = {p: (S_["product"] == p).sum() for p in SRC}
    t["fig9_1"] = []
    for k in C10:
        bp = {p: prop(g := S_[S_["product"] == p], g[k]) for p in SRC}
        t["fig9_1"].append({"source": k, "pooled": prop(S_, S_[k]), "base_weighted_avg": round(sum(bp[p]["pct"] * ub[p] for p in SRC) / len(S_), 2),
                            "published": PUB91[k], "by_product": {p: v if ub[p] >= 100 else {"suppressed": "n < 100", "n": int(ub[p])} for p, v in bp.items()}})
    t["informal_only_response_level"] = prop(S_, S_.informal_only)
    t["informal_only_by_product"] = {p: prop(g := S_[S_["product"] == p], g.informal_only) for p in SRC if ub[p] >= 100}
    t["informal_only_person_level"] = prop(Pp, Pp.profile == "Informal only")
    one = Pp[Pp.nprod == 1]; t["informal_only_one_product_people"] = prop(one, one.profile == "Informal only")
    t["at_least_one_informal_person"] = prop(Pp, Pp.n_inf > 0)
    t["two_or_more_informal_person"] = prop(Pp, Pp.n_inf >= 2)
    t["two_or_more_informal_response"] = prop(S_, S_[INF].sum(axis=1) >= 2)
    t["at_least_one_informal_response"] = prop(S_, S_[INF].sum(axis=1) >= 1)
    t["no_official_person"] = prop(Pp, Pp[OFF].sum(axis=1) == 0); t["no_official_response"] = prop(S_, S_[OFF].sum(axis=1) == 0)
    t["no_professional_or_official_person"] = prop(Pp, Pp[OFF + ["Financial professionals"]].sum(axis=1) == 0)
    k, D, q = maxent(S_); t["informal_only_expected_if_picks_unrelated"] = round(100 * float(q[(D[:, :3].sum(axis=1) == 3)].sum()), 2)
    t["informal_only_by_segment"] = [{"segment": f, "level": l, **prop(g := Pp[Pp[f] == l], g.profile == "Informal only")}
                                     for f in ["Area", "NCCS", "Education", "Gender", "Generation"] for l in ORD[f] if (Pp[f] == l).sum() >= 100]
    R["task4_sources"] = t

def pairs(df):
    k, D, q = maxent(df); X = df[k].to_numpy(float); w = df.w.to_numpy(); C = (X * w[:, None]).T @ X / w.sum(); E = (D * q[:, None]).T @ D
    out = []
    for i, j in itertools.combinations(range(10), 2):
        J = lambda Z: Z[i, j] / (Z[i, i] + Z[j, j] - Z[i, j])
        out.append({"a": k[i], "b": k[j], "jaccard": round(J(C), 3), "both_pct": round(100 * C[i, j], 1), "expected_jaccard": round(J(E), 3),
                    "obs_over_expected_both": round(C[i, j] / E[i, j], 2), "n_both": int((X[:, i] * X[:, j]).sum())})
    return out
def task5():
    t = {}
    for p in ["MF/ETF", "Stocks"]:
        g = S_[S_["product"] == p]; t[p] = {"n": len(g), "node_pct": {k: prop(g, g[k])["pct"] for k in C10}, "pairs": sorted(pairs(g), key=lambda r: -r["jaccard"])}
    a = {(r["a"], r["b"]): r for r in t["MF/ETF"]["pairs"]}; b = {(r["a"], r["b"]): r for r in t["Stocks"]["pairs"]}
    t["corr_jaccard_MF_vs_Stocks"] = round(float(np.corrcoef([a[k]["jaccard"] for k in a], [b[k]["jaccard"] for k in a])[0, 1]), 3)
    t["corr_lift_MF_vs_Stocks"] = round(float(np.corrcoef([a[k]["obs_over_expected_both"] for k in a], [b[k]["obs_over_expected_both"] for k in a])[0, 1]), 3)
    R["task5_network"] = t

CR = ["Not credible at all", "Somewhat credible", "Mostly credible", "Very credible"]
def task6():
    F = S_[S_.cred.notna()].copy(); F["any"] = F.rely.str.startswith("Yes").astype(int); F["most"] = F.rely.str.startswith("Yes, most").astype(int)
    t = {"responses": len(F), "people": int(F.Resp_ID_DP.nunique()), "credible": prop(F, F.cred != CR[0]), "mostly_or_very": prop(F, F.cred.isin(CR[2:])),
         "rely_any": prop(F, F["any"]), "rely_most": prop(F, F.most), "credibility_dist": {c: prop(F, F.cred == c) for c in CR}}
    def x(g): return [{"credibility": c, "any": prop(h := g[g.cred == c], h["any"]), "most": prop(h, h.most)} for c in CR]
    t["crosstab"] = x(F); t["crosstab_mf"] = x(F[F["product"] == "MF/ETF"]); t["crosstab_stocks"] = x(F[F["product"] == "Stocks"])
    hi, so = F[F.cred.isin(CR[2:])], F[F.cred == CR[1]]
    t["diff_most_high_vs_somewhat"] = diff(hi, hi.most, so, so.most); t["diff_any_high_vs_somewhat"] = diff(hi, hi["any"], so, so["any"])
    P = Pp.copy(); P["mh"] = (P.Q13M != "Low Knowledge").astype(float); P["infl"] = (P.Q12M == "Less than today").astype(float)
    t["knowledge_overall_medium_high"] = prop(I := M[M.inv == 1], I.Q13M != "Low Knowledge")
    t["by_profile"] = [{"profile": k, "share": prop(P, P.profile == k), "medium_high": prop(g := P[P.profile == k], g.mh), "inflation_correct": prop(g, g.infl)}
                       for k in ["Informal only", "Mixed", "No informal source"]]
    P["Finf"] = np.where(P.Finfluencers == 1, "Yes", "No")
    t["by_finfluencer_use"] = [{"uses": k, "medium_high": prop(g := P[P.Finf == k], g.mh), "inflation_correct": prop(g, g.infl)} for k in ["Yes", "No"]]
    a, b = P[P.profile == "Informal only"], P[P.profile != "Informal only"]; t["diff_informal_only_vs_rest"] = diff(a, a.mh, b, b.mh)
    P["Off"] = np.where(P[OFF].sum(axis=1) > 0, "Yes", "No")
    t["by_official_use"] = [{"uses": k, "medium_high": prop(g := P[P.Off == k], g.mh), "inflation_correct": prop(g, g.infl)} for k in ["Yes", "No"]]
    P["Products"] = P.nprod.astype(str)
    for y in ["mh", "infl"]:
        m = Logit(P, {**BASE, "Products": ["1", "2"], "profile": ["Mixed", "Informal only", "No informal source"]}, y=y)
        t[f"adjusted_{y}"] = {**m.fit(), "ame": [r for r in m.ame() if r["var"] == "profile"]}
    R["task6_finfluencers"] = t

# ================================================================== TASK 7
GRP = {"Complexity & information gaps": ["Lack of knowledge about", "know how to start", "Confusion cause", "too many options"],
       "Risk & return concerns": ["Fear of losing", "Uncertainty about", "long term investment", "Better returns"],
       "Trust & transparency": ["Lack of trust in", "Regulatory"], "Cost": ["Requires large amount", "High fees"]}
ITEM = {"Fear of losing money": ["Fear of losing"], "Doesn't know how product works": ["Lack of knowledge about"], "Doesn't know how to start": ["know how to start"],
        "Information overload": ["Confusion cause"], "Not enough money": ["enough money"]}
PUB71 = dict(zip(list(GRP) + list(ITEM), [74, 73, 51, 26, 34, 28, 27, 20, 11]))
def task7():
    out = []
    for p, c in BAR.items():
        q = M[M[c].notna()].copy(); q["product"] = p
        for k, l in {**GRP, **ITEM}.items(): q[k] = q[c].map(lambda s: any(z in s for z in l)).astype(int)
        out.append(q)
    B = pd.concat(out); ub = B["product"].value_counts()
    t = {"responses": len(B), "people": int(B.Resp_ID_DP.nunique()), "n_qfl_investors_routed_here": int(B[B.inv == 1].Resp_ID_DP.nunique()), "overall": [], "split": []}
    for k in PUB71:
        bp = {p: prop(g := B[B["product"] == p], g[k]) for p in BAR}
        t["overall"].append({"barrier": k, "pooled": prop(B, B[k]), "base_weighted_avg": round(sum(bp[p]["pct"] * ub[p] for p in BAR) / len(B), 2), "published": PUB71[k],
                             "by_product": {p: v["pct"] for p, v in bp.items()}})
    for f in ["Area", "Gender", "NCCS"]:
        for l in ORD[f]:
            g = B[B[f] == l]; t["split"].append({"segment": f, "level": l, "responses": len(g), "people": int(g.Resp_ID_DP.nunique()), **{k: prop(g, g[k]) for k in PUB71}})
    u, r, m, fe, a, c = (B[B.Area == "Urban"], B[B.Area == "Rural"], B[B.Gender == "Male"], B[B.Gender == "Female"], B[B.NCCS == "A"], B[B.NCCS == "C/D/E"])
    t["diffs"] = {n: {k: diff(x, x[k], y, y[k]) for k in PUB71} for n, x, y in [("Rural minus urban", r, u), ("Female minus male", fe, m), ("NCCS C/D/E minus A", c, a)]}
    R["task7_barriers"] = t

# ================================================================== TASK 8
def task8():
    X = L[L.Q10.str.contains("15,001") & ~L.Q10.str.contains("1,15,001")]
    nar = X.Q14.str.match("Artisan|Skilled|Petty"); bro = nar | X.Q14.str.match("Self|Businessmen/Industrialist with no|Shop Owner|Trader /")
    small = X.SELECTED_CLASS.str.startswith("Small Town"); rural = X.Area == "Rural"; mh = X.SELECTED_STATE == "MAHARASHTRA"; fem = X.Gender == "Female"
    rows = []
    for on, o in [("Skilled worker, artisan or petty trader", nar), ("Same plus own-account business, shop or self-employed professional", bro)]:
        for gn, g in [("Town under 2 lakh or rural", small | rural), ("Town under 2 lakh", small), ("Rural", rural), ("Town under 2 lakh or rural, woman respondent", (small | rural) & fem),
                      ("Maharashtra, town under 2 lakh or rural", (small | rural) & mh), ("Maharashtra, all areas", mh)]:
            q = X[o & g]; a = q[q.aware == 1]; r = {"occupation": on, "place": gn, "n": len(q), "n_aware": len(a)}
            if len(q) >= 100: r["aware"], r["investor"] = prop(q, q.aware), prop(q, q.inv)
            if len(a) >= 100: r["aware_not_investing"] = prop(a, 1 - a.inv)
            rows.append(r)
    R["task8_case_household"] = {"cells": rows}

# ================================================================== CHARTS
import matplotlib; matplotlib.use("Agg")
import matplotlib.pyplot as plt
import networkx as nx
BL, OR, INK, MUT, GRID = "#2a78d6", "#eb6834", "#191919", "#666666", "#e4e4e4"
plt.rcParams.update({"font.family": ["Helvetica", "Arial", "DejaVu Sans"], "font.size": 10, "text.color": INK, "axes.labelcolor": MUT, "xtick.color": MUT,
                     "ytick.color": INK, "axes.edgecolor": GRID, "axes.spines.top": False, "axes.spines.right": False, "axes.spines.left": False,
                     "figure.facecolor": "white", "ytick.major.size": 0, "xtick.major.size": 0})
def finish(fig, ax, title, src, name, grid=True):
    if grid: ax.grid(axis="x", color=GRID, lw=.7); ax.set_axisbelow(True)
    fig.text(0.02, 0.985, title, ha="left", va="top", fontsize=12.5, fontweight="bold")
    fig.text(0.02, 0.012, src, ha="left", va="bottom", fontsize=7.5, color=MUT, linespacing=1.35)
    fig.savefig(CH / name, dpi=300, facecolor="white"); plt.close(fig)

def chart_gap():
    t = R["task1_conversion_gap"]; rows = [("All households", {**t["overall"]})]
    for f, lab in [("Area", ""), ("NCCS", "NCCS "), ("Education", ""), ("Income", "Rs "), ("Gender", "")]:
        rows.append(None)
        for s in t["segments"]:
            if s["segment"] == f and s["level"] != "Not disclosed":
                l = s["level"]; l = {"Male": "Male respondent", "Female": "Female respondent"}.get(l, l if f != "Income" else ("Up to Rs 10,000" if l.startswith("Up") else "Above Rs 1,00,000" if l.startswith("Ab") else "Rs " + l))
                rows.append((lab + l if f == "NCCS" else l, s))
    fig, ax = plt.subplots(figsize=(6.5, 7.4)); y = 0; ys, ls = [], []
    for r in rows:
        if r is None: y -= .55; continue
        l, s = r; a, i = s["aware"]["pct"], s["investor"]["pct"]
        ax.plot([i, a], [y, y], color="#cfcfcf", lw=2.2, zorder=1, solid_capstyle="round")
        ax.scatter([i], [y], s=46, color=BL, zorder=3, edgecolor="white", lw=1); ax.scatter([a], [y], s=46, color=OR, zorder=3, edgecolor="white", lw=1)
        ax.text(112, y, f"{s['aware_not_investing']['pct']:.0f}%", ha="center", va="center", fontsize=10, fontweight="bold" if l == "All households" else None)
        ys.append(y); ls.append(l); y -= 1
    ax.set_yticks(ys, ls); ax.set_xlim(0, 119); ax.set_xticks(range(0, 101, 20), [f"{v}%" for v in range(0, 101, 20)]); ax.set_ylim(y + .3, .7)
    ax.scatter([], [], s=46, color=BL, label="Invests"); ax.scatter([], [], s=46, color=OR, label="Aware of a securities product")
    ax.legend(loc="lower left", bbox_to_anchor=(0, 1.0), ncol=2, frameon=False, fontsize=9, handletextpad=.2, columnspacing=1.2, borderaxespad=0)
    ax.text(112, .85, "Aware but\nnot investing", ha="center", va="bottom", fontsize=8.5, color=MUT)
    fig.subplots_adjust(left=.27, right=.98, top=.9, bottom=.105)
    finish(fig, ax, "Most aware households do not invest, in nearly every group",
           "Right column: share of aware households that do not invest. Income is monthly household income (undisclosed not shown).\nSource: SEBI Investor Survey 2025 microdata, listing sample, n = 91,950, weighted; authors' analysis.", "1_conversion_gap.png")

def chart_ame():
    t = R["task2_who_converts"]; hd = {"Income": "Household income (vs up to Rs 10,000)", "NCCS": "Socio-economic class (vs NCCS C/D/E)", "Education": "Respondent's education (vs up to 10th)",
          "Area": "Area (vs rural)", "Gender": "Respondent's gender (vs male)", "Generation": "Generation (vs Gen Z)", "Risk": "Risk preference (vs capital preservation)"}
    fig, ax = plt.subplots(figsize=(6.5, 8)); y = 0; ys, ls, last = [], [], None
    for r in t["ame"]:
        if r["var"] != last:
            y -= .35 if last else 0; ax.text(-.62, y, hd[r["var"]], transform=ax.get_yaxis_transform(), fontsize=9, color=MUT, va="center"); y -= 1; last = r["var"]
        sig = r["lo"] > 0 or r["hi"] < 0
        ax.plot([r["lo"], r["hi"]], [y, y], color=BL, lw=2, solid_capstyle="round"); ax.scatter([r["ame_pp"]], [y], s=44, color=BL if sig else "white", edgecolor=BL, lw=1.5, zorder=3)
        ax.text(37.8, y, sg(r["ame_pp"]), va="center", ha="right", fontsize=9)
        ys.append(y); ls.append(("Rs " if r["var"] == "Income" and r["level"][0].isdigit() else "") + r["level"].replace("Above 1", "Above Rs 1")); y -= 1
    ax.axvline(0, color="#8a8a8a", lw=1); ax.set_yticks(ys, ls); ax.set_xlim(-8, 38); ax.set_ylim(y + .4, .7); ax.set_xticks(range(-5, 31, 5))
    ax.set_xlabel("Percentage-point difference in chance of investing", fontsize=9); fig.subplots_adjust(left=.39, right=.98, top=.95, bottom=.135)
    finish(fig, ax, "Among aware households, class and income mark who invests",
           f"Average marginal effects from a weighted logit; lines are 95% CIs clustered by town/village; hollow = CI includes zero.\nAssociations, not causes. Source: SEBI Investor Survey 2025 microdata, aware listing households, n = {t['model']['n']:,}; authors' analysis.", "2_marginal_effects.png")

def chart_barriers():
    t = R["task7_barriers"]; u, r = [s for s in t["split"] if s["segment"] == "Area"]; ks = list(GRP); fig, ax = plt.subplots(figsize=(6.5, 3.9)); h = .34
    for i, k in enumerate(ks):
        for s, c, o in [(u, BL, h / 2 + .02), (r, OR, -h / 2 - .02)]:
            ax.barh(-i + o, s[k]["pct"], height=h, color=c, label={"Urban": "Urban", "Rural": "Rural"}[s["level"]] if i == 0 else None); ax.text(s[k]["pct"] + 1, -i + o, f"{s[k]['pct']:.0f}%", va="center", fontsize=9.5)
    ax.set_yticks([-i for i in range(4)], ["Complexity and\ninformation gaps", "Risk and return\nconcerns", "Trust and\ntransparency", "Cost"]); ax.set_xlim(0, 90); ax.set_xticks([]); ax.spines["bottom"].set_visible(False)
    ax.legend(frameon=False, loc="lower left", bbox_to_anchor=(0, 1.0), ncol=2, fontsize=9.5, borderaxespad=0, handlelength=1.2); fig.subplots_adjust(left=.22, right=.98, top=.84, bottom=.15)
    finish(fig, ax, "Urban and rural non-investors name similar barriers",
           f"Share of responses naming at least one reason in the group; each person picked three reasons per product.\nSource: SEBI Investor Survey 2025 microdata, aware non-investors, {t['responses']:,} responses from {t['people']:,} people, weighted; authors' analysis.", "3_barriers.png", grid=False)

def chart_sources():
    t = R["task4_sources"]; fig, ax = plt.subplots(figsize=(6.5, 4.6)); rows = t["fig9_1"]
    for i, r in enumerate(rows):
        ax.barh(-i, r["pooled"]["pct"], height=.66, color=OR if r["source"] in INF else BL); ax.text(r["pooled"]["pct"] + .8, -i, f"{r['pooled']['pct']:.0f}%", va="center", fontsize=9.5)
    ax.set_yticks([-i for i in range(len(rows))], [r["source"] for r in rows]); ax.set_xlim(0, 68); ax.set_xticks([]); ax.spines["bottom"].set_visible(False)
    ax.barh([0], [0], color=OR, label="Informal"); ax.barh([0], [0], color=BL, label="Professional, official, news, research, educational")
    ax.set_ylim(-9.6, .6); ax.legend(frameon=False, loc="lower left", bbox_to_anchor=(0, 1.0), ncol=2, fontsize=9, borderaxespad=0, handlelength=1.2); fig.subplots_adjust(left=.33, right=.98, top=.87, bottom=.12)
    finish(fig, ax, "Investors lean on friends and finfluencers for information",
           f"Usual sources; each investor picked three per product, answers pooled across six products.\nSource: SEBI Investor Survey 2025 microdata, {t['responses']:,} responses from {t['respondents']:,} investors, weighted; authors' analysis.", "4_sources.png", grid=False)

def chart_network():
    t = R["task5_network"]["MF/ETF"]; G = nx.Graph(); G.add_nodes_from(C10)
    for e in t["pairs"]:
        if e["obs_over_expected_both"] >= 1.1: G.add_edge(e["a"], e["b"], j=e["jaccard"])
    pos = {"Friends, family, colleagues": (0, 1), "Finfluencers": (0, -.75), "Online communities": (-.95, .1), "Financial news & blogs": (.75, 1.75)}
    ring = [k for k in C10 if k not in pos]
    for i, k in enumerate(ring): a = np.pi / 2 - 2 * np.pi * i / len(ring); pos[k] = (3.9 + 1.35 * np.cos(a), .35 + 1.35 * np.sin(a))
    fig, ax = plt.subplots(figsize=(6.5, 4.7))
    for a, b, e in G.edges(data=True): ax.plot(*zip(pos[a], pos[b]), color="#b5b5b5", lw=e["j"] * 19, zorder=1, solid_capstyle="round")
    wrap = {"Friends, family, colleagues": "Friends, family,\ncolleagues", "Online communities": "Online\ncommunities", "Financial news & blogs": "Financial news\n& blogs", "Financial professionals": "Financial\nprofessionals",
            "Analysis reports": "Analysis\nreports", "Educational resources": "Educational\nresources", "SEBI/NISM/exchange websites": "SEBI/NISM/\nexchange websites", "Company-run education": "Company-run\neducation", "Institution-run education": "Institution-run\neducation"}
    for k, (x, y) in pos.items():
        s = t["node_pct"][k]; ax.scatter([x], [y], s=s * 21, color=OR if k in INF else BL, edgecolor="white", lw=2, zorder=3); off = 4 + np.sqrt(s * 21) / 2
        side = {"Financial professionals": "t", "Financial news & blogs": "t", "Finfluencers": "b", "SEBI/NISM/exchange websites": "b", "Analysis reports": "r", "Educational resources": "r"}.get(k, "l")
        dx, dy, ha, va = {"t": (0, off, "center", "bottom"), "b": (0, -off, "center", "top"), "l": (-off, 0, "right", "center"), "r": (off, 0, "left", "center")}[side]
        ax.annotate(wrap.get(k, k), (x, y), xytext=(dx, dy), textcoords="offset points", ha=ha, va=va, fontsize=8.8, zorder=4)
        ax.text(x, y, f"{s:.0f}%", ha="center", va="center", fontsize=8, color="white", fontweight="bold", zorder=5)
    ax.scatter([], [], s=60, color=OR, label="Informal"); ax.scatter([], [], s=60, color=BL, label="Other"); ax.legend(frameon=False, loc="lower left", fontsize=9, handletextpad=.2, bbox_to_anchor=(0, -.02))
    ax.set_xlim(-2.2, 6.45); ax.set_ylim(-1.75, 2.5); ax.axis("off"); fig.subplots_adjust(left=.01, right=.99, top=.92, bottom=.14)
    finish(fig, ax, "Mutual fund investors' sources form two separate clusters",
           f"Network of source categories, not people. Circle = share choosing the source; link = pair chosen together at least 10% more often than\npopularity alone would give; thickness = weighted Jaccard. MF/ETF investors, n = {t['n']:,}, weighted.\nSource: SEBI Investor Survey 2025 microdata; authors' analysis.", "5_source_network.png", grid=False)

# ================================================================== RESULTS.MD
def md1():
    t = R["task1_conversion_gap"]; o = t["overall"]; g = {(s["segment"], s["level"]): s for s in t["segments"]}; p = lambda *k: f1(g[k]["aware_not_investing"]["pct"])
    rows = [["**All**", "All households", f"{o['aware']['n']:,}", ci(o["aware"]), ci(o["investor"]), ci(o["aware_not_investing"]), f"{o['aware_not_investing']['n']:,}"]]
    rows += [[s["segment"], s["level"], f"{s['n']:,}", ci(s["aware"]), ci(s["investor"]), ci(s["aware_not_investing"]), f"{s['n_aware']:,}"] for s in t["segments"]]
    return f"""## Task 1. Conversion gap by segment

**Finding.** {f1(o['aware_not_investing']['pct'])}% of aware households do not invest, and the share is above two-thirds in almost every group: it runs from {p('NCCS','A')}% in NCCS A to {p('NCCS','C/D/E')}% in NCCS C/D/E, and from {p('Area','Urban')}% in urban to {p('Area','Rural')}% in rural areas.

Percent (95% CI). n is unweighted.

{tab(['Segment', 'Group', 'n', 'Aware %', 'Investor %', '% of aware who do not invest', 'n aware'], rows)}

- **Variables:** aware = any of the seven securities products in `Q21A`; investor = `QFL`; weight `Weight_to_Sample`; `INT_TYPE == "Random"` only.
- **Reproduction check:** all {len(t['published_check'])} segment groups with a published figure match on awareness and penetration to within {t['max_abs_gap_vs_published']} points (report pp. 27-30, 38-39). Income is not published this way, so it has no check.
- **Education, gender, generation and occupation describe the respondent**, who is the most educated person in the household. Investing is measured for the household. Write "households where the respondent is a woman", not "women".
- Income is monthly **household** income (`Q10`). The Rs 1,00,000+ estimate has a very wide interval; do not quote it as a point figure.
- Occupation groups are ours, set to match the published ones; petty traders sit in Business / trade. "Other" is not published.
- The report calls people born before Gen X "Silver Gen"; the raw label is "Baby Boomers".
- CIs cluster on town or village. They ignore stratification and the calibration of the weights, so treat them as approximate."""

def md2():
    t = R["task2_who_converts"]; a = {(r["var"], r["level"]): r for r in t["ame"]}; s1 = {(r["var"], r["level"]): r for r in t["sens_drop_not_disclosed"]["ame"]}; s2 = {(r["var"], r["level"]): r for r in t["sens_without_nccs"]["ame"]}
    rows = [[r["var"], f"{r['level']} (vs {r['ref']})", aci(r), r["odds_ratio"], sg(s1[k]["ame_pp"]) if k in s1 else "-", sg(s2[k]["ame_pp"]) if k in s2 else "-"] for k, r in a.items()]
    return f"""## Task 2. Who converts, among aware households

**Finding.** With the other factors held constant, NCCS A is associated with a {aci(a['NCCS','A'])} point higher chance of investing than C/D/E, household income of Rs 50,001-1,00,000 with {aci(a['Income','50,001-1,00,000'])} points versus up to Rs 10,000, and a woman respondent with {aci(a['Gender','Female'])} points versus a man.

Average marginal effects in percentage points (95% CI). Base rate: {f1(t['base_rate']['pct'])}% of aware households invest.

{tab(['Factor', 'Level', 'AME, pp (95% CI)', 'Odds ratio', 'AME if undisclosed income dropped', 'AME without NCCS'], rows)}

- **Model:** weighted logit on aware listing households, n = {t['model']['n']:,}; McFadden R2 {t['model']['mcfadden_r2']:.3f}, AUC {t['model']['auc']:.3f}. Weight `Weight_to_Sample`.
- **Clusters:** `AOL_VAR_CENTRE` is filled for every row and usable for rural ones (village names). We used the town name for urban rows and state + village for rural rows, because a few village names recur across states: {t['clusters_urban']} urban + {t['clusters_rural']} rural = {t['model']['clusters']:,} clusters.
- **Undisclosed income:** kept as its own category ({t['n_not_disclosed']:,} aware households). Dropping them barely moves the other estimates (column 5).
- NCCS is built from the chief earner's education and household durables, so it overlaps with income and education. Without NCCS their effects are larger (last column). Do not read the table as "class matters more than income".
- Associations only. Risk preference and income may partly reflect having invested.
- The estimator was checked against statsmodels: coefficients are identical and standard errors agree to within {100*t['check_vs_statsmodels']['max_rel_se_diff']:.2f}%."""

def md3():
    t = R["task3_knowledge_trust"]; M_ = t["models"]; m4 = {(r["var"], r["level"]): r for r in M_["M4 all"]["ame"]}; keys = [k for k in m4 if k[0] in ("Knowledge", "SEBI named", "Well regulated", "Accessible")]
    one = {}
    for k in ["M1 + knowledge", "M2 + SEBI named", "M3 + market perceptions"]: one.update({(r["var"], r["level"]): r for r in M_[k]["ame"] if r["var"] not in BASE})
    rnd = {(r["var"], r["level"]): r for r in t["sens_random_recruits_only"]["ame"]}; fam = {(r["var"], r["level"]): r for r in t["sens_familiarity_and_inflation"]["ame"]}
    m0 = {(r["var"], r["level"]): r for r in M_["M0 household profile only"]["ame"]}
    cmp_ = [("NCCS", "A"), ("Income", "50,001-1,00,000"), ("Education", "Graduate"), ("Area", "Urban"), ("Gender", "Female")]
    return f"""## Task 3. Do knowledge and trust add anything?

**Finding.** Yes, modestly: naming SEBI as a market body is associated with a {aci(m4['SEBI named','Yes'])} point higher chance of investing, and agreeing that markets are well regulated ({aci(m4['Well regulated','Agree'])}) or accessible ({aci(m4['Accessible','Agree'])}) with a few points each, but household profile still does most of the sorting (AUC {M_['M0 household profile only']['auc']:.3f} without these factors, {M_['M4 all']['auc']:.3f} with them).

{tab(['Model', 'McFadden R2', 'AUC'], [[k, f"{v['mcfadden_r2']:.3f}", f"{v['auc']:.3f}"] for k, v in M_.items()])}

Average marginal effects, pp (95% CI):

{tab(['Factor', 'Added on its own to M0', 'All together (M4)', 'M4, random recruits only'], [[f"{k[0]}: {k[1]} (vs {m4[k]['ref']})", aci(one[k]), aci(m4[k]), aci(rnd[k])] for k in keys])}

How the household-profile effects move once these are added:

{tab(['Factor', 'M0', 'M4'], [[f"{k[0]}: {k[1]}", aci(m0[k]), aci(m4[k])] for k in cmp_])}

Raw shares among aware households:

{tab(['Item', 'Investors %', 'Aware non-investors %'], [[f"{r['var']}: {r['level']}", ci(r['investors']), ci(r['aware_noninvestors'])] for r in t['descriptives']])}

- **Sample:** main survey, aware households, n = {t['n_aware']:,} ({t['n_investors']:,} investors), weight `WeightMainM2`, clusters as in Task 2. All models include every Task 2 factor.
- **Direction is unknown.** Investing may itself raise knowledge, SEBI recognition and confidence in markets.
- **The "High knowledge" effect is really familiarity.** `Q13M` combines self-rated market familiarity (`Q11M`) with one inflation question (`Q12M`). Entered separately, familiarity is associated with {aci(fam['Familiarity','Familiar'])} points and a correct inflation answer with {aci(fam['Inflation item','Correct'])}. Investors naturally follow the market, so do not present this as "knowledge leads to investing".
- "Medium" knowledge means low familiarity plus a correct inflation answer, which is why it does not sit between Low and High.
- `Q1A` is a multi-select question, so "SEBI named" means SEBI was among the bodies chosen.
- The main survey holds more aware non-investors than the listing ({f1(t['aware_share_of_noninvestors_main']['pct'])}% of non-investors against {f1(t['aware_share_of_noninvestors_listing']['pct'])}%), so investors are {f1(t['investor_rate_among_aware']['pct'])}% of aware households here against {f1(R['task2_who_converts']['base_rate']['pct'])}% in the listing. Use Task 1 for rates and Task 2 for profile effects.
- **Small mismatch:** the report and brief give 21,184 investors and 32,173 non-investors in the main survey; `QFL` gives {int(M.inv.sum()):,} and {int((1-M.inv).sum()):,}. The 116 extra are `QFL` investors who were asked the non-investor questions. They carry {100*M.w[(M.inv==1)&~M.Resp_ID_DP.isin(Pp.index)].sum()/M.w[M.inv==1].sum():.1f}% of investor weight."""

def md4():
    t = R["task4_sources"]; prods = ["MF/ETF", "Stocks", "F&O", "REITs/InvITs", "Corporate bonds"]
    return f"""## Task 4. Information sources of investors

**Finding.** Fig 9.1 reproduces to within 1 point; {f1(t['at_least_one_informal_person']['pct'])}% of investors have at least one informal source among their usual sources, but only {f1(t['informal_only_person_level']['pct'])}% rely on informal sources alone.

{tab(['Source', 'Ours, pooled % (95% CI)', 'Published', *prods], [[r['source'], ci(r['pooled']), r['published'], *[f1(r['by_product'][p]['pct']) for p in prods]] for r in t['fig9_1']])}

{tab(['Share of investors (person level)', '% (95% CI)'], [['At least one informal source', ci(t['at_least_one_informal_person'])], ['At least two informal sources', ci(t['two_or_more_informal_person'])], ['**Only informal sources**', ci(t['informal_only_person_level'])], ['No SEBI/NISM/exchange website or institution-run programme', ci(t['no_official_person'])], ['None of those and no financial professional either', ci(t['no_professional_or_official_person'])]])}

Only informal sources, by group:

{tab(['Group', '% (95% CI)', 'n'], [[f"{r['segment']}: {r['level']}", ci(r), f"{r['n']:,}"] for r in t['informal_only_by_segment']])}

- **Questions:** `A3_D3` (MF/ETF), `SS_B3`, `FO_C3`, `REIT_INVIT_E3`, `GC_BONDS_F3`, `AIF_G3`; weight `WeightMainM2`.
- **Pooling for Fig 9.1:** {t['responses']:,} investor-by-product responses stacked and weighted. Weighting products by their unweighted base, as the report describes for its tables, gives the same figures to within 0.1.
- **Pooling for the person-level table:** {t['respondents']:,} investors; for the {t['answered_two_products']:,} who answered on two products we combined the sources from both. At response level, "only informal" is {ci(t['informal_only_response_level'])}.
- **Everyone picked exactly three sources, not "at most three"** ({t['picks_per_response'][3]:,} of {t['responses']:,} responses). So "only informal" means the person chose friends/family, finfluencers and online communities as all three. That makes it a strict test; always say "among their top three usual sources".
- If picks were unrelated apart from popularity, {f1(t['informal_only_expected_if_picks_unrelated'])}% of responses would be informal-only, against {f1(t['informal_only_response_level']['pct'])}% observed.
- Informal = friends/family/colleagues, finfluencers, online communities. News, research reports, educational resources, company-run programmes, professionals and official sources all count as not informal.
- AIF has n = 83, so it is in the pooled figures but not shown alone."""

def md5():
    t = R["task5_network"]; m = t["MF/ETF"]; st = {(r["a"], r["b"]): r for r in t["Stocks"]["pairs"]}; g = lambda a, b, d=m: next(r for r in d["pairs"] if {r["a"], r["b"]} == {a, b})
    links = [r for r in m["pairs"] if r["obs_over_expected_both"] >= 1.1]; soft = INF + ["Financial news & blogs"]
    cross = [r for r in links if (r["a"] in soft) != (r["b"] in soft)]; assert not cross
    fs, ff = g("SEBI/NISM/exchange websites", "Finfluencers"), g("Friends, family, colleagues", "Finfluencers"); oi = st["Online communities", "Institution-run education"]
    return f"""## Task 5. Source co-occurrence

**Finding.** Among MF/ETF investors, sources split into two clusters: friends, finfluencers, online communities and news are chosen together, and professionals, research, educational and official sources are chosen together, with no above-chance link (1.1 times or more) between the clusters.

MF/ETF module, n = {m['n']:,}. "Observed / expected" compares how often a pair is chosen with what popularity and the three-pick rule alone would give.

{tab(['Source A', 'Source B', 'Chosen together %', 'Weighted Jaccard', 'Observed / expected', 'Same, stocks module'], [[r['a'], r['b'], r['both_pct'], f"{r['jaccard']:.2f}", f"{r['obs_over_expected_both']:.2f}", f"{st[r['a'], r['b']]['obs_over_expected_both']:.2f}"] for r in m['pairs']])}

- **Strongest overlap:** friends/family with finfluencers, Jaccard {ff['jaccard']:.2f}. Finfluencers with SEBI/NISM/exchange websites: {fs['jaccard']:.2f}, or {fs['obs_over_expected_both']:.2f} times the expected rate.
- **This is a network of source categories, not of people.** It says nothing about who talks to whom.
- **Raw Jaccard follows popularity**, and picking exactly three forces sources to compete. That is why the chart draws only pairs at least 1.1 times expected (our cut-off), with thickness showing Jaccard.
- **Check in the stocks module** (n = {t['Stocks']['n']:,}): the ratios correlate at {t['corr_lift_MF_vs_Stocks']:.2f} with MF/ETF. One link does cross the clusters there: online communities with institution-run education ({oi['obs_over_expected_both']:.2f}). Say "largely separate" if you generalise beyond MF/ETF.
- The survey may have shown options in a fixed order, which could make neighbouring options look linked. We cannot test this.
- Chart: `charts/5_source_network.png`."""

def md6():
    t = R["task6_finfluencers"]; s, m = t["crosstab_stocks"], t["crosstab_mf"]; ap = {r["level"]: r for r in t["adjusted_mh"]["ame"]}; ai = {r["level"]: r for r in t["adjusted_infl"]["ame"]}
    return f"""## Task 6. Finfluencer credibility, reliance and knowledge

**Finding.** Investors who find finfluencers very credible rely on them most, but even among followers who call them "not credible at all", {f1(t['crosstab'][0]['any']['pct'])}% base at least some investments on their recommendations; knowledge does not differ detectably between investors with informal-only and other source profiles.

{tab(['Perceived credibility', 'Share of responses %', 'n', 'Some or most investments follow finfluencers %', 'Most investments %', 'Some or most: MF/ETF', 'Some or most: stocks'], [[r['credibility'], f1(t['credibility_dist'][r['credibility']]['pct']), f"{r['any']['n']:,}", ci(r['any']), ci(r['most']), ci(m[i]['any']), ci(s[i]['any'])] for i, r in enumerate(t['crosstab'])])}

- **Reproduction:** {f1(t['credible']['pct'])}% find them somewhat, mostly or very credible (published 93); {f1(t['rely_any']['pct'])}% base some or most investments on them (published 62).
- **The published "93% moderately to highly credible" is mostly lukewarm:** {f1(t['credibility_dist']['Somewhat credible']['pct'])}% said only "somewhat credible" and {f1(t['mostly_or_very']['pct'])}% said mostly or very.
- Mostly/very credible against somewhat credible: {aci(t['diff_any_high_vs_somewhat'], 'diff_pp')} points on some-or-most reliance and {aci(t['diff_most_high_vs_somewhat'], 'diff_pp')} on most. The link is weaker for stocks than for MF/ETF.
- **Base:** investors who named finfluencers as a usual source for that product, {t['responses']:,} responses from {t['people']:,} people, `WeightMainM2`. Not all investors, and not the public.
- **Questions:** credibility `A5_D5`, `SS_B5`, `FO_C5`, `REIT_INVIT_E5`, `GC_BONDS_F5`, `AIF_G5`; reliance is the matching item 6.

Knowledge by source profile (person level):

{tab(['Source profile', 'Share of investors %', 'n', 'Medium or high knowledge %', 'Correct on inflation question %'], [[r['profile'], ci(r['share']), f"{r['medium_high']['n']:,}", ci(r['medium_high']), ci(r['inflation_correct'])] for r in t['by_profile']])}

- Informal-only against everyone else: {aci(t['diff_informal_only_vs_rest'], 'diff_pp')} points on medium/high knowledge. Adjusted for the Task 2 factors and number of products, informal-only against mixed: {aci(ap['Informal only'])} on medium/high knowledge and {aci(ai['Informal only'])} on the inflation item. None is distinguishable from zero.
- Finfluencer users and non-users are also close: {ci(t['by_finfluencer_use'][0]['medium_high'])} against {ci(t['by_finfluencer_use'][1]['medium_high'])}.
- Overall, {f1(t['knowledge_overall_medium_high']['pct'])}% of investors have medium or high knowledge (published 35.5). The measure rests on one self-rating and one question, so it is a weak test of source quality."""

def md7():
    t = R["task7_barriers"]; o = t["overall"]; ks = [r["barrier"] for r in o]; D = t["diffs"]; ru, fm, ca = D["Rural minus urban"], D["Female minus male"], D["NCCS C/D/E minus A"]; gap = max(abs(r["pooled"]["pct"] - r["published"]) for r in o)
    return f"""## Task 7. Barriers among non-investors

**Finding.** Table 7.1 reproduces ({' / '.join(f1(r['pooled']['pct']) for r in o[:4])} against 74 / 73 / 51 / 26), and the broad barriers barely differ by area, gender or class; the clearest differences are in specific reasons, such as not knowing how to start ({aci(ru["Doesn't know how to start"], 'diff_pp')} points, rural against urban).

{tab(['Barrier', 'All % (95% CI)', 'Published', *[f"{s['level']}" for s in t['split']]], [[r['barrier'], ci(r['pooled']), r['published'], *[f1(s[r['barrier']]['pct']) for s in t['split']]] for r in o] + [['n responses', f"{t['responses']:,}", '44,746', *[f"{s['responses']:,}" for s in t['split']]], ['n people', f"{t['people']:,}", '', *[f"{s['people']:,}" for s in t['split']]]])}

(A, B and C/D/E are NCCS classes.) Differences in points (95% CI):

{tab(['Barrier', 'Rural minus urban', 'Woman minus man respondent', 'NCCS C/D/E minus A'], [[k, aci(ru[k], 'diff_pp'), aci(fm[k], 'diff_pp'), aci(ca[k], 'diff_pp')] for k in ks])}

- **Questions:** `AA2_DD2`, `SS_BB2`, `FO_CC2`, `RI_EE2`, `GC_FF2`, `AIF_GG2`; weight `WeightMainM2`; responses pooled across products. All nine rows are within {gap:.1f} points of the published figures, and the base matches exactly.
- **Only aware non-investors were asked.** Write "aware non-investors", not "non-investors" or "Indians".
- **These are shares of responses**, one per product a person answered on, and each response had exactly three picks. Someone who did not pick cost may still find cost a barrier.
- The first two groups contain four answer options each and the last two contain two or three, so part of the 74 / 73 / 51 / 26 ranking comes from how SEBI grouped the options. Fear of losing money is the most-cited of the single reasons in this table.
- Two small differences run against expectation: urban responses name cost more often than rural ones, and NCCS A names information overload more often than C/D/E. With 27 comparisons, treat intervals that only just exclude zero as noise.
- The base includes {t['n_qfl_investors_routed_here']} people whom `QFL` marks as investors but who were asked these questions (see Task 3); they were kept to match the published base."""

def md8():
    c = R["task8_case_household"]["cells"]; a = c[0]; b = next(r for r in c[6:] if r["place"].startswith("Maharashtra, town")); f = lambda r, k: ci(r[k]) if k in r else "suppressed (n < 100)"
    return f"""## Task 8. Case-household check (Sunita)

**Finding.** Among households like Sunita's (skilled worker, artisan or petty trader; household income Rs 15,001-20,000; town under 2 lakh or rural), {f1(a['aware']['pct'])}% are aware of a securities product and {f1(a['investor']['pct'])}% invest, so {f1(a['aware_not_investing']['pct'])}% of the aware ones do not (n = {a['n']:,}, {a['n_aware']} aware).

{tab(['Occupation', 'Place', 'n', 'n aware', 'Aware %', 'Investor %', '% of aware who do not invest'], [[r['occupation'], r['place'], f"{r['n']:,}", f"{r['n_aware']:,}", f(r, 'aware'), f(r, 'investor'), f(r, 'aware_not_investing')] for r in c])}

- **Source:** listing sample, `Weight_to_Sample`; `Q14`, `Q10`, `SELECTED_CLASS`, `SELECTED_STATE`.
- **Fix the case text:** the plan gives Rs 18,000 as Sunita's own earnings, but the survey band is total **household** income. This comparison only holds if Rs 18,000 is her household's income.
- **Maharashtra, small town or rural:** the narrow group has n = 99 and is suppressed. The wider occupation group has n = {b['n']} and wide intervals; use it as background only. "Maharashtra, all areas" includes Mumbai and Pune.
- Occupation is the respondent's, and the survey has no tailoring code. Sunita is fictional; these figures describe similar households, not her."""

# ================================================================== TASKS 9-10 (addendum)
M["contact"] = np.select([M.Q16M == "Police", M.Q16M == "My Broker", M.Q16M == "SEBI"], ["Police", "Broker", "SEBI"], "Other")
M["grm"] = (M.Q17M == "Yes").astype(int); M["rbi"] = M.Q1A.str.contains("RBI", regex=False).astype(int); M["sebi"] = M.Q1A.str.contains("SEBI", regex=False).astype(int)
M["fraud"] = M.Q20F.str.contains("Financial Frauds", regex=False).astype(int); M["lowk"] = (M.Q13M == "Low Knowledge").astype(int)
M["lowprot"] = M.lowk * (1 - M.sebi) * (1 - M.grm)
MEAS = {"Police first": lambda g: g.contact == "Police", "Broker first": lambda g: g.contact == "Broker", "SEBI first": lambda g: g.contact == "SEBI",
        "Aware of SEBI grievance mechanisms": lambda g: g.grm, "Names RBI": lambda g: g.rbi, "Names SEBI": lambda g: g.sebi,
        "Names RBI but not SEBI": lambda g: g.rbi * (1 - g.sebi), "Wants fraud/scam training": lambda g: g.fraud}
def task9():
    an = (M.inv == 0) & (M.aware == 1)
    G = {"All": M.inv >= 0, "Investors": M.inv == 1, "All non-investors": M.inv == 0, "Aware non-investors": an, "Unaware": M.aware == 0, "Urban": M.Area == "Urban",
         "Rural": M.Area == "Rural", "Low knowledge": M.Q13M == "Low Knowledge", "Medium knowledge": M.Q13M == "Medium Knowledge", "High knowledge": M.Q13M == "High Knowledge"}
    t = {"groups": {k: {"n": int(m.sum()), **{q: prop(M[m], f(M[m])) for q, f in MEAS.items()}} for k, m in G.items()}}
    pub = {"All": [62, 22, 14, 6, 73, 21, None, 59], "Investors": [43, 32, 24, 20, None, None, None, 60], "All non-investors": [64, 21, 13, 4, None, None, None, 59],
           "Urban": [56, 24, 17, 9] + [None] * 4, "Rural": [65, 20, 13, 3] + [None] * 4}
    t["published_check"] = [{"group": k, "measure": q, "ours": t["groups"][k][q]["pct"], "published": v} for k, l in pub.items() for q, v in zip(MEAS, l) if v is not None]
    t["max_abs_gap_vs_published"] = round(max(abs(x["ours"] - x["published"]) for x in t["published_check"]), 2)
    A = M[an]; parts = {"Low knowledge": A.lowk, "Does not name SEBI": 1 - A.sebi, "Unaware of grievance mechanisms": 1 - A.grm}
    t["low_protection"] = {"aware_noninvestors": prop(A, A.lowprot), "components": {k: prop(A, v) for k, v in parts.items()},
                           "without_knowledge_condition": prop(A, (1 - A.sebi) * (1 - A.grm)),
                           "urban": prop(g := A[A.Area == "Urban"], g.lowprot), "rural": prop(g := A[A.Area == "Rural"], g.lowprot),
                           "investors_for_comparison": prop(g := M[M.inv == 1], g.lowprot)}
    t["low_protection"]["rural_minus_urban"] = diff(a := A[A.Area == "Rural"], a.lowprot, b := A[A.Area == "Urban"], b.lowprot)
    R["task9_recourse"] = t

def task10():
    F = S_[S_.cred.notna()].copy(); F["any"] = F.rely.str.startswith("Yes").astype(int); F["most"] = F.rely.str.startswith("Yes, most").astype(int)
    P = F.groupby("Resp_ID_DP")[["any", "most"]].max().join(M.set_index("Resp_ID_DP")[["w", "cl", "lowk", "sebi", "grm"]])
    F["lowk"] = (F.Q13M == "Low Knowledge").astype(int); rel, non = P[P["any"] == 1], P[P["any"] == 0]
    R["task10_finfluencer_low_knowledge"] = {
        "followers": len(P), "rely_any": prop(P, P["any"]), "rely_most": prop(P, P.most), "low_knowledge": prop(P, P.lowk),
        "rely_any_and_low": prop(P, P["any"] * P.lowk), "rely_most_and_low": prop(P, P.most * P.lowk), "rely_any_and_low_response_level": prop(F, F["any"] * F.lowk),
        "low_among_reliers": prop(rel, rel.lowk), "low_among_non_reliers": prop(non, non.lowk), "diff_low_reliers_vs_not": diff(rel, rel.lowk, non, non.lowk)}

def chart_recourse():
    t = R["task9_recourse"]["groups"]; gs = [("Investors", "#0e3d7e"), ("Aware non-investors", BL), ("Unaware", "#84b9f3")]; ms = ["Police first", "Broker first", "SEBI first", "Aware of SEBI grievance mechanisms"]
    fig, ax = plt.subplots(figsize=(6.5, 4.5)); h = .25; pos = [0, -1, -2, -3.35]
    for y, q in zip(pos, ms):
        for j, (g, c) in enumerate(gs):
            v = t[g][q]["pct"]; yy = y + (1 - j) * (h + .02); ax.barh(yy, v, height=h, color=c, label=g if y == 0 else None); ax.text(v + .8, yy, f"{v:.0f}%", va="center", fontsize=9)
    ax.axhline(-2.68, color=GRID, lw=1); ax.set_yticks(pos, ["Police", "Broker", "SEBI", "Knows of SEBI's\ngrievance channels"]); ax.set_xlim(0, 80); ax.set_ylim(-3.85, .5); ax.set_xticks([]); ax.spines["bottom"].set_visible(False)
    ax.legend(frameon=False, loc="lower left", bbox_to_anchor=(0, 1.0), ncol=3, fontsize=9, borderaxespad=0, handlelength=1.2, columnspacing=1.2); fig.subplots_adjust(left=.22, right=.98, top=.85, bottom=.13)
    finish(fig, ax, "The police, not SEBI, are the first stop for a grievance",
           f"Top three rows: whom they would approach first. Unaware = knows no securities product. n = {t['Investors']['n']:,} / {t['Aware non-investors']['n']:,} / {t['Unaware']['n']:,}.\nSource: SEBI Investor Survey 2025 microdata, main survey, weighted; authors' analysis.", "6_recourse.png", grid=False)

def md9():
    t = R["task9_recourse"]; g = t["groups"]; l = t["low_protection"]; ks = [k for k in g]
    return f"""## Task 9. Grievance recourse and protection

**Finding.** {f1(g['All']['Police first']['pct'])}% would take a grievance to the police first and {f1(g['All']['SEBI first']['pct'])}% to SEBI, and only {f1(g['All']['Aware of SEBI grievance mechanisms']['pct'])}% know of SEBI's grievance mechanisms ({f1(g['Aware non-investors']['Aware of SEBI grievance mechanisms']['pct'])}% of aware non-investors).

{tab(['Group', 'n', *MEAS], [[k, f"{g[k]['n']:,}", *[ci(g[k][q]) for q in MEAS]] for k in ks])}

**Low-protection group (our own definition).** {ci(l['aware_noninvestors'])}% of aware non-investors have low knowledge AND do not name SEBI AND are unaware of its grievance mechanisms (n = {l['aware_noninvestors']['n']:,}).

{tab(['Among aware non-investors', '% (95% CI)'], [[k, ci(v)] for k, v in l['components'].items()] + [['**All three: low-protection group**', ci(l['aware_noninvestors'])], ['Urban', ci(l['urban'])], ['Rural', ci(l['rural'])], ['Last two conditions only, ignoring knowledge', ci(l['without_knowledge_condition'])], ['Same three conditions among investors, for comparison', ci(l['investors_for_comparison'])]])}

- **The survey does not measure scam victimisation.** The low-protection group is a gap in knowledge and recourse, not a count of victims or a probability of being scammed. No scam-reduction percentage can be derived from this data.
- **Reproduction:** all {len(t['published_check'])} published figures checked (Tables 12.1 and 12.2, Figs 11.4 and 13.4) match to within {t['max_abs_gap_vs_published']} points.
- **Questions:** `Q16M` (one answer: whom would you approach **first** "in case of any grievances"), `Q17M`, `Q1A`, `Q20F` (multi-select), `Q13M`; weight `WeightMainM2`; n = {g['All']['n']:,}.
- `Q16M` does not mention fraud. Going to the police about a crime is reasonable; the finding is that SEBI's own channel is little known, not that people are wrong.
- `Q1A` asks which bodies regulate **or operate** the securities market. RBI does regulate parts of it, so "names RBI but not SEBI" shows a missed regulator, not a wrong answer.
- "Unaware" means aware of none of the seven securities products. All groups were asked these questions.
- Rural minus urban for the low-protection group: {aci(l['rural_minus_urban'], 'diff_pp')} points. Low knowledge rests on one self-rating and one inflation question (Task 3).
- Chart: `charts/6_recourse.png`."""

def md10():
    t = R["task10_finfluencer_low_knowledge"]
    return f"""## Task 10. Following finfluencers with low knowledge

**Finding.** {f1(t['rely_any_and_low']['pct'])}% of investors who follow finfluencers both base some or most investments on their recommendations and have low knowledge (n = {t['followers']:,} followers).

{tab(['Among investors who follow finfluencers', '% (95% CI)'], [['Base some or most investments on them', ci(t['rely_any'])], ['Base most investments on them', ci(t['rely_most'])], ['Low knowledge', ci(t['low_knowledge'])], ['**Some or most, and low knowledge**', ci(t['rely_any_and_low'])], ['Most, and low knowledge', ci(t['rely_most_and_low'])]])}

- **Low knowledge is common either way:** {ci(t['low_among_reliers'])} among those who act on finfluencers and {ci(t['low_among_non_reliers'])} among followers who do not, a difference of {aci(t['diff_low_reliers_vs_not'], 'diff_pp')} points. The combined figure describes a group to reach; it does not show that finfluencers attract or create low knowledge.
- **Person level:** someone who follows finfluencers for two products counts as acting on them if they do so for either. Per response the combined figure is {ci(t['rely_any_and_low_response_level'])}.
- "Follow" means they named finfluencers among their top three usual sources. Questions as in Task 6, plus `Q13M`; weight `WeightMainM2`."""

def head():
    a, b, c, e, g, q, z = (R[k] for k in ["task1_conversion_gap", "task2_who_converts", "task4_sources", "task7_barriers", "task8_case_household", "task9_recourse", "task10_finfluencer_low_knowledge"]); o = a["overall"]; s = {r["level"]: r["aware_not_investing"] for r in a["segments"]}; m = {(r["var"], r["level"]): r for r in b["ame"]}; S1 = g["cells"][0]
    return f"""# SEBI Investor Survey 2025: microdata results

Weighted estimates from respondent-level data. Brackets are 95% CIs clustered by town or village. n is always unweighted. Everything here is an association, not a cause. All ten tasks are complete; every published figure we checked reproduces to within 1 point.

## Safe to headline

1. **{f1(o['aware_not_investing']['pct'])}% of aware households do not invest** ({ci(o['aware_not_investing'])}): {f1(o['aware']['pct'])}% are aware of a securities product and {f1(o['investor']['pct'])}% invest. n = {o['aware']['n']:,} households.
2. **The gap is wider in rural areas: {f1(s['Rural']['pct'])}% of aware rural households do not invest, against {f1(s['Urban']['pct'])}% of urban ones.** n = {s['Rural']['n']:,} and {s['Urban']['n']:,} aware households.
3. **Among aware households with otherwise similar profiles, NCCS A households are {m['NCCS','A']['ame_pp']:.0f} points more likely to invest than NCCS C/D/E** ({m['NCCS','A']['lo']:.1f} to {m['NCCS','A']['hi']:.1f}). n = {b['model']['n']:,}.
4. **{c['at_least_one_informal_person']['pct']:.0f}% of investors name friends/family, finfluencers or online communities among their top three usual sources; {c['no_official_person']['pct']:.0f}% name no official source** (SEBI/NISM/exchange website or institution-run programme). n = {c['respondents']:,} investors.
5. **Aware non-investors point to complexity ({e['overall'][0]['pooled']['pct']:.0f}%) and risk ({e['overall'][1]['pooled']['pct']:.0f}%) far more than cost ({e['overall'][3]['pooled']['pct']:.0f}%), in urban and rural areas alike.** n = {e['responses']:,} responses from {e['people']:,} people.
6. **{q['groups']['All']['Police first']['pct']:.0f}% would take a grievance to the police first and {q['groups']['All']['SEBI first']['pct']:.0f}% to SEBI; only {q['groups']['All']['Aware of SEBI grievance mechanisms']['pct']:.0f}% know of SEBI's grievance mechanisms.** n = {q['groups']['All']['n']:,}.

**Usable with its label attached:**

- **Low-protection group:** {f1(q['low_protection']['aware_noninvestors']['pct'])}% of aware non-investors have low knowledge, do not name SEBI and do not know its grievance mechanisms. Say "our own definition"; it does not count scam victims (Task 9).
- **Finfluencer followers:** {f1(z['rely_any_and_low']['pct'])}% act on finfluencer recommendations and have low knowledge (Task 10).
- **Households like Sunita's:** {f1(S1['aware']['pct'])}% are aware and {f1(S1['investor']['pct'])}% invest, n = {S1['n']:,}. Applies only if Rs 18,000 is her *household* income (Task 8).

## Do not use

- **Any 2015 against 2025 change.** The 2025 report (p. 12) calls the comparison methodologically inappropriate.
- **"Most investors rely only on informal sources."** Only {f1(c['informal_only_person_level']['pct'])}% do (Task 4).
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

"""

if __name__ == "__main__":
    for i, (fn, charts) in enumerate([(task1, [chart_gap]), (task2, [chart_ame]), (task3, []), (task4, [chart_sources]), (task5, [chart_network]), (task6, []), (task7, [chart_barriers]), (task8, []), (task9, [chart_recourse]), (task10, [])], 1):
        fn(); [c() for c in charts]; SEC[i] = globals()[f"md{i}"](); save(); print("task", i, "done", flush=True)
    HEAD = head(); save()
