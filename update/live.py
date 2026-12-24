"""Current-season file for the mobile version: scores, schedule, standings, player stats and the league's newest videos.
usage: python3 live.py <site folder> [scores] [official]
  scores    skips the player stats, for quick runs on game nights
  official  also compares the standings with ecachockey.com and prints any difference (run once a day at most)
Sources: College Hockey, Inc. (collegehockeyinc.com) composite schedules and national stats; ecachockey.com standings;
the ECAC Hockey YouTube channel. League points are worked out from the results.
Writes data/live.json and img/v/*.jpg only when every check passes; otherwise it exits 1 and the last good file stays."""
import sys,re,json,html,os,time,datetime,unicodedata,collections
import urllib.request as U
from concurrent.futures import ThreadPoolExecutor
from zoneinfo import ZoneInfo
SITE=sys.argv[1];QUICK='scores' in sys.argv[2:];ET=ZoneInfo('America/New_York');NOWT=datetime.datetime.now(ET);SEASON=''
CHI='https://www.collegehockeyinc.com/';CH='UCjUTtbKNR2Gf2GziiKf74TQ'
MEM=range(1,13);MON={m:i+1 for i,m in enumerate('January February March April May June July August September October November December'.split())}
home=json.load(open(f'{SITE}/data/home.json'));NAME={s[0]:s[1] for s in home['schools']};BYN={v:k for k,v in NAME.items()};SEASON=home['now'];YY=SEASON[-2:]
# their spellings, ours
ALIAS={'Rensselaer':'RPI','Boston Univ.':'Boston University','UConn':'Connecticut','UMass':'Massachusetts','UMass Lowell':'Mass.-Lowell','LIU':'Long Island','Minnesota Duluth':'Minnesota-Duluth'}
team=lambda n:ALIAS.get(n,n)
def die(*a):print('PROBLEM:',*a,'\nNothing written.');sys.exit(1)
def get(u,big=0,raw=False):
    for k in range(3):
        try:
            b=U.urlopen(U.Request(u,headers={'User-Agent':'Mozilla/5.0 (compatible; hockey-history-updater)','Accept-Language':'en'}),timeout=40).read()
            if len(b)>=big:time.sleep(.25);return b if raw else b.decode('utf8','replace')
        except Exception as e:err=e
        time.sleep(2+3*k)
    raise RuntimeError(u)
norm=lambda s:re.sub(r'[^a-z0-9 ]','',''.join(c for c in unicodedata.normalize('NFKD',s or '') if not unicodedata.combining(c)).lower()).strip()
clean=lambda s:re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>',' ',s))).strip()
try:old=json.load(open(f'{SITE}/data/live.json'))
except Exception:old={}

# ---------- schedules
def when(t):
    m=re.match(r'(\d+):(\d\d) (\w+)$',t)
    if not m:return ''
    h=int(m[1]);h=h if h in(10,11) else h%12+12
    if m[3] not in('ET','CT','MT','PT','AT'):return f'{(h-1)%12+1}:{m[2]} '+('PM' if h>11 else 'AM')+' local'
    h+={'ET':0,'CT':1,'MT':2,'PT':3,'AT':4}[m[3]]
    return f'{(h-1)%12+1}:{m[2]} '+('PM' if 11<h<24 else 'AM')+' ET'
G={'M':[],'W':[]};listed={(g[0],g[1],g[5],g[6]) for g in home['next']}
def load(us):
    try:
        with ThreadPoolExecutor(3) as ex:return list(ex.map(lambda u:get(CHI+u,20000),us))
    except RuntimeError as e:die('could not load',e)
