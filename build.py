#!/usr/bin/env python3
"""Собирает words.js из data/*.txt (формат: word|ru|hy|example|level) и grammar.js из data/grammar*.js + placement.js."""
import glob, os, re, json
D=os.path.dirname(os.path.abspath(__file__))
LV={'A1','A2','B1','B2','C1'}
seen,rows,bad=set(),[],0
for f in sorted(glob.glob(D+'/data/*.txt')):
    for l in open(f,encoding='utf-8'):
        p=[x.strip() for x in l.strip().split('|')]
        if len(p)!=5 or not all(p[:3]) or p[4] not in LV or '`' in l or '${' in l: bad+=l.strip()!=''; continue
        k=p[0].lower()
        if k in seen: continue
        seen.add(k); rows.append('|'.join(p))
open(D+'/words.js','w',encoding='utf-8').write('window.WORDS=`\n'+'\n'.join(rows)+'\n`;\n')
cnt={l:sum(r.endswith('|'+l) for r in rows) for l in sorted(LV)}
print('words:',len(rows),cnt,'skipped bad lines:',bad)
parts=[open(f,encoding='utf-8').read() for f in sorted(glob.glob(D+'/data/*.js'))]
open(D+'/grammar.js','w',encoding='utf-8').write('\n'.join(parts)+'\nwindow.GRAMMAR=[...(window.GRAMMAR1||[]),...(window.GRAMMAR2||[])];\n')
print('grammar files:',len(parts))

# версия кэша service worker = хэш содержимого
import hashlib
h=hashlib.md5(b''.join(open(D+'/'+f,'rb').read() for f in ['index.html','words.js','grammar.js','manifest.json'])).hexdigest()[:10]
sw=open(D+'/sw.js',encoding='utf-8').read()
sw=re.sub(r"const V = '[^']*';", "const V = 'lexi-"+h+"';", sw)
open(D+'/sw.js','w',encoding='utf-8').write(sw)
print('sw cache:',h)
