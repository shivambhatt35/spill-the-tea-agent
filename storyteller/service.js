const MAX=80000;
function json(d,status=200){return new Response(JSON.stringify(d),{status,headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store"}})}
function strip(x){return String(x||"").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&apos;|&#39;/g,"'").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim()}
async function readPublic(url,accept="application/json"){
 const r=await fetch(url,{headers:{"Accept":accept,"User-Agent":"SpillTheTea/1.0"},redirect:"error",signal:AbortSignal.timeout(18000)});
 if(!r.ok)throw Error("That source didn't open ("+r.status+"). Try another public link or paste its text.");
 if(Number(r.headers.get("content-length")||0)>1000000)throw Error("This source is too large; paste an excerpt.");
 const reader=r.body?.getReader();let parts=[],size=0;if(reader){while(true){const x=await reader.read();if(x.done)break;size+=x.value.length;if(size>1000000){await reader.cancel();throw Error("Source too large; paste an excerpt.");}parts.push(x.value)}const buf=new Uint8Array(size);let off=0;for(const p of parts){buf.set(p,off);off+=p.length}return new TextDecoder().decode(buf)}return await r.text();
}
async function inspectLink(raw){
 const input=raw.trim();let addr=/^agent1[a-z0-9]{25,100}$/.test(input)?input:null;
 if(!addr){
  let u;try{u=new URL(input)}catch{throw Error("Paste a valid HTTPS public link or an Agentverse address.")}
  if(u.protocol!=="https:"||u.username||u.password||u.port)throw Error("Only public HTTPS links are supported.");
  if(u.hostname==="github.com"){
    let p=u.pathname.split("/").filter(Boolean);if(p.length<2||!p.slice(0,2).every(x=>/^[A-Za-z0-9_.-]+$/.test(x)&&x!=="."&&x!==".."))throw Error("Paste the public repository link.");
    const repo=p[0]+"/"+p[1].replace(/\.git$/,"");
    let raw=await readPublic("https://api.github.com/repos/"+repo+"/readme","application/vnd.github.raw+json");
    if(raw.trim().startsWith("{")){try{const data=JSON.parse(raw);if(data.content&&data.encoding==="base64"){raw=new TextDecoder().decode(Uint8Array.from(atob(data.content.replace(/\s/g,"")),c=>c.charCodeAt(0)))}}catch{}}
    return {title:repo.split("/")[1],source:"GitHub README · https://github.com/"+repo,text:raw,kind:"project"};
  }
  if(u.hostname==="arxiv.org"||u.hostname==="www.arxiv.org"){
    const m=u.pathname.match(/^\/(?:abs|pdf)\/([A-Za-z0-9.\/-]+?)(?:\.pdf)?$/);if(!m||m[1].includes(".."))throw Error("Paste a valid arXiv paper link.");
    const raw=await readPublic("https://export.arxiv.org/api/query?id_list="+encodeURIComponent(m[1]),"application/atom+xml");const e=raw.match(/<entry>[\s\S]*?<\/entry>/)?.[0]||"";
    const title=strip(e.match(/<title[^>]*>([\s\S]*?)<\/title>/)?.[1]);const text=strip(e.match(/<summary[^>]*>([\s\S]*?)<\/summary>/)?.[1]);if(!title||!text)throw Error("No paper abstract was found.");
    return {title,source:"arXiv abstract · https://arxiv.org/abs/"+m[1],text,kind:"paper"};
  }
  if(u.hostname==="agentverse.ai")addr=u.pathname.match(/\/(agent1[a-z0-9]{25,100})(?:\/|$)/)?.[1];
 }
 if(addr){const d=JSON.parse(await readPublic("https://agentverse.ai/v2/agents/"+addr));const p=d.profile||{};return {title:d.name||"Agent profile",source:"Agentverse public profile · "+addr,text:[p.description,p.readme,d.status?"Reported status: "+d.status:""].filter(Boolean).join("\n"),kind:"agent"}}
 throw Error("This link type isn't supported yet. Paste the source text, or use GitHub, arXiv or Agentverse.");
}
function cleanup(text){
return String(text).slice(0,MAX).replace(/```[\s\S]*?```/g," ").replace(/!\[[^\]]*\]\([^)]*\)/g," ").replace(/\[([^\]]+)\]\([^)]*\)/g,"$1").replace(/<[^>]+>/g," ").replace(/https?:\/\/\S+/g," ").replace(/[#*_>`]/g,"").replace(/\|/g," ").trim()
}
function storyFor(d,tone){
const text=cleanup(d.text);if(text.length<25)throw Error("The source has too little readable text. Paste a fuller description.");
let items=text.split(/\n+|(?<=[.!?])\s+/).map(s=>s.replace(/^[\s\-–\d.)]+/,"").replace(/\s+/g," ").trim()).filter(s=>s.length>=35&&s.length<=480&&!/^(pip install|export |git clone|python |cd |curl |npm |import |license|copyright)/i.test(s));
if(items.length<2)items=text.match(/.{35,160}(?:\s|$)/g)||[text.slice(0,180)];
items=[...new Set(items)];const select=items.slice(0,5);
const style=tone==="mystery"?["Something curious is hiding in this source. Let's follow the clues.","First, the clue that sets everything in motion:","But the next clue is where the plot gets interesting:","What does it all mean? Here's the evidence we actually have:","The case is not closed."]:tone==="witty"?["Alright, let me tell you what is going ON.","Let's start with the setup, because the source says:","And here's the part that caught my attention:","Now, the receipts:","But before we get too carried away,"]:["Oh. My. God. Grab your tea, because this one has a story.","Babe, the setup is already interesting. From the source:","Wait. It gets better. Here's another detail from the same source:","And here's where we check the receipts:","Now hold up, because we are NOT confusing the pitch with proven results."];
const t=String(d.title||"Your source").slice(0,130);
const excerpt=s=>s.length>220?s.slice(0,217).replace(/\s+\S*$/,"")+"…":s;
let story=[style[0]+" Today's source? "+t+". I'm going to tell you what the material actually says, with a little drama along the way.",style[1]+" “"+excerpt(select[0]||text)+"”"];
if(select[1])story.push(style[2]+" “"+excerpt(select[1])+"”");
if(select[2])story.push(style[3]+" “"+excerpt(select[2])+"”");
if(select[3])story.push("And one more thing that deserves a closer look: “"+excerpt(select[3])+"”");
story.push(style[4]+" "+(d.kind==="paper"?"This is the paper abstract, not a full review of every result or limitation.":d.kind==="project"?"The README describes the project; it doesn't independently prove every capability works.":d.kind==="agent"?"This is the public profile, not an independent test or a look at private agent activity.":"This is based on the material you shared, not independently verified claims.")+" And THAT is the tea.");
return {title:"The tea on "+t,source:d.source,mode:"Source-based story · extracted details, not independent verification",story};
}
export {inspectLink,storyFor};
export default {async fetch(request,env){
 const url=new URL(request.url);
 if(url.pathname==="/"&&request.method==="GET")return new Response(PAGE,{headers:{"Content-Type":"text/html; charset=utf-8"}});
 if(url.pathname==="/api/story"&&request.method==="POST"){
  try{const raw=await request.text();if(raw.length>1050000)throw Error("Text too long.");const d=JSON.parse(raw);let source;if(typeof d.url==="string"&&d.url.trim()){source=await inspectLink(d.url)}else if(typeof d.text==="string"){source={title:String(d.title||"Your uploaded source"),source:"Provided text or file",text:d.text,kind:"text"}}else throw Error("Paste a link or source text.");
  return json(storyFor(source,d.tone));}catch(err){return json({error:err.message||"Couldn't retrieve that source. Paste text instead."},400)}
 }
 return new Response("Not found",{status:404});
}};