for p,t in zip('MW',load([f'men/compnatfull{YY}.php',f'women/compnatfull{YY}.php'])):
    day=sec='';seen=set()
    for r in re.findall(r'<tr.*?(?=<tr|</table>)',t,re.S):
        c=[clean(x) for x in re.findall(r'<t[dh][^>]*>(.*?)(?=<t[dh]|</tr>|$)',r,re.S)];k=[x for x in c if x]
        if len(k)==1:
            m=re.match(r'\w+day, (\w+) (\d+), (\d{4})$',k[0])
            if m:day='%s-%02d-%02d'%(m[3],MON[m[1]],int(m[2]));sec=''
            else:sec=k[0]
            continue
        if len(c)<8 or c[2] not in('at','vs.'):continue
        an,hn=team(c[0]),team(c[3]);a,h=BYN.get(an,0),BYN.get(hn,0)
        if a not in MEM and h not in MEM:continue
        if not day or not sec:die('a game without a date or heading',p,c)
        x,y=c[1],c[4];done=x.isdigit() and y.isdigit()
        if not done and (x or y):die('cannot read a score',p,day,c)
        kind='c' if sec=='ECAC' else 'ex' if sec.startswith('Exhibition') else 'p' if sec.startswith('ECAC Tournament') else 'nc'
        w=ot=None
        if done:
            x,y=int(x),int(y);w=(y>x)-(y<x);ot='OT' if c[5] else ''
            so=re.match(r'(.+?) wins shootout',c[-1])
            if so and w==0:
                ot='SO';q=team(so[1]);w=1 if q==hn else -1 if q==an else 0
                if not w:print('shootout winner not recognised:',p,day,an,hn,c[-1])
        neu=c[2]=='vs.'
        g=[day,next((when(z) for z in c[6:] if when(z)),''),h,a,hn,an,int(neu),kind,y if done else None,x if done else None,ot or '',w if done else None]
        if neu and (p,day,an,hn) in listed:g[2:6]=[a,h,an,hn];g[8],g[9]=g[9],g[8];g[11]=None if w is None else -w   # same order as the archive's schedule
        if (day,an,hn) in seen:continue
        seen.add((day,an,hn));G[p].append(g)
    n={s:sum(s in g[2:4] for g in G[p]) for s in MEM}
    if min(n.values())<15:die('short schedule',p,n)
    d0=sum(g[11] is not None for g in old.get('games',{}).get(p,[])) if old.get('season')==SEASON else 0
    if sum(g[11] is not None for g in G[p])<d0-2:die('results have gone missing',p,d0)
    G[p].sort(key=lambda g:(g[0],g[4]))
# ---------- standings: men 3-2-1-0 with a shootout win worth 2; women 3-2-1-0 with ties worth 1.5
ST={}
for p in 'MW':
    R={s:dict(pts=0,gp=0,c=[0,0,0],a=[0,0,0]) for s in MEM}
    for d,t,h,a,hn,an,neu,k,hs,as_,ot,w in G[p]:
        if w is None or k=='ex':continue
        for s,v in((h,w),(a,-w)):
            if s not in MEM:continue
            so=ot=='SO';i=2 if so or v==0 else 0 if v>0 else 1;R[s]['a'][i]+=1
            if k=='c':
                R[s]['c'][i]+=1;R[s]['gp']+=1
                R[s]['pts']+=1.5 if v==0 or (so and p=='W') else (2 if ot else 3) if v>0 else (1 if ot else 0)
    ST[p]=[[s,R[s]['gp'],R[s]['pts'],*R[s]['c'],*R[s]['a']] for s in sorted(MEM,key=lambda s:(-R[s]['pts'],-R[s]['c'][0],NAME[s]))]
# ---------- player stats
LD=old.get('lead')
if not QUICK or not LD:
    find=json.load(open(f'{SITE}/data/find.json'));ids=collections.defaultdict(list)
    for i,p,s,n,f,l,v in find:
        if l>=int(SEASON[:4]):ids[p,s,norm(n)].append(i)
    LD={'M':{'sk':[],'g':[]},'W':{'sk':[],'g':[]}};miss=[]
    urls=[f'conferences/national/natplayer{YY}.php',f'conferences/national/natgoalie{YY}.php',f'women/national/natplayer{YY}.php',f'women/national/natgoalie{YY}.php']
    for (p,kind),t in zip((('M','sk'),('M','g'),('W','sk'),('W','g')),load(urls)):
        R=[[clean(c) for c in re.findall(r'<t[dh][^>]*>(.*?)(?=<t[dh]|</tr>|$)',r,re.S)] for r in re.findall(r'<tr.*?(?=<tr|</table>)',t,re.S)]
        hd=next((r for r in R if 'GP' in r and 'Team' in r),None)
        if not hd:die('stats page has changed',p,kind)
        ix={h:i for i,h in enumerate(hd)};num=lambda r,h:float(r[ix[h]].replace(',','')) if re.match(r'^[+-]?[\d.,]+$',r[ix[h]]) else 0;had=set()
        for r in R[R.index(hd)+1:]:
            if len(r)<len(hd):continue
            s=BYN.get(team(r[ix['Team']]),0);n=r[ix['Name']]
            if s not in MEM or not n:continue
            i=ids.get((p,s,norm(n)),[]);pid=i[0] if len(i)==1 else 0;had.add(s)
            if not pid:miss.append(f'{p} {NAME[s]} {n}')
            if kind=='sk':LD[p]['sk'].append([pid,n,s]+[int(num(r,h)) for h in('GP','G','A','PTS')])
            else:
                m=r[ix['MIN']].replace(',','').split(':');LD[p]['g'].append([pid,n,s]+[int(num(r,h)) for h in('GP','W','L','T')]+[num(r,'GAA'),num(r,'SV%'),int(m[0] or 0)])
        if len(had)<12:die('stats page is missing schools',p,kind,sorted(had))
    print('players without a page in the archive:',len(miss),miss[:40])
    for p in 'MW':
        mins=collections.Counter();[mins.update({g[2]:g[9]}) for g in LD[p]['g']]
        LD[p]={'pts':sorted((x for x in LD[p]['sk'] if x[6]),key=lambda x:(-x[6],-x[4],x[3]))[:25],'g':sorted((x for x in LD[p]['sk'] if x[4]),key=lambda x:(-x[4],x[3]))[:25],'a':sorted((x for x in LD[p]['sk'] if x[5]),key=lambda x:(-x[5],x[3]))[:25],
          'w':sorted((x for x in LD[p]['g'] if x[4]),key=lambda x:(-x[4],x[7]))[:15],'gaa':sorted((x for x in LD[p]['g'] if x[9]*3>=mins[x[2]]),key=lambda x:x[7])[:15],'sv':sorted((x for x in LD[p]['g'] if x[9]*3>=mins[x[2]]),key=lambda x:-x[8])[:15]}
