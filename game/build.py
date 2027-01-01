#!/usr/bin/env python3
"""Joins src/ and lib/ into one offline file: Faceoff.html
The scripts are translated for old browsers (Android 8, iOS 12, Chrome 109 on Windows 8) with esbuild:
  cd tools && npm install"""
import base64, pathlib, re, subprocess
R=pathlib.Path(__file__).parent; rd=lambda p:(R/p).read_text(encoding='utf-8'); ES=str(R/'tools/node_modules/.bin/esbuild')
def es(text,loader,*a):
    r=subprocess.run([ES,'--loader='+loader,'--charset=utf8','--log-level=error',*a],input=text,capture_output=True,text=True,encoding='utf-8')
    if r.returncode: raise SystemExit(r.stderr[:3000])
    return r.stdout
def js(p): return es(rd(p),'js','--target=es2017','--supported:destructuring=true','--minify-whitespace')
def split(v):
    out,d,c=[],0,''
    for ch in v:
        d+=(ch=='(')-(ch==')')
        if ch==',' and d==0: out.append(c);c=''
        else: c+=ch
    return out+[c]
def css_old(s):
    """a plain value in front of every clamp(), min(), max() and dvh, and margins where a flex row has no gap"""
    fn=re.compile(r'(?<![\w-])(clamp|min|max)\(((?:[^()]|\((?:[^()]|\([^()]*\))*\))*)\)')
    def plain(m):
        a=[x.strip() for x in split(m[2])]
        return {'clamp':a[1] if len(a)>1 else a[0],'max':a[0],'min':next((x for x in a if 'px' in x),a[0])}[m[1]]
    def decl(m):
        p,v=m[1],m[2]
        if 'dvh' in v: return f'{p}:{v.replace("dvh","vh")};{p}:{v}'
        if not fn.search(v): return m[0]
        w=re.fullmatch(r'min\(([^,()]+),([^,()]+)\)',v.strip())
        if w and p in('width','height'): return f'{p}:{w[1]};max-{p}:{w[2]};{p}:{v}'
        return f'{p}:{fn.sub(plain,v)};{p}:{v}'
    s=re.sub(r'(?<=[{;])\s*([a-z-]+):([^;{}]+)',decl,s)
    extra=[]
    for sel,body in re.findall(r'([^{}]+)\{([^{}]*)\}',s):
        g=re.search(r'(?<![-\w])gap:([^;]+)',body)
        if 'display:flex' not in body or not g or '@' in sel: continue
        v=g[1].split(); row,col=v[0],v[-1]; L=[x.strip() for x in sel.split(',')]
        if 'flex-direction:column' in body: r='{margin-top:%s}'%row; k='>*+*'
        elif 'flex-wrap:wrap' in body: r='{margin:calc(%s/2) calc(%s/2)}'%(row,col); k='>*'
        else: r='{margin-left:%s}'%col; k='>*+*'
        extra.append(','.join('.nogap '+x+k for x in L)+r)
    return s+'\n'+'\n'.join(extra)+'\n.nogap .cur>*{margin:0 8px 0 0}.nogap .cur>:last-child{margin:0 0 0 8px}.nogap .center>.card.row{margin:0}\n'
font=lambda n,w,s,f:"@font-face{font-family:'%s';font-weight:%d;font-style:%s;src:url(data:font/woff2;base64,%s) format('woff2')}\n"%(n,w,s,base64.b64encode((R/'lib'/f).read_bytes()).decode())
css=font('Barlow',500,'normal','barlow-latin-500-normal.woff2')+font('Barlow',700,'normal','barlow-latin-700-normal.woff2')+font('Barlow Condensed',800,'italic','barlow-condensed-latin-800-italic.woff2')+es(css_old(rd('src/style.css')),'css','--target=chrome61,safari12')
files=['lib/three.min.js','lib/peerjs.min.js']+['src/%s.js'%n for n in 'old data devmesh kenney audio models emotes weapons skins festive more crates fresh maps arenas places thumbs engine fire real moves view reloads acts rare modes game net hud ui pages pages2 direct main'.split()]
theme='const THEME_LEN=%s,THEME_MP3="%s";'%(rd('assets/theme.len').strip(),base64.b64encode((R/'assets/theme.mp3').read_bytes()).decode())
code='<script>%s</script>\n'%theme+'\n'.join('<script>\n%s\n</script>'%js(f).replace('</script','<\\/script') for f in files)
ver=re.search(r"\bVERSION='([\d.]+)'",rd('src/data.js'))[1]
out=rd('src/page.html').replace('/*BOOT*/',rd('src/boot.js').strip().replace('/*VERSION*/',ver)).replace('/*CSS*/',css).replace('<!--JS-->',code).replace('/*JSQR*/',rd('lib/jsqr.min.js'))
(R/'Faceoff.html').write_text(out,encoding='utf-8'); print('Faceoff.html',len(out)//1024,'KB')
