const main=$('main'), dialog=$('dialog')
const pages=['我的单词','单词复习'], modes=['语境补全','看中文拼写','英译中','中译英','听写','语境闪卡','词形运用']
const demo=[
 ['abundant','丰富的，充足的','Water is abundant in tropical rainforests.'],
 ['deteriorate','恶化，变差','Without proper care, old paintings deteriorate over time.'],
 ['adjacent','相邻的','The library is adjacent to the science building.'],
 ['evidence','证据','Researchers found evidence of early farming in the valley.'],
 ['gradually','逐渐地','The climate gradually became warmer and wetter.'],
 ['sustain','维持，支撑','The island could barely sustain a larger population.']
].map(([en,zh,sentence])=>({en,zh,sentence,source:'示例',log:[],level:0,due:0}))
let page=0
function go(n){
  window.scrollTo(0,0)
  page=n
  $('nav').innerHTML=pages.map((p,i)=>`<button class="${n===i?'active':''}">${p}</button>`).join('')
  $('nav').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>go(i))
  ;[words,review][n]()
}
function modal(title,body,save){
  dialog.innerHTML=`<div class="row"><h2>${title}</h2><button id="close">关闭</button></div>${body}<p id="error" role="alert"></p>${save?'<button class="primary" id="submit">保存</button>':''}`
  $('#close').onclick=()=>dialog.close()
  if(save)$('#submit').onclick=()=>{
    try{save();dialog.close();go(page)}catch(e){$('#error').textContent=e.message}
  }
  dialog.showModal()
}
const canTransform=w=>['派生词','同族词','词形变化','词组'].includes(familyOf(w)?.relation)
const days=[0,1,3,7,14,30,60]
function schedule(level,rating){
  const next=rating===0?0:Math.min(6,Math.max(1,level+rating-1))
  return {level:next,days:rating===1?days[next]/2:days[next]}
}
function intervalText(level,rating){
  const d=schedule(level,rating).days
  return !d?'10 分钟后':d<1?d*24+' 小时后':d+' 天后'
}
function remember(w,mode,rating,sample,target){
  if(sample)return
  update(db=>{
    const item=db.words.find(x=>norm(x.en)===norm(w.en))
    if(!item)return
    const plan=schedule(item.level,rating)
    const time=Date.now()
    item.log.push({time,mode,ok:rating>0,rating,...(mode===6?{target}:{})})
    item.level=plan.level
    item.due=time+(rating===0?600000:plan.days*86400000)
    Object.assign(w,{level:item.level,due:item.due,log:item.log})
  })
}
function review(){
  const personal=read().words.map(studyWord).filter(w=>w.zh)
  const pool=personal.length?personal:demo
  const formats=[
    [-1,'混合复习','辨义、语境与拼写交替出现'],
    [5,'语境闪卡','先回忆，再看例句和释义'],
    [6,'词形运用','派生词、时态、复数与搭配'],
    [0,'语境补全','补齐例句中缺失的字母'],
    [1,'看中文拼写','根据释义写出英文'],
    [4,'听音默写','听读音，写下完整单词'],
    [2,'英译中','选出对应的中文释义'],
    [3,'中译英','根据中文选出英文']
  ]
  main.innerHTML=`<div class="row"><h1>单词复习</h1><button id="paragraph">短文填空 ↗</button></div>
    <section class="scene"><small>${personal.length?'我的词库':'示例词 · 不保存记录'}</small><h2 id="format"></h2>
    <p id="availability" role="status"></p><button class="primary" id="start"></button></section>
    <div class="preferences"><h2>练习方式</h2><select aria-label="选词范围" id="scope">${options(['到期优先','最近答错','还没练过','全部随机'])}</select>
    <select aria-label="每轮词数" id="size">${[5,10,20,30].map(n=>`<option value="${n}" ${n===10?'selected':''}>每轮 ${n} 词</option>`).join('')}</select></div>
    <div class="formats">${formats.map(([id,title,desc])=>`<button data-mode="${id}" aria-pressed="${id===-1}"><b>${title}</b><span>${desc}</span></button>`).join('')}</div>`
  $('#paragraph').onclick=passage
  let mode=-1
  function configure(){
    const scope=$('#scope').selectedIndex
    const eligible=pool.filter(w=>(mode!==6||formsFor(w).length)&&(mode!==0||gap(w))&&
      (scope===1?w.log.at(-1)?.ok===false:scope===2?!w.log.length:true))
    const n=Math.min(eligible.length,Number($('#size').value))
    $('#format').textContent=formats.find(x=>x[0]===mode)[1]
    $('#availability').textContent=mode===6?(n?'根据词性和语境填写正确形式，答后查看用法。':'这个范围暂无已整理的同族词。'):mode===0?'仅选用目标词出现一次的例句。':!n?'当前范围没有可练的词。':personal.length?formats.find(x=>x[0]===mode)[2]+'。':'添加带释义的单词即可练习自己的词。'
    $('#start').textContent=n?'开始练习 · '+n+' 词 →':'暂无可练单词'
    $('#start').disabled=!n||mode===4&&!window.speechSynthesis
    if(mode===4&&!window.speechSynthesis)$('#availability').textContent='浏览器不支持朗读，请选择其他题型。'
    $('#start').onclick=()=>practice(eligible,mode,n,scope===0,!personal.length,pool)
  }
  const buttons=main.querySelectorAll('[data-mode]')
  buttons.forEach(b=>b.onclick=()=>{
    mode=Number(b.dataset.mode)
    buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)))
    configure()
  })
  $('#scope').onchange=$('#size').onchange=configure
  configure()
}
function wordEditor(old){
  const reference=old&&glossary.get(norm(old.en))
  const help=reference?`<p>参考释义 · ${esc(reference.zh)}</p><p>下方保留你的原笔记。修改中文释义后优先使用你的新释义。</p>`:''
  modal(old?'编辑单词':'添加单词',help+wordFields,()=>{
    const w=values('en zh sentence source')
    if(!w.en)throw Error('请输入单词')
    update(db=>{
      const current=old&&db.words.find(x=>x.en===old.en)
      if(db.words.some(x=>x!==current&&norm(w.en)===norm(x.en)))throw Error('单词已存在')
      if(current)Object.assign(current,w)
      else addWord(db,w)
    })
  })
  if(old)for(const k of ['en','zh','sentence','source'])$('#'+k).value=old[k]
}
function batch(){
  modal('批量导入单词','每行一词，用 | 或制表符分隔。可只填英文，稍后补释义。<textarea rows="9" id="lines" placeholder="abundant | 丰富的 | Food was abundant. | 阅读"></textarea>',()=>{
    const lines=$('#lines').value.trim().split(/\n/).map(s=>s.trim()).filter(Boolean)
    if(!lines.length)throw Error('请先粘贴内容')
    update(db=>lines.reverse().forEach(line=>{
        const [en,zh='',sentence='',source='']=line.split(/[|\t]/).map(s=>s.trim())
        if(!en)throw Error('缺少英文单词')
        addWord(db,{en,zh,sentence,source})
    }))
  })
}
function words(){
  const {words:ws}=read()
  main.innerHTML=`<div class="row"><h1>我的单词</h1><div><button id="batch">批量导入</button> <button class="primary" id="add">＋ 添加单词</button></div></div>
  <section><input id="search" placeholder="搜索单词、搭配、词形、中文或来源"><div id="list"></div></section>`
  $('#add').onclick=()=>wordEditor()
  $('#batch').onclick=()=>batch()
  function list(){
    const needle=norm($('#search').value)
    $('#list').innerHTML=ws.map((w,i)=>!needle||wordMatches(w,needle)?wordRow(w,i):'').join('')||(ws.length?'<p>没有找到匹配的单词。</p>':'<div class="empty"><i>◒</i><h2>还没有收藏单词</h2><p>添加单词，或批量导入你的词表。</p></div>')
    main.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>wordEditor(ws[b.dataset.i]))
  }
  $('#search').oninput=list
  list()
}
// Use the same letter split for passages, single sentences and word forms.
function splitLetters(word){
  const half=Math.ceil(word.length/2)
  return {prefix:word.slice(0,half),answer:word.slice(half)}
}
function completion(sentence,term,offset){
  const parts=Array.from(term.matchAll(/[a-z]{2,}/ig))
  if(!parts.length||offset<0)return
  const part=parts.sort((a,b)=>b[0].length-a[0].length)[0]
  const start=offset+part.index
  const word=part[0]
  const {prefix,answer}=splitLetters(word)
  const html=esc(sentence.slice(0,start))+
    `<span class="fragment">${prefix}<u>${'_'.repeat(answer.length)}</u></span>`+
    esc(sentence.slice(start+word.length))
  return {html,prefix,answer,word,term,sentence}
}
function gap(w){
  if(!/^[a-z]+(?: [a-z]+)*$/i.test(w.en))return
  const re=new RegExp('\\b'+w.en+'\\b','ig')
  const hits=Array.from(w.sentence.matchAll(re))
  if(hits.length!==1)return
  return completion(w.sentence,hits[0][0],hits[0].index)
}
function formGap(f){
  if(!f||f.example.split('___').length!==2)return
  return completion(f.example.replace('___',f.word),f.word,f.example.indexOf('___'))
}
function fitsGap(g,answer){
  const value=norm(answer)
  return [g.answer,g.word,g.term].some(x=>norm(x)===value)
}
function shuffle(arr){
  for(let i=arr.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[arr[i],arr[j]]=[arr[j],arr[i]]
  }
  return arr
}
function speak(word){
  if(!window.speechSynthesis)return
  const utter=new SpeechSynthesisUtterance(word)
  utter.lang='en-US'
  speechSynthesis.cancel()
  speechSynthesis.speak(utter)
}
document.addEventListener('keydown',e=>{
  if(page!==1||dialog.open||e.repeat||e.isComposing||e.altKey||e.metaKey||e.ctrlKey||e.target.matches('input,textarea,select'))return
  const el=e.code==='Space'?$('#flip')||$('#next'):/^[1-4]$/.test(e.key)?main.querySelector(`[data-rate="${+e.key-1}"],[data-key="${e.key}"]`):null
  if(el&&!(e.code==='Space'&&e.target.matches('button')&&e.target!==el)){e.preventDefault();el.click()}
})
function practice(items,mode,size,priority,sample,pool){
  const queue=shuffle([...items])
  if(priority){
    const rank=w=>w.due>Date.now()?3:w.log.at(-1)?.ok===false?0:w.log.length?1:2
    queue.sort((a,b)=>rank(a)-rank(b)||a.due-b.due)
  }
  queue.length=size
  let index=0,missed=[]
  const total=queue.length
  function next(){
    window.scrollTo(0,0)
    const w=queue[index]
    if(!w){
      main.innerHTML=`<section class="quiz"><h1>本轮复习结束</h1><p>${sample?'示例未写入个人记录。':missed.length?'下次优先复习这些单词。':'已安排下次复习。'}</p>${missed.map(x=>'<p>'+esc(x.en)+'　'+esc(x.zh)+'</p>').join('')}${missed.length?'<button class="primary" id="retry">只练错词 →</button> ':''}<button id="back">返回复习</button></section>`
      if(missed.length)$('#retry').onclick=()=>practice(missed,mode,missed.length,false,sample,pool)
      $('#back').onclick=()=>go(1)
      return
    }
    const g=gap(w)
    const f=nextForm(w)
    const rotation=[2,3,...(g?[0]:[]),1,...(f?[6]:[]),...(window.speechSynthesis?[4]:[])]
    const last=w.log.at(-1)
    let m=mode
    if(mode<0){
      if(last?.ok===false)m=last.mode===6&&f?6:1
      else if(!last)m=[5,2,g?0:1,f?6:3,1][index%5]
      else m=rotation[(Math.max(0,rotation.indexOf(last.mode))+1)%rotation.length]
    }
    const advance=()=>{index++;next()}
    if(m===5){
      main.innerHTML=`<section class="quiz flash"><div class="row"><small>语境闪卡</small><button id="quit">退出</button></div>
        <h2>${esc(w.en)}</h2><button id="listen">▷ 听读音</button>
        ${w.sentence?'<button id="clue">看例句</button>':''}
        <p id="context">先试着回忆这个词的意思。</p><button class="primary" id="flip">揭晓释义　Space</button><div id="reveal"></div></section>`
      $('#quit').onclick=()=>go(1)
      $('#listen').onclick=()=>speak(w.en)
      if($('#clue'))$('#clue').onclick=()=>{$('#context').textContent=w.sentence;$('#clue').remove();$('#flip').focus()}
      $('#flip').onclick=()=>{
        $('#context').remove()
        $('#clue')?.remove()
        $('#flip').remove()
        $('#reveal').innerHTML=`<h3>${esc(w.zh)}</h3><p>${esc(w.sentence)}</p> ${phraseView(w)}${familyView(w)}${contextHtml(w)}
          <div class="ratings">${['忘了','吃力','记得','轻松'].map((label,r)=>`<button data-rate="${r}"><kbd>${r+1}</kbd> ${label}<span>${sample?'示例':intervalText(w.level,r)}</span></button>`).join('')}</div>`
        main.querySelectorAll('[data-rate]').forEach(b=>b.onclick=()=>{
          const r=Number(b.dataset.rate)
          remember(w,m,r,sample)
          if(!r)missed.push(w)
          advance()
        })
      }
      $('#flip').focus()
      return
    }
    const field=m===2?'zh':'en', target=m===0?g.answer:m===6?f.word:w[field]
    const choices=shuffle([...new Set(pool.filter(x=>x.zh!==w.zh).map(x=>x[field]))]).slice(0,3)
    const pick=(m===2||m===3)&&choices.length>0
    const fill=m===6?formGap(f):m===0?g:null
    const prompt=[null,w.zh,w.en,w.zh,'听发音，写出完整单词'][m]
    main.innerHTML=`<section class="quiz"><div class="row"><small>${sample?'示例 · ':''}${modes[m]}</small><button id="quit">退出</button></div>
    <h2 class="${m===0||m===6?'sentence':'focusWord'}">${fill?fill.html:esc(prompt)}</h2>
    ${m===2?'<button id="listen">▷ 听读音</button>':''}
    ${m===6?`<p>提示词　<b>${esc(w.en)}</b> · ${esc(w.zh)}　→　${esc(f.meaning.split(' · ')[0].split(' ')[0])}</p>`:''}
    ${m===4?'<button id="audio">▷ 播放发音</button><p id="hint"></p>':''}
    <form class="${pick?'answers':''}">${pick?shuffle([...choices,target]).map((c,i)=>`<button type="button" class="choice" data-key="${i+1}">${esc(c)}</button>`).join(''):`<input id="answer" autocomplete="off" spellcheck="false" placeholder="${fill?'补上 '+fill.prefix+' 后的 '+fill.answer.length+' 个字母':m===2?'输入词库中的中文释义':'输入完整英文'}"><button class="primary">提交</button>`} <button type="button" id="pass">不会，查看答案</button></form><div id="result"></div></section>`
    $('#quit').onclick=()=>go(1)
    if($('#listen'))$('#listen').onclick=()=>speak(w.en)
    if(m===4){
      $('#audio').onclick=()=>{
        if(!window.speechSynthesis)return $('#hint').textContent='当前浏览器无法朗读'
        const utter=new SpeechSynthesisUtterance(w.en)
        utter.lang='en-US'
        utter.onerror=()=>{if($('#hint'))$('#hint').textContent='无法播放，请检查系统英文语音'}
        speechSynthesis.cancel()
        speechSynthesis.speak(utter)
      }
      $('#audio').click()
    }
    function grade(answer){
      const ok=(fill?fitsGap(fill,answer):norm(answer)===norm(target))||(m===6&&variants[target]?.includes(norm(answer)))||(m===2&&!pick&&answer.trim()&&target.split(/[，、；]/).some(s=>norm(s)===norm(answer)))
      remember(w,m,ok?2:0,sample,target)
      if(!ok)missed.push(w)
      $('form').remove()
      if(fill)$('.sentence').textContent=fill.sentence
      const typed=norm(answer),expected=norm(target)
      const correction=fill?`<p>完整答案　<strong>${esc(fill.term)}</strong>　缺失字母　<mark>${esc(fill.answer)}</mark></p>${!ok&&answer?'<p>你的答案　<del>'+esc(answer)+'</del></p>':''}`:!ok&&answer?`<p>你的答案　<del>${esc(answer)}</del></p><p>正确答案　<strong>${Array.from(expected).map((c,i)=>typed[i]===c?esc(c):'<mark>'+esc(c)+'</mark>').join('')}</strong></p>`:''
      $('#result').className=ok?'correct':'mistake'
      $('#result').innerHTML=`${correction}<h3>${ok?'答对了':'再记一次'} · ${esc(w.en)}　${esc(w.zh)}</h3><p>${esc(w.sentence)}</p> ${phraseView(w)}${familyView(w)}${contextHtml(w)}<button class="primary" id="next">${index+1===total?'查看结果':'下一题 →'}</button>`
      $('#result').insertAdjacentHTML('afterbegin','<button id="pronounce">▷ 听读音</button>')
      $('#pronounce').onclick=()=>speak(m===6?target:w.en)
      $('#next').onclick=advance
      if(!ok){
        const spelling=m===6?target:w.en
        $('#next').insertAdjacentHTML('beforebegin','<form id="rewrite"><label>再拼一次 · 不重复计分<input autocomplete="off" spellcheck="false" id="retryWord"></label><button>核对拼写</button><p role="status" id="retryMsg"></p></form>')
        $('#rewrite').onsubmit=e=>{
          e.preventDefault()
          if(norm($('#retryWord').value)!==norm(spelling))return $('#retryMsg').textContent='再看一眼拼写，试一次。'
          $('#rewrite').remove()
          $('#next').insertAdjacentHTML('beforebegin','<p>这次拼对了。</p>')
          $('#next').focus()
        }
        $('#retryWord').focus()
      }else $('#next').focus()
    }
    $('form').onsubmit=e=>{e.preventDefault();if($('#answer')?.value.trim())grade($('#answer').value)}
    $('#pass').onclick=()=>grade('')
    main.querySelectorAll('.choice').forEach(b=>b.onclick=()=>grade(b.textContent))
    if($('#answer'))$('#answer').focus()
    else main.querySelector('.choice')?.focus()
  }
  next()
}
$('#backup').onclick=()=>{
  modal('备份与恢复','<p>复习历史和自己添加的词只保存在当前浏览器。换设备可导出备份后在另一台设备合并。恢复时合并记录，保留本机已有的释义。</p><button id="export" class="primary">导出 JSON</button><label>从备份合并<input type="file" id="file" accept=".json"></label>')
  $('#export').onclick=()=>{
    const a=document.createElement('a')
    a.href=URL.createObjectURL(new Blob([JSON.stringify({words:read().words})],{type:'application/json'}))
    a.download='TOEFL-'+Date.now()+'.json'
    a.click()
    setTimeout(()=>URL.revokeObjectURL(a.href),1000)
  }
  $('#file').onchange=async e=>{
    try{
      const data=JSON.parse(await e.target.files[0].text())
      const str=s=>typeof s==='string'
      const check=x=>{if(!x)throw Error('备份格式不正确')}
      check(Array.isArray(data.words))
      const merge=(a,b)=>[...new Map([...a,...b].map(l=>[JSON.stringify(l),l])).values()].sort((x,y)=>x.time-y.time)
      update(db=>{
        for(const w of data.words){
          check([w.en,w.zh,w.source,w.sentence].every(str)&&w.en.trim()&&Number.isFinite(w.due)&&Number.isInteger(w.level)&&w.level>=0&&w.level<=6&&Array.isArray(w.log)&&w.log.every(l=>Number.isFinite(l.time)&&typeof l.ok==='boolean'))
          const old=db.words.find(x=>norm(x.en)===norm(w.en))
          addWord(db,w)
          const item=old||db.words[0]
          if(!old||(w.log.at(-1)?.time||0)>(item.log.at(-1)?.time||0))Object.assign(item,{level:w.level,due:w.due})
          item.log=merge(item.log,w.log)
        }
      })
      dialog.close()
      go(0)
    }catch(e){$('#error').textContent='合并失败 · '+e.message}
  }
}
window.onstorage=e=>{if(e.key===key&&page!==1&&!dialog.open)go(page)}
go(0)

function passage(){
  const custom=localStorage.getItem('zeyu-vocab.passage')||''
  modal('段落补全',`<p>可替换为自己的英文短文。保留首句，从第二句开始每隔一个词挖空，最多 10 空。短文不会写入词库。</p><textarea id="passage" rows="8">${esc(custom||'Many desert plants survive long periods without rain. Their roots spread widely beneath the surface and absorb water quickly after even a brief shower. Thick stems store moisture for later use.')}</textarea><button id="begin" class="primary">开始填空</button>`)
  $('#begin').onclick=()=>{
    const source=$('#passage').value.trim()
    const start=source.search(/[.!?]\s+/)
    const answers=[]
    const html=source.replace(/[&<>]|[a-zA-Z]+/g,(()=>{
      let n=0
      return (word,pos)=>{
        if(/[&<>]/.test(word))return esc(word)
        if(start<0||pos<=start||answers.length>=10)return word
        if(++n%2||word.length<2)return word
        const {prefix,answer}=splitLetters(word)
        answers.push({word,prefix,answer})
        return `<span class="blank">${prefix}<input aria-label="第 ${answers.length} 空，补上 ${prefix} 后的字母" size="${answer.length}" autocomplete="off" spellcheck="false" placeholder="${'_'.repeat(answer.length)}"></span>`
      }
    })())
    if(!answers.length)return $('#error').textContent='请填写至少两句英文，用英文句号和空格分隔。'
    localStorage.setItem('zeyu-vocab.passage',source)
    dialog.close()
    main.innerHTML=`<section class="quiz"><div class="row"><small>段落补全 · ${answers.length} 空</small><button id="quit">退出</button></div><form><div class="passage">${html}</div><button class="primary">核对答案</button></form><div id="result"></div></section>`
    $('#quit').onclick=()=>go(1)
    $('form').onsubmit=e=>{
      e.preventDefault()
      main.querySelectorAll('.blank input').forEach((input,i)=>{
        const {word,prefix,answer}=answers[i]
        const ok=[answer,word].some(x=>norm(input.value)===norm(x))
        const blank=input.parentElement
        blank.innerHTML=esc(prefix)+'<b class="'+(ok?'right':'wrong')+'">'+esc(answer)+'</b>'
        if(!ok)blank.after('（你的答案 '+(input.value.trim()||'未填')+'）')
      })
      $('form button').remove()
      $('#result').innerHTML=`<h2>参考原文</h2><p>${esc(source)}</p><button id="again">再练一篇</button>`
      $('#again').onclick=passage
    }
    $('.blank input').focus()
  }
}
