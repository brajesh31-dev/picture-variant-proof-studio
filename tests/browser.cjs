const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),http=require("node:http");
const {chromium}=require("playwright");
const root=path.resolve(__dirname,"../site"),prefix="/picture-variant-proof-studio/";
const known=new Set(fs.readdirSync(root,{recursive:true}).filter(p=>fs.statSync(path.join(root,p)).isFile()));
const mime={".html":"text/html",".mjs":"text/javascript",".css":"text/css",".svg":"image/svg+xml"};
const server=http.createServer((req,res)=>{
  const u=new URL(req.url,"http://localhost");
  let file=u.pathname===prefix?"index.html":u.pathname.startsWith(prefix)?
    u.pathname.slice(prefix.length):"";
  const ok=known.has(file);if(!ok)file="404.html";
  res.writeHead(ok?200:404,{"Content-Type":mime[path.extname(file)]||"text/plain"});
  res.end(fs.readFileSync(path.join(root,file)));
});
async function journey(browser,url,width,motion){
  const ctx=await browser.newContext({viewport:{width,height:850},
    hasTouch:width<=390,reducedMotion:motion,deviceScaleFactor:1});
  const page=await ctx.newPage(),errors=[],outside=[];
  page.on("pageerror",e=>errors.push(e.message));
  await page.route("**/*",route=>{
    const req=route.request();
    if(req.url().startsWith(url)&&req.method()==="GET")return route.continue();
    outside.push(req.url());return route.abort();
  });
  const l=id=>page.locator("#"+id),eq=async(id,v)=>assert.equal(await l(id).textContent(),v);
  async function fit(){assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true)}
  for(const route of ["","work.html","method.html","studio.html","privacy.html"]){
    assert.equal((await page.goto(url+route)).status(),200);await fit();
    for(const image of await page.locator("main img").all()){
      await image.evaluate(e=>e.decode());assert.ok(await image.evaluate(e=>e.naturalWidth>0));
    }
  }
  async function verify(study,small,medium){
    const w=await page.evaluate(()=>innerWidth);
    const band=w>=medium+1?["wide",960,420]:w>=small+1?["middle",600,400]:["narrow",320,420];
    const file=study+"-"+band[0]+".svg";
    await page.waitForFunction(({file,band,w})=>{
      const e=document.getElementById("image");
      return e?.complete&&e.currentSrc.endsWith("/"+file)&&e.naturalWidth===band[1]&&e.naturalHeight===band[2]&&
        document.getElementById("match")?.textContent==="Native selection matches"&&
        document.getElementById("viewport")?.textContent===w+" CSS px"&&innerWidth===w&&
        document.getElementById("expected")?.textContent===file&&
        document.getElementById("actual")?.textContent===file&&
        document.getElementById("natural")?.textContent===band[1]+" × "+band[2]+" intrinsic px";
    },{file,band,w});
    await eq("viewport",w+" CSS px");await eq("expected",file);await eq("actual",file);
    await eq("natural",band[1]+" × "+band[2]+" intrinsic px");
    assert.equal(await l("small-source").getAttribute("media"),"(max-width: "+small+"px)");
    assert.equal(await l("medium-source").getAttribute("media"),"(max-width: "+medium+"px)");
    assert.equal(await l("small-source").getAttribute("srcset"),"art/"+study+"-narrow.svg");
    assert.equal(await l("medium-source").getAttribute("srcset"),"art/"+study+"-middle.svg");
    assert.equal(await l("image").getAttribute("src"),"art/"+study+"-wide.svg");
    const box=await l("image").boundingBox();assert.ok(box.width>0&&box.height>0);await fit();
  }
  await page.goto(url+"bench.html");await verify("orbit",480,840);
  await l("study").focus();await page.keyboard.press("End");
  await eq("status","Draft not applied");await verify("orbit",480,840);
  if(width<=390)await l("apply").tap();else await l("apply").click();
  await verify("steps",480,840);
  await l("small").selectOption("600");await l("medium").selectOption("1000");
  await l("apply").click();await verify("steps",600,1000);
  for(const w of [600,601,1000,1001]){
    await page.setViewportSize({width:w,height:850});await verify("steps",600,1000);
  }
  await l("undo").click();await verify("steps",480,840);
  await page.setViewportSize({width,height:850});await verify("steps",480,840);
  await l("reset").click();await verify("orbit",480,840);
  await page.goto(url+"work.html");await page.locator('a[href="bench.html?study=compact"]').click();
  await page.waitForURL(url+"bench.html?study=compact");await verify("orbit",400,700);
  assert.equal((await page.goto(url+"missing")).status(),404);await fit();
  assert.deepEqual(errors,[]);assert.deepEqual(outside,[]);await ctx.close();
}
(async()=>{
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,headless:true,
    args:["--no-sandbox"]});
  try{const url="http://127.0.0.1:"+server.address().port+prefix;
    for(const width of [320,390,768,1280])for(const motion of ["reduce","no-preference"])
      await journey(browser,url,width,motion);
    console.log("Eight native picture selection journeys passed");
  }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
