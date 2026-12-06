(()=>{"use strict";
const lang=document.documentElement.lang.toLowerCase().startsWith("zh")?"zh":document.documentElement.lang.toLowerCase().startsWith("ko")?"ko":"en";
const panels=[...document.querySelectorAll("[data-related-blog]")];if(!panels.length)return;
const norm=s=>String(s).normalize("NFKC").replace(/^#/,"").replace(/[\s_-]/g,"").toLowerCase();
const match=(p,key,categories)=>{const aliases=new Set((categories[key]?.[lang]||[]).map(norm));return p.language===lang&&((Array.isArray(p.tags)&&p.tags.some(tag=>aliases.has(norm(tag))))||(Array.isArray(p.editorialCategories)&&p.editorialCategories.includes(key)));};
fetch("/blog-catalog.json",{cache:"no-cache",credentials:"same-origin"}).then(r=>{if(!r.ok)throw Error("catalog");return r.json()}).then(data=>{
if(!Array.isArray(data.posts)||!data.categories)throw Error("catalog");
for(const panel of panels){const seen=new Set();const posts=data.posts.filter(p=>p&&typeof p.title==="string"&&p.title.trim()&&typeof p.url==="string"&&/^https:\/\/(?:m\.)?blog\.naver\.com\/leewjdent\/\d+$/.test(p.url)&&match(p,panel.dataset.relatedBlog,data.categories)).sort((a,b)=>String(b.publishedAt||"").localeCompare(String(a.publishedAt||""))||b.url.localeCompare(a.url));const frag=document.createDocumentFragment();
for(const post of posts){const key=post.url.replace("://m.","://");if(seen.has(key))continue;seen.add(key);const p=document.createElement("p"),em=document.createElement("em"),a=document.createElement("a");a.href=post.url;a.hreflang=lang==="zh"?"zh-CN":lang;a.textContent=post.title;em.append("(",a,")");p.append(em);frag.append(p)}panel.replaceChildren(frag);}
}).catch(()=>{/* Preserve the verified links embedded in the original page. */});
})();