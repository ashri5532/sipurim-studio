# python3 tools/mk_tl.py <ep>  ; reads episodes/<ep>/tl.json {lines:[[text,start]], vodur, tl:[[scene,start]], end}
import json,sys
ep=sys.argv[1];c=json.load(open(f'episodes/{ep}/tl.json'))
L=c['lines'];CH=[]
for i,(txt,s) in enumerate(L):
    e=L[i+1][1]-0.08 if i+1<len(L) else c['vodur']
    CH.append([txt,round(s,2),round(e,2)])
cap_end=c.get('cap_end',c['vodur']+0.2)
open(f'episodes/{ep}/timeline.js','w').write('const OFF=0.3;\nconst TL='+json.dumps(c['tl'],ensure_ascii=False)+';\nconst END='+str(c['end'])+';\nconst CH='+json.dumps(CH,ensure_ascii=False)+';\nconst CAP_END='+str(cap_end)+';\n')
src=open('engine/common_ep.js').read()+'\n'+open(f'episodes/{ep}/src.js').read()
open(f'episodes/{ep}/scenes.js','w').write(src)
print('ok',ep,len(CH))
