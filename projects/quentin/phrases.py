import json
W=json.load(open('words.json'))['words']
n=len(W)
def isend(w): return w['word'][-1:] in '.?!'
def iscomma(w): return w['word'][-1:] in ',;:'
# initial split points
b=[0]
for i in range(1,n):
    gap=W[i]['start']-W[i-1]['end']
    if gap>=0.25 or isend(W[i-1]): b.append(i)
def span(a,z): return W[z-1]['end']-W[a]['start']
ph=[(b[i],b[i+1] if i+1<len(b) else n) for i in range(len(b))]
# split long
def split(a,z):
    if span(a,z)<=4.6 or z-a<4: return [(a,z)]
    best=None;bs=-1
    for i in range(a+2,z-1):
        if span(a,i)<1.2 or span(i,z)<1.2: continue
        sc=(W[i]['start']-W[i-1]['end'])+(0.3 if iscomma(W[i-1]) else 0)+(0.15 if W[i-1]['word'].lower() in('and','but','then') else 0)-abs(span(a,i)-span(i,z))*0.02
        if sc>bs: bs=sc;best=i
    if best is None: return [(a,z)]
    return split(a,best)+split(best,z)
out=[]
for a,z in ph: out+=split(a,z)
# merge short
res=[]
for a,z in out:
    if res and span(a,z)<1.4 and span(res[-1][0],z)<=5.2: res[-1]=(res[-1][0],z)
    else: res.append((a,z))
# merge leading short
if len(res)>1 and span(*res[0])<1.4: res[1]=(res[0][0],res[1][1]);res.pop(0)
json.dump(res,open('phrases.json','w'))
print(len(res),'phrases, avg',sum(span(a,z) for a,z in res)/len(res))
for k,(a,z) in enumerate(res):
    print(f"{k}|{a}|{W[a]['start']:.1f}|{span(a,z):.1f}| "+' '.join(w['word'] for w in W[a:z]))