# ---------- videos: the newest 15 from the channel's feed, added to the ones already known
V={v['id']:v for v in old.get('vid',[])}
def seed(u):
    m=re.search(r'var ytInitialData = (\{.*?\});</script>',get(u));out=[]
    def walk(x):
        if isinstance(x,dict):
            if 'lockupViewModel' in x and str(x['lockupViewModel'].get('contentType','')).endswith('VIDEO'):l=x['lockupViewModel'];out.append((l['contentId'],l['metadata']['lockupMetadataViewModel']['title']['content']))
            if 'videoRenderer' in x:out.append((x['videoRenderer']['videoId'],''.join(z['text'] for z in x['videoRenderer']['title']['runs'])))
            for v in x.values():walk(v)
        elif isinstance(x,list):[walk(v) for v in x]
    walk(json.loads(m[1]) if m else {});return out
new=[]
try:
    if not V:
        for u in('/videos?hl=en','/search?query=hall+calls&hl=en'):new+=[(i,n,'') for i,n in seed('https://www.youtube.com/channel/'+CH+u) if u.startswith('/videos') or 'Hall Call' in n]
    f=get(f'https://www.youtube.com/feeds/videos.xml?channel_id={CH}')
    new+=[(re.search('<yt:videoId>([^<]+)',e)[1],html.unescape(re.search('<title>([^<]+)',e)[1]),re.search('<published>([^<]+)',e)[1]) for e in f.split('<entry>')[1:]]
except Exception as e:print('videos not refreshed:',e)
hof=[(h[0],norm(h[1]).split()) for h in home['hof']]
plain=lambda t:re.sub(r'#(\w+)',lambda z:'ECAC Hockey' if z[1].lower()=='ecachockey' else z[1],t)
for i,n,pub in new:
    v=V.setdefault(i,{'id':i});tt=re.sub(r'\s*\|?\s*#ECACHockey\s*$','',n.strip()).strip(' |');v['raw']=n
    if pub:v['pub']=datetime.datetime.fromisoformat(pub).astimezone(ET).date().isoformat()
    m=re.match(r"(.+?) (?:at|vs\.?) (.+?) \| NCAA (Men|Women).s Ice Hockey \| Highlights - (\w+) (\d+), (\d{4})",tt);m2=re.match(r"(.+?) (?:at|vs\.?) (.+?) \| NCAA (Men|Women).s Ice Hockey \| Highlights",tt)
    if m2:
        v.update(k='g',t=f'{m2[1]} at {m2[2]}',p=m2[3][0]);v['d']='%s-%02d-%02d'%(m[6],MON[m[4]],int(m[5])) if m and m[4] in MON else ''
        al=lambda x:{'alaska fairbanks':'alaska','boston u':'boston university','umass':'massachusetts','umass lowell':'masslowell','uconn':'connecticut','liu':'long island'}.get(norm(x),norm(x));A,B_=al(m2[1]),al(m2[2]);d0=v['d'] or v.get('pub','')
        # nearest game between the two in the two days up to the title date (titles are sometimes a day late), else the upload date
        c=[((datetime.date.fromisoformat(d0)-datetime.date.fromisoformat(g[0])).days,g) for g in G[v['p']] if d0 and g[11] is not None and {al(g[4]),al(g[5])}=={A,B_}];c=[x for x in c if 0<=x[0]<=2]
        if c:
            k,g=min(c,key=lambda x:x[0]);v['g']=[g[0],g[4],g[5]]
            if v['d'] and k:print('title date differs from the game:',n,'| played',g[0])
            v['d']=g[0]
    elif 'Hall Call' in n:
        w=norm(n.replace('-',' ')).split();h=next((h for h,q in hof if q[-1] in w),'');v.update(k='h',t=re.sub(r'^.*?Hall Calls\s*-\s*','',tt),h=h)
    elif 'Hall of Fame' in n:v.update(k='h',t=plain(tt),h=next((h for h,q in hof if q[-1] in norm(n.replace("'s",'')).split()),''))
    elif 'Players of the Week' in n:
        m=re.search(r"(Men|Women).s Players of the Week.*?(\w+ \d+, \d{4})?$",tt);v.update(k='w',t=(m[1] if m else '')+'’s Players of the Week'+(', '+m[2].rsplit(',',1)[0] if m and m[2] else ''),p=m[1][0] if m else '')
    else:v.update(k='o',t=plain(re.sub(r'\s*#ecachockey\s*$','',tt)))
