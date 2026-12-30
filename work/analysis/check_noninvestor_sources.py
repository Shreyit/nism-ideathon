import pandas as pd, numpy as np
p='/Users/shreyitsinha/Downloads/nism-ideathon/work/data/resp25.csv'
h=pd.read_csv(p,nrows=0).columns
src=[c for c in h if c.startswith('Q4_Q5_NONInv_Filt') and c.endswith('.Q4M')]
d=pd.read_csv(p,usecols=['QFL','Q21A','WeightMainM2']+src,skiprows=[1],low_memory=False)
d=d[pd.to_numeric(d.WeightMainM2,errors='coerce').notna()].copy(); d['w']=d.WeightMainM2.astype(float)
print(len(d)); print(d.QFL.value_counts(dropna=False).to_dict())
sec={'{_3}':'F&O','{_4}':'Stocks','{_5}':'Gold ETF','{_7}':'REIT','{_11}':'Corp bonds','{_17}':'PMS','{_1_2}':'MF/ETF'}
use=[c for c in src if any('['+k+']' in c for k in sec)]
print(len(use),use)
opts=pd.concat([d[c].dropna().astype(str) for c in use]); print(opts.str.split(r'[;|]').explode().str.strip().value_counts().head(20))
n=d[d[use].notna().any(axis=1)]; print('with answers',len(n),n.QFL.value_counts().to_dict())
n=n[n.QFL=='NON-INVESTOR']
o=pd.concat([n[c].dropna().astype(str) for c in use]).str.split(r',(?=[A-Z])').explode().str.strip().str[:60].value_counts(); print(o.head(22))
t=n[use].astype(object).where(n[use].notna(),'').astype(str).agg(' || '.join,axis=1).str.lower()
for name,pat in {'informal':r'friends, family|financial influencers|online investment communit','official':r'official','friends':'friends, family','finfl':'financial influencers','online':'online investment communit','none':'none of the above'}.items():
    m=t.str.contains(pat); print(name, round(100*np.average(m,weights=n.w),1), 'unw', round(100*m.mean(),1))
