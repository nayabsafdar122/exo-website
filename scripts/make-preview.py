"""Make a Next.js static export work from any sub-path (e.g. an artifact host)."""
import os, re, sys
OUT = sys.argv[1]

SHIM = r"""<script>(function(){
var P=document.currentScript.getAttribute('data-p');
var root=new URL(P,location.href);
window.TURBOPACK_CHUNK_BASE_PATH=P+'nx/';
window.__EXO_ROOT=root.href;
function toFile(href){
  if(!href||href.charAt(0)!=='/'||href.indexOf('//')===0)return null;
  var m=href.match(/^([^?#]*)([?#].*)?$/);var path=m[1].replace(/^\//,''),rest=m[2]||'';
  if(/\.[a-z0-9]+$/i.test(path))return new URL(path,root).href+rest;
  if(path&&path.slice(-1)!=='/')path+='/';
  return new URL(path+'index.html',root).href+rest;
}
window.__exoToFile=toFile;
document.addEventListener('click',function(e){
  if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  var a=e.target.closest&&e.target.closest('a[href]');if(!a||a.target==='_blank')return;
  var raw=a.getAttribute('data-href')||a.getAttribute('href');
  var dest=toFile(raw);
  if(!dest){ if(raw&&raw.indexOf('index.html')>-1){e.stopPropagation();e.preventDefault();location.href=new URL(raw,location.href).href;} return; }
  e.preventDefault();e.stopPropagation();location.href=dest;
},true);
})();</script>"""

def fix(path, depth):
    p = "./" if depth == 0 else "../" * depth
    s = open(path, encoding="utf-8").read()
    # asset URLs in attributes
    s = re.sub(r'(src|href)="/_next/', lambda m: f'{m.group(1)}="{p}nx/', s)
    s = s.replace('href="/icon.svg', f'href="{p}icon.svg')
    # chunk URLs inside the inline RSC payload (escaped and unescaped quotes)
    s = s.replace('"/_next/', '"' + p + 'nx/')
    # internal page links -> real files (keep original in data-href)
    def link(m):
        h = m.group(1)
        if h.startswith("//") or h.startswith("/_next/"):
            return m.group(0)
        mm = re.match(r'^([^?#]*)([?#].*)?$', h)
        path_, rest = mm.group(1).lstrip("/"), mm.group(2) or ""
        if re.search(r"\.[a-z0-9]+$", path_, re.I):
            target = p + path_
        else:
            if path_ and not path_.endswith("/"):
                path_ += "/"
            target = p + path_ + "index.html"
        return f'href="{target}{rest}" data-href="{h}"'
    s = re.sub(r'href="(/[^"]*)"', link, s)
    s = s.replace("<head>", "<head>" + SHIM.replace("document.currentScript.getAttribute('data-p')", f"'{p}'"), 1)
    open(path, "w", encoding="utf-8").write(s)

for dirpath, _, files in os.walk(OUT):
    for f in files:
        if f.endswith(".html"):
            rel = os.path.relpath(os.path.join(dirpath, f), OUT)
            depth = rel.count(os.sep)
            fix(os.path.join(dirpath, f), depth)
print("done")