seq=[i for i,_,p in new] ;pos={i:k for k,i in reversed(list(enumerate(dict.fromkeys(seq))))}
key=lambda v:v.get('pub') or v.get('d') or ''
vid=sorted((v for v in V.values() if v.get('t')),key=lambda v:(key(v)=='' ,'' if not key(v) else ''.join(chr(255-ord(c)) for c in key(v)),pos.get(v['id'],999)))
one={}
for v in vid:one.setdefault((v['k'],v['t'],v.get('d') if v['k']=='g' else ''),v)   # the same reel is sometimes posted twice
vid=list(one.values())
keep=[v for v in vid if v['k']=='h']+[v for v in vid if v['k']!='h'][:60];vid=[v for v in vid if v in keep]
os.makedirs(f'{SITE}/img/v',exist_ok=True)
for v in vid:
    f=f"{SITE}/img/v/{v['id']}.jpg"
    if not os.path.exists(f):
        try:open(f,'wb').write(get(f"https://i.ytimg.com/vi/{v['id']}/mqdefault.jpg",1500,True))
        except Exception:v['nothumb']=1
for f in os.listdir(f'{SITE}/img/v'):
    if f[:-4] not in {v['id'] for v in vid}:os.remove(f'{SITE}/img/v/{f}')
# ---------- the league's own standings page: report any difference, never copy it silently
if 'official' in sys.argv[2:]:
    for k,(p,path) in enumerate((('M','mhockey'),('W','whockey'))):
        if k:time.sleep(5)
        try:t=get('https://ecachockey.com/standings.aspx?path='+path,20000)
        except RuntimeError as e:print('OFFICIAL not checked:',e);continue
        O={}
        for r in re.findall(r'<tr.*?</tr>',re.search(r'<table.*?</table>',t,re.S)[0],re.S)[1:]:
            c=[clean(x) for x in re.findall(r'<td[^>]*>(.*?)</td>',r,re.S)]
            v=[x for x in c if re.match(r'\d+-\d+-\d+$',x)]   # league record first, overall last
            if len(v)>1:O[team(c[0])]=(float(c[3]),v[0],v[-1])
        for s,gp,pts,w,l,t_,W,L_,T_ in ST[p]:
            me=(float(pts),f'{w}-{l}-{t_}',f'{W}-{L_}-{T_}')
            if O.get(NAME[s])!=me:print('OFFICIAL differs:',p,NAME[s],'| results give',me,'| ecachockey.com',O.get(NAME[s]))
out={'at':NOWT.strftime('%Y-%m-%dT%H:%M'),'season':SEASON,'games':G,'stand':ST,'lead':LD,'lat':NOWT.date().isoformat() if not QUICK else old.get('lat',NOWT.date().isoformat()),'vid':[{k:x for k,x in v.items() if k not in('raw','nothumb')} for v in vid]}
core=lambda o:{k:v for k,v in o.items() if k not in('at','lat')}
if QUICK and old and json.loads(json.dumps(core(out)))==core(json.load(open(f'{SITE}/data/live.json'))):print('NO CHANGE');sys.exit(0)
tmp=f'{SITE}/data/live.tmp';open(tmp,'w',encoding='utf-8').write(json.dumps(out,ensure_ascii=False,separators=(',',':')));os.replace(tmp,f'{SITE}/data/live.json')
print('games',{p:(len(G[p]),sum(g[11] is not None for g in G[p])) for p in G},'videos',len(vid),collections.Counter(v['k'] for v in vid),'matched highlights',sum('g' in v for v in vid),'of',sum(v['k']=='g' for v in vid),'bytes',os.path.getsize(f'{SITE}/data/live.json'))
