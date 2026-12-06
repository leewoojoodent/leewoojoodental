(() => {
"use strict";
const copy={"ko":{"button":"관련 블로그 글 보기","close":"글 목록 닫기","empty":"등록된 한국어 관련 글이 아직 없습니다.","loading":"글 목록을 불러오는 중입니다.","error":"글 목록을 불러오지 못했습니다. 다시 눌러 시도해 주세요.","list":"관련 블로그 게시물"},"en":{"button":"View related blog articles","close":"Close article list","empty":"No English articles have been added for this topic yet.","loading":"Loading articles…","error":"Unable to load articles. Close and reopen to try again.","list":"Related blog articles"},"zh":{"button":"查看相关博客文章","close":"收起文章列表","empty":"本主题暂未收录中文博客文章。","loading":"正在加载文章…","error":"无法加载文章，请关闭后重试。","list":"相关博客文章"}};
const lang=document.documentElement.lang.toLowerCase().startsWith("zh")?"zh":document.documentElement.lang==="ko"?"ko":"en";
const t=copy[lang];let pending;
const norm=s=>String(s).normalize("NFKC").replace(/^#/,"").replace(/[\s_-]/g,"").toLowerCase();
function getCatalog(){if(!pending)pending=fetch("/blog-catalog.json",{cache:"no-cache",credentials:"same-origin"}).then(r=>{if(!r.ok)throw Error("catalog");return r.json()}).catch(e=>{pending=null;throw e});return pending;}
function matches(p,key,defs){const aliases=new Set((defs[key]?.[lang]||[]).map(norm));return p.language===lang&&(Array.isArray(p.tags)&&p.tags.some(tag=>aliases.has(norm(tag)))||Array.isArray(p.editorialCategories)&&p.editorialCategories.includes(key));}
function message(panel,txt){const el=document.createElement("p");el.textContent=txt;el.className="text-sm leading-6 text-neutral-600";panel.replaceChildren(el);}
document.querySelectorAll("button[data-blog-category]").forEach(btn=>{
const panel=document.getElementById(btn.getAttribute("aria-controls"));if(!panel)return;
btn.addEventListener("click",async()=>{
const open=btn.getAttribute("aria-expanded")!=="true";
btn.setAttribute("aria-expanded",String(open));btn.textContent=open?t.close:t.button;panel.hidden=!open;
if(!open)return;
message(panel,t.loading);
try{
const data=await getCatalog();
if(btn.getAttribute("aria-expanded")!=="true")return;
const seen=new Set();
const posts=data.posts.filter(p=>typeof p.title==="string"&&p.title.trim()&&typeof p.url==="string"&&/^https:\/\/(?:m\.)?blog\.naver\.com\/leewjdent\/\d+$/.test(p.url)&&matches(p,btn.dataset.blogCategory,data.categories)&&!seen.has(p.url)&&seen.add(p.url)).sort((a,b)=>String(b.publishedAt||"").localeCompare(String(a.publishedAt||""))||b.url.localeCompare(a.url));
if(!posts.length){message(panel,t.empty);return;}
const ul=document.createElement("ul");ul.className="space-y-3";ul.setAttribute("aria-label",t.list);
for(const p of posts){const li=document.createElement("li");const a=document.createElement("a");a.href=p.url;a.textContent=p.title;a.className="block text-sm leading-6 font-medium text-[#203e38] underline decoration-[#a8c7b9] underline-offset-4 hover:decoration-[#203e38]";li.append(a);ul.append(li);}
panel.replaceChildren(ul);
}catch(e){if(btn.getAttribute("aria-expanded")==="true")message(panel,t.error);}
});
});
})();