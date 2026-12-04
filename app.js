"use strict";(()=>{var y={quiz:{quizId:"parallel-career",version:"1.0.0",title:"平行宇宙中的幻想职业",theme:"parallel-atelier",dimensions:["creation","inquiry","guidance"],dimensionLabels:{creation:"创作实践",inquiry:"探索研究",guidance:"协作引导"},questions:[{id:"q01",prompt:"一个全新的虚构世界邀请你加入，你先想做什么？",options:[{id:"q01_o1",label:"设计一个能被人体验的新场景",weights:{creation:1,inquiry:.5,guidance:.5}},{id:"q01_o2",label:"研究它的规则和隐藏线索",weights:{creation:.5,inquiry:1,guidance:.5}},{id:"q01_o3",label:"带伙伴分工，一起把想法变成作品",weights:{creation:.5,inquiry:.5,guidance:0}},{id:"q01_o4",label:"先看看这个世界还缺少什么",weights:{creation:.5,inquiry:.5,guidance:.5}}]},{id:"q02",prompt:"面对一项没有标准答案的任务，你会？",options:[{id:"q02_o1",label:"搜集证据，找到问题从何而来",weights:{creation:.5,inquiry:.5,guidance:1}},{id:"q02_o2",label:"组织讨论，让不同想法都被听见",weights:{creation:0,inquiry:.5,guidance:.5}},{id:"q02_o3",label:"先定义目标，再选择合适的方法",weights:{creation:.5,inquiry:.5,guidance:.5}},{id:"q02_o4",label:"做一个原型，边试边改",weights:{creation:.5,inquiry:1,guidance:.5}}]},{id:"q03",prompt:"你更愿意把工作时间花在哪里？",options:[{id:"q03_o1",label:"帮助团队明确下一步并协作",weights:{creation:.5,inquiry:0,guidance:.5}},{id:"q03_o2",label:"在创意和验证之间来回切换",weights:{creation:.5,inquiry:.5,guidance:.5}},{id:"q03_o3",label:"搭建、绘制或编写新的东西",weights:{creation:1,inquiry:.5,guidance:.5}},{id:"q03_o4",label:"观察数据、资料或现象之间的联系",weights:{creation:.5,inquiry:.5,guidance:1}}]},{id:"q04",prompt:"一个陌生角色遇到难题，你会？",options:[{id:"q04_o1",label:"和伙伴一起尝试不同方案",weights:{creation:.5,inquiry:.5,guidance:.5}},{id:"q04_o2",label:"替它设计一个新工具或新路线",weights:{creation:1,inquiry:.5,guidance:.5}},{id:"q04_o3",label:"追查难题背后的原因",weights:{creation:.5,inquiry:1,guidance:.5}},{id:"q04_o4",label:"陪它梳理选择，找到可行动的一步",weights:{creation:.5,inquiry:.5,guidance:0}}]},{id:"q05",prompt:"如果收到一间空白工作室，你会？",options:[{id:"q05_o1",label:"马上布置材料，开始第一个作品",weights:{creation:.5,inquiry:1,guidance:.5}},{id:"q05_o2",label:"建一个资料角，逐渐研究主题",weights:{creation:.5,inquiry:.5,guidance:1}},{id:"q05_o3",label:"邀请不同角色来共同使用",weights:{creation:0,inquiry:.5,guidance:.5}},{id:"q05_o4",label:"先整理空间，让之后工作更顺手",weights:{creation:.5,inquiry:.5,guidance:.5}}]},{id:"q06",prompt:"哪种成果最让你有成就感？",options:[{id:"q06_o1",label:"发现一个之前没人注意的规律",weights:{creation:.5,inquiry:.5,guidance:1}},{id:"q06_o2",label:"看见团队因为合作而进步",weights:{creation:.5,inquiry:0,guidance:.5}},{id:"q06_o3",label:"让想法真正被使用、帮助到别人",weights:{creation:.5,inquiry:.5,guidance:.5}},{id:"q06_o4",label:"从无到有完成一个独特作品",weights:{creation:1,inquiry:.5,guidance:.5}}]},{id:"q07",prompt:"当项目方向改变时，你更倾向？",options:[{id:"q07_o1",label:"帮助团队适应，并保持沟通",weights:{creation:.5,inquiry:.5,guidance:0}},{id:"q07_o2",label:"快速做出下一版方案",weights:{creation:.5,inquiry:.5,guidance:.5}},{id:"q07_o3",label:"把新方向变成设计挑战",weights:{creation:1,inquiry:.5,guidance:.5}},{id:"q07_o4",label:"弄清变化的原因和影响",weights:{creation:.5,inquiry:1,guidance:.5}}]},{id:"q08",prompt:"你更喜欢哪种伙伴组合？",options:[{id:"q08_o1",label:"各有专长、一起试错的团队",weights:{creation:.5,inquiry:.5,guidance:.5}},{id:"q08_o2",label:"创作者、手艺人和灵感收集者",weights:{creation:.5,inquiry:1,guidance:.5}},{id:"q08_o3",label:"研究者、观察者和问题解读者",weights:{creation:.5,inquiry:.5,guidance:1}},{id:"q08_o4",label:"协调者、讲述者和经验分享者",weights:{creation:0,inquiry:.5,guidance:.5}}]},{id:"q09",prompt:"突然多出一小时，你会？",options:[{id:"q09_o1",label:"完成一个小创作，看看能否继续",weights:{creation:1,inquiry:.5,guidance:.5}},{id:"q09_o2",label:"深挖一个一直好奇的问题",weights:{creation:.5,inquiry:.5,guidance:1}},{id:"q09_o3",label:"帮伙伴理顺他们卡住的环节",weights:{creation:.5,inquiry:0,guidance:.5}},{id:"q09_o4",label:"把想法写下来并马上验证一点",weights:{creation:.5,inquiry:.5,guidance:.5}}]},{id:"q10",prompt:"多年后你希望自己的幻想职业留下？",options:[{id:"q10_o1",label:"一份改变大家理解方式的新发现",weights:{creation:.5,inquiry:1,guidance:.5}},{id:"q10_o2",label:"一套让合作更顺畅的共同方法",weights:{creation:.5,inquiry:.5,guidance:0}},{id:"q10_o3",label:"一项持续改善日常的小发明",weights:{creation:.5,inquiry:.5,guidance:.5}},{id:"q10_o4",label:"一件能让人体验的原创作品",weights:{creation:1,inquiry:.5,guidance:.5}}]}],outcomes:[{id:"creation_high",label:"奇境造物师",prototype:{creation:.85,inquiry:.5,guidance:.5},freeSummary:`你喜欢把想象转成具体作品，常从试做、搭建或表达开始。新的世界对你而言不是旁观的景观，而是可以亲手改变的材料。

给作品安排一次反馈和修改，会让创意从灵感走向更有生命力的形态。`,posterTheme:"career-coral"},{id:"creation_low",label:"线索考察员",prototype:{creation:.35,inquiry:.5,guidance:.5},freeSummary:`你容易被未知问题吸引，愿意搜集线索、比较解释，再慢慢构建自己的理解。

保持好奇，也记得阶段性分享发现；研究路径会因此变得更开放。`,posterTheme:"career-indigo"},{id:"inquiry_high",label:"协作引路人",prototype:{creation:.5,inquiry:.85,guidance:.5},freeSummary:`你擅长让不同角色找到共同方向，帮助一组人把模糊目标变成可以尝试的步骤。

引导不等于替别人决定。让每个人保留选择，合作会更有创造力。`,posterTheme:"career-mint"},{id:"inquiry_low",label:"点子工程师",prototype:{creation:.5,inquiry:.35,guidance:.5},freeSummary:`你喜欢在想象与验证之间往返：先有一个大胆点子，再动手看看它如何工作。

小规模原型能保护灵感，也能让后续调整更轻松。`,posterTheme:"career-citrus"},{id:"guidance_high",label:"世界叙事者",prototype:{creation:.5,inquiry:.5,guidance:.8},freeSummary:`你能把分散的观察组织成让人愿意进入的故事。文字、场景和角色都可以成为理解复杂事物的入口。

与创作者和研究者交换素材，会让你的故事兼具想象与细节。`,posterTheme:"career-violet"},{id:"guidance_low",label:"经验编织者",prototype:{creation:.5,inquiry:.5,guidance:.3},freeSummary:`你重视能被他人使用和传递的经验，愿意把一次尝试整理成更易理解的方法。

允许方法不断更新；真正好用的经验通常会随着使用者一起成长。`,posterTheme:"career-ink"}]},description:"解锁平行宇宙的幻想职业",edition:"免费在线版",resultArt:{creation_high:"./result-art/creation_high.webp?v=ea2f85c8671926f7",creation_low:"./result-art/creation_low.webp?v=0dad15f2d4f74b6c",inquiry_high:"./result-art/inquiry_high.webp?v=7b653e1d9da81319",inquiry_low:"./result-art/inquiry_low.webp?v=2fa232608aa985ef",guidance_high:"./result-art/guidance_high.webp?v=762fcb45b163041c",guidance_low:"./result-art/guidance_low.webp?v=d4acc8aac41a7bf4"},directoryUrl:"https://xkingham.github.io/personaverse-hub/"};function U(e,t){return e<t?-1:e>t?1:0}function M(e,t,o){return e.reduce((a,n)=>{let c=t[n]-o[n];return a+c*c},0)}function x(e,t){let o=new Set(e.questions.map(i=>i.id)),n=Object.keys(t).filter(i=>!o.has(i));if(n.length)throw new Error(`Unknown question id: ${n.join(", ")}`);let c=e.questions.filter(i=>!(i.id in t));if(c.length)throw new Error(`Missing answers: ${c.map(i=>i.id).join(", ")}`);let s=Object.fromEntries(e.dimensions.map(i=>[i,0])),r={...s},m={...s};for(let i of e.questions){let p=new Set(i.options.map(d=>d.id)),g=i.options.find(d=>d.id===t[i.id]);if(!g||!p.has(t[i.id]))throw new Error(`Invalid option for question ${i.id}`);for(let d of e.dimensions){let b=i.options.map(h=>h.weights[d]);s[d]+=g.weights[d],r[d]+=Math.min(...b),m[d]+=Math.max(...b)}}return Object.fromEntries(e.dimensions.map(i=>{let p=m[i]-r[i];return[i,p===0?.5:Math.min(1,Math.max(0,(s[i]-r[i])/p))]}))}function k(e,t){if(!t.length)throw new Error("At least one outcome is required");let o=Object.keys(e);return t.map(a=>({outcome:a,distance:M(o,e,a.prototype)})).sort((a,n)=>a.distance-n.distance||U(a.outcome.id,n.outcome.id))[0].outcome}var v=e=>Math.round(e*100);function H(e,t){let o=Object.keys(e);return{overall:v(1-Math.sqrt(M(o,e,t)/o.length)),dimensions:o.map(a=>({id:a,answer:v(e[a]),reference:v(t[a]),similarity:v(1-Math.abs(e[a]-t[a]))}))}}function E(e){return e.trim().split(/\r?\n\s*\n/).map(t=>t.trim()).filter(Boolean)}var R={coral:"#edb09c",apricot:"#efc5a1",indigo:"#b6c3e5",ink:"#a6b3be",mint:"#bdd9c5",citrus:"#eed693",violet:"#d4c3e5",mist:"#cbd8dc",ocean:"#a7ccdb",rose:"#e6b8c2"};function _(e){return R[e.split("-").pop()??""]??R.coral}async function z(e,t,o,a=1){if(o)try{await o.decode()}catch{throw new Error("插画加载失败，请刷新页面后再生成海报。")}let n=document.createElement("canvas"),c=1080,s=1350;n.width=Math.round(c*a),n.height=Math.round(s*a);let r=n.getContext("2d");if(!r)throw new Error("此浏览器无法生成海报。");if(r.scale(n.width/c,n.height/s),r.fillStyle="#f5f1e8",r.fillRect(0,0,c,s),r.fillStyle="#202b3b",r.font="600 34px sans-serif",r.fillText("personaverse",88,112),r.font="30px sans-serif",r.fillText(e,88,212,904),r.fillStyle=_(t.posterTheme),o){let d=Math.max(904/o.naturalWidth,525/o.naturalHeight),b=904/d,h=525/d;r.drawImage(o,(o.naturalWidth-b)/2,(o.naturalHeight-h)/2,b,h,88,260,904,525),r.fillRect(88,785,904,16)}else r.beginPath(),r.arc(540,547,237,0,Math.PI*2),r.fill(),r.strokeStyle="#586473",r.lineWidth=3,r.beginPath(),r.ellipse(540,547,309,155,-.42,0,Math.PI*2),r.stroke(),r.fillStyle="#202b3b",r.textAlign="center",r.font="600 116px serif",r.fillText(Array.from(t.label)[0],540,583);r.fillStyle="#202b3b",r.textAlign="center",r.font="600 65px sans-serif",r.fillText(t.label,540,890,904),r.textAlign="left",r.font="32px sans-serif";let m=[],i="";for(let p of E(t.freeSummary)[0]??"")i&&r.measureText(i+p).width>895&&(m.push(i),i=""),i+=p;i&&m.push(i);for(let[p,g]of m.slice(0,5).entries()){let d=p===4&&m.length>5;r.fillText(d?g.slice(0,-1)+"…":g,88,991+p*50)}return r.font="24px sans-serif",r.fillText("仅供娱乐 · 每个人都有很多面",88,1262),n}async function P(e,t,o){let a=await z(e,t,o);return new Promise((n,c)=>{a.toBlob(s=>s?n(s):c(new Error("海报导出失败。")),"image/png")})}var C=`
  <section class="poster-preview" id="poster-preview" aria-labelledby="poster-title" hidden>
    <h2 id="poster-title" tabindex="-1">分享海报</h2>
    <p data-poster-status role="status"></p>
    <img data-poster-image alt="测评结果分享海报" width="1080" height="1350" hidden>
    <div class="poster-actions" data-poster-actions hidden>
      <a class="demo-primary" data-poster-download>下载 PNG</a>
      <button type="button" class="demo-secondary" data-poster-share hidden>分享图片</button>
      <a class="demo-secondary" data-poster-open target="_blank" rel="noopener noreferrer">打开原图</a>
    </div>
  </section>
`;function O(e,t,o,a,n){let c=e.querySelector("[data-poster]"),s=e.querySelector("#poster-preview"),r=s.querySelector("#poster-title"),m=s.querySelector("[data-poster-status]"),i=s.querySelector("[data-poster-image]"),p=s.querySelector("[data-poster-actions]"),g=s.querySelector("[data-poster-download]"),d=s.querySelector("[data-poster-open]"),b=s.querySelector("[data-poster-share]"),h;return c.addEventListener("click",async()=>{if(s.hidden=!1,c.setAttribute("aria-expanded","true"),r.focus(),!h){c.disabled=!0,m.textContent="正在生成海报…";try{let f=await P(o,a,n);if(!s.isConnected)return;if(h=URL.createObjectURL(f),i.src=h,i.hidden=!1,g.href=h,g.download=`personaverse-${t}.png`,d.href=h,p.hidden=!1,m.textContent="可下载 PNG，或长按图片保存。",typeof navigator.canShare=="function"&&typeof navigator.share=="function"){let L=[new File([f],g.download,{type:"image/png"})];navigator.canShare({files:L})&&(b.hidden=!1,b.addEventListener("click",async()=>{try{await navigator.share({files:L})}catch(T){T instanceof DOMException&&T.name==="AbortError"||(m.textContent="暂时无法分享，请下载 PNG 或长按图片保存。")}}))}}catch(f){m.textContent=h?"可下载 PNG，或长按图片保存。":f instanceof Error?f.message:"海报生成失败，请再试一次。"}finally{c.disabled=!1}}}),()=>{h&&URL.revokeObjectURL(h)}}var{quiz:w,description:W,edition:q,resultArt:A,directoryUrl:j}=y,u=(()=>{let e=document.querySelector("#app");if(!e)throw new Error("Demo root element is missing");return e})(),l=e=>e.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),I=j?`<a class="demo-directory" href="${l(j)}">全部测评 <span aria-hidden="true">↗</span></a>`:"";function S(){let e=_(w.outcomes[0].posterTheme);u.innerHTML=`
    <header class="demo-header">
      <a class="demo-brand" href="./index.html" aria-label="测评首页"><span class="demo-mark" aria-hidden="true">P</span> PersonaVerse</a>
      <div class="demo-header-actions">${I}<span class="demo-badge">${q}</span></div>
    </header>
    <main class="demo-shell quiz-welcome">
      <div class="welcome-copy">
        <p class="welcome-details">${w.questions.length} 道单选题 · 约 2 分钟</p>
        <h1>${l(w.title)}</h1>
        <p class="welcome-description">${l(W)}。</p>
        <button type="button" class="demo-primary welcome-start" data-quiz="${l(w.quizId)}">开始测评 <span aria-hidden="true">→</span></button>
        <p class="welcome-details">无需注册 · 免费查看基础结果</p>
      </div>
      <div class="welcome-illustration" aria-hidden="true">
        <div class="welcome-ring"></div>
        <div class="welcome-core" style="background-color:${e}"></div>
      </div>
    </main>
    <footer class="demo-footer">结果仅供娱乐和自我观察。</footer>`,u.querySelector("[data-quiz]").addEventListener("click",()=>$(w))}function $(e,t=0,o={}){let a=e.questions[t];u.innerHTML=`
    <header class="demo-header"><button type="button" class="demo-back" data-home>← 返回测评首页</button><span class="demo-brand">personaverse</span><span class="demo-badge">${q}</span></header>
    <main class="demo-question"><div class="demo-step">${l(e.title)} <span>问题 ${t+1} / ${e.questions.length}</span></div><div class="demo-progress"><span style="width:${Math.round((t+1)/e.questions.length*100)}%"></span></div><div class="demo-eyebrow">QUESTION ${String(t+1).padStart(2,"0")}</div><h1>${l(a.prompt)}</h1><div class="demo-options">${a.options.map((n,c)=>`<button type="button" class="demo-option ${o[a.id]===n.id?"chosen":""}" data-option="${l(n.id)}" aria-pressed="${o[a.id]===n.id}"><span>${String.fromCharCode(65+c)}</span>${l(n.label)}</button>`).join("")}</div><p class="demo-error" role="alert" aria-live="polite"></p><div class="demo-controls"><button type="button" class="demo-secondary" data-prev ${t===0?"disabled":""}>← 上一题</button><button type="button" class="demo-primary" data-next>${t===e.questions.length-1?"查看我的结果":"下一题"} →</button></div><p class="demo-hint">没有标准答案。选那个最像此刻的你就好。</p></main><footer class="demo-footer">${q} · 答案只在当前页面内使用</footer>`,u.querySelectorAll("[data-option]").forEach(n=>n.addEventListener("click",()=>{o[a.id]=n.dataset.option,u.querySelectorAll("[data-option]").forEach(c=>{c.classList.remove("chosen"),c.setAttribute("aria-pressed","false")}),n.classList.add("chosen"),n.setAttribute("aria-pressed","true"),u.querySelector(".demo-error").textContent=""})),u.querySelector("[data-prev]")?.addEventListener("click",()=>{t>0&&$(e,t-1,o)}),u.querySelector("[data-next]")?.addEventListener("click",()=>{if(!o[a.id]){u.querySelector(".demo-error").textContent="先选一个答案，再继续吧。";return}if(t<e.questions.length-1){$(e,t+1,o);return}let n=x(e,o),c=k(n,e.outcomes);B(e,c,n)}),u.querySelector("[data-home]")?.addEventListener("click",S)}function V(e,t,o){return`<section class="match-details" aria-labelledby="match-title">
    <h2 id="match-title">各维度对照</h2>
    <p class="match-note">分数以 100 为满分。${o?"人物原型参考分由本站根据公开事迹设定。":"原型参考分由本站设定。"}</p>
    <table class="match-table" aria-label="作答与匹配原型的各维度分数">
      <thead><tr><th scope="col">维度</th><th scope="col">你的分数</th><th scope="col">原型分数</th><th scope="col">相似度</th></tr></thead>
      <tbody>${t.dimensions.map(({id:a,answer:n,reference:c,similarity:s})=>`<tr>
        <th scope="row">${l(e.dimensionLabels?.[a]??a)}${e.dimensionDescriptions?.[a]?`<small>${l(e.dimensionDescriptions[a])}</small>`:""}</th>
        <td>${n}</td><td>${c}</td><td>${s}%</td>
      </tr>`).join("")}</tbody>
    </table>
    <details class="match-method"><summary>相似度怎么算</summary>
      <p>维度相似度是满分减去该维度的绝对分差。整体相似度是满分减去所有维度分差的均方根，各维度等权。先计算再四舍五入，整体值以百分比显示。</p>
    </details>
  </section>`}function B(e,t,o){let a=_(t.posterTheme),n=Object.hasOwn(A,t.id)?A[t.id]:void 0,c=H(o,t.prototype),s=t.evidence;u.innerHTML=`
    <header class="demo-header">
      <button type="button" class="demo-back" data-home>← 返回测评首页</button>
      <div class="demo-header-actions">${I}<span class="demo-badge">${q}</span></div>
    </header>
    <main class="demo-result" style="--result-tone:${a}">
      <div class="demo-result-row">
        <div class="demo-result-heading">
          <p class="demo-result-kicker">${l(e.title)} · 测评结果</p>
          <h1 tabindex="-1">${l(t.label)}</h1>
          <p class="match-overview"><strong data-overall-match>${c.overall}%</strong><span>整体相似度</span></p>
        </div>
        ${n?`<figure class="demo-result-art" aria-hidden="true">
          <img data-result-art src="${l(n)}" width="768" height="512" alt="">
        </figure>`:""}
        <div class="demo-result-copy">
          <div class="demo-summary">${E(t.freeSummary).map(i=>`<p>${l(i)}</p>`).join("")}</div>
          ${s?`<p class="match-evidence">${l(s.note)} <a href="${l(s.url)}" target="_blank" rel="noopener noreferrer">${l(s.label)} ↗</a></p>`:""}
          <p class="demo-caveat">结果仅供娱乐和自我观察。</p>
          <button type="button" class="demo-primary" data-poster aria-controls="poster-preview" aria-expanded="false">保存或分享海报 ↓</button>
        </div>
      </div>
      ${C}
      ${V(e,c,!!s)}
      
    </main>
    <footer class="demo-footer">${q} · 不会上传你的答案 <span>© 2026 PersonaVerse</span></footer>`;let r=u.querySelector("[data-result-art]"),m=O(u,e.quizId,e.title,t,r);window.scrollTo(0,0),u.querySelector(".demo-result h1")?.focus({preventScroll:!0}),u.querySelector("[data-home]")?.addEventListener("click",()=>{m(),S()})}S();})();
