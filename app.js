const main=$('main'), dialog=$('dialog')
const pages=['我的单词','单词复习'], modes=['语境补全','看中文拼写','英译中','中译英','听写','语境闪卡','词形运用','搭配补全']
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
  if(sample){w.log.push({mode,ok:rating>0,target});return}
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
function errorSummary(w){
  const count=w.log.filter(x=>!x.ok).length
  return '练习 '+w.log.length+' 次 · 答错 '+count+' 次 · 错误率 '+Math.round(100*count/w.log.length)+'%'
}
// Alternate full coverage with extra reviews. Keep only one position per word.
function continuousPicker(words){
  const lastSeen=new Map()
  const spacing=Math.min(4,Math.ceil(words.length/2))
  let turn=0
  return batchSize=>{
    const batch=[]
    while(batch.length<Math.min(batchSize,words.length)){
      const candidates=words.filter(w=>!batch.includes(w))
      const ready=candidates.filter(w=>turn-(lastSeen.get(w)??-Infinity)>=spacing)
      const available=ready.length?ready:candidates
      let pick=available[0],best=0
      if(turn%2===1){
        for(const w of available){
          const recent=w.log.slice(-10)
          const errors=recent.filter(l=>!l.ok).length
          if(!errors)continue
          const weight=errors/(recent.length+2)+(recent.at(-1).ok?0:1)
          const wait=lastSeen.has(w)?turn-lastSeen.get(w):spacing
          const score=weight*wait
          if(score>best){pick=w;best=score}
        }
      }
      if(!best){
        for(const w of available){
          if((lastSeen.get(w)??-1)<(lastSeen.get(pick)??-1))pick=w
        }
      }
      lastSeen.set(pick,turn++)
      batch.push(pick)
    }
    return batch
  }
}
function review(){
  const personal=read().words.map(studyWord).filter(w=>w.zh)
  const pool=personal.length?personal:demo.map(w=>({...w,log:[]}))
  const formats=[
    [-1,'混合复习','一词两考，间隔换题型'],
    [7,'搭配补全','根据中文提示补齐英文搭配'],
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
    <select aria-label="每轮词数" id="size"><option value="0">不限量</option>${[5,10,20,30].map(n=>`<option value="${n}">每轮 ${n} 词</option>`).join('')}</select></div>
    <div class="formats">${formats.map(([id,title,desc])=>`<button data-mode="${id}" aria-pressed="${id===-1}"><b>${title}</b><span>${desc}</span></button>`).join('')}</div>`
  $('#paragraph').onclick=passage
  let mode=-1
  function configure(){
    const scope=$('#scope').selectedIndex
    const eligible=pool.filter(w=>(mode!==6||formsFor(w).length)&&(mode!==0||gap(w))&&(mode!==7||phraseGap(w))&&
      (scope===1?w.log.at(-1)?.ok===false:scope===2?!w.log.length:true))
    const unlimited=$('#size').value==='0'
    const n=unlimited?eligible.length:Math.min(eligible.length,Number($('#size').value))
    $('#format').textContent=formats.find(x=>x[0]===mode)[1]
    $('#availability').textContent=mode===6?(n?'根据词性和语境填写正确形式，答后查看用法。':'这个范围暂无已整理的同族词。'):mode===0?'仅选用目标词出现一次的例句。':!n?'当前范围没有可练的词。':personal.length?formats.find(x=>x[0]===mode)[2]+'。':'添加带释义的单词即可练习自己的词。'
    if(unlimited&&n)$('#availability').textContent='从当前范围的 '+n+' 个词中循环出题，近期常错词会多练几次。随时可退出。'
    if(mode===-1&&n)$('#availability').textContent=(unlimited?'每组最多 5 词':n+' 词 · '+(2*n)+' 题')+'，每词换两种考法。'+(unlimited?'常错词会加练，可随时退出。':'')
    $('#start').textContent=unlimited&&n?'开始不限量练习 →':n?'开始练习 · '+n+' 词 →':'暂无可练单词'
    $('#start').disabled=!n||mode===4&&!window.speechSynthesis
    if(mode===4&&!window.speechSynthesis)$('#availability').textContent='浏览器不支持朗读，请选择其他题型。'
    $('#start').onclick=()=>practice(eligible,mode,unlimited?Infinity:n,scope===0,!personal.length,pool)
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
function inlineBlank({prefix,answer},i){
  return `<span class="blank">${esc(prefix)}<span class="slots"><span aria-hidden="true">${'<span></span>'.repeat(answer.length)}</span><input aria-label="第 ${i+1} 空，补上 ${prefix} 后的 ${answer.length} 个字母" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" inputmode="text"></span></span>`
}
function connectBlanks(form,gaps){
  const inputs=Array.from(form.querySelectorAll('.blank input'))
  inputs.forEach((input,i)=>{
    const g=gaps[i],limit=g.answer.length
    const next=inputs[i+1]
    input.enterKeyHint=next?'next':'done'
    function apply(e){
      if(e.isComposing)return
      const raw=input.value
      let letters=raw.replace(/[^a-z]/ig,'')
      if(raw.length>limit&&fitsGap(g,raw))letters=g.answer
      const value=letters.slice(0,limit)
      if(raw!==value){
        const pos=raw.slice(0,input.selectionStart).replace(/[^a-z]/ig,'').length
        input.value=value
        input.setSelectionRange(pos,pos)
      }
      if(value.length===limit&&next&&input.selectionStart===limit&&!e.inputType?.startsWith('delete')){
        next.focus()
        next.select()
      }
    }
    input.oninput=apply
    input.oncompositionend=apply
    input.onkeydown=e=>{
      if(e.isComposing)return
      if(e.key==='Enter'&&next){
        e.preventDefault()
        next.focus()
        next.select()
      }else if(e.key==='Backspace'&&!input.value&&i){
        e.preventDefault()
        const prev=inputs[i-1]
        prev.focus()
        prev.setSelectionRange(Math.max(0,prev.value.length-1),prev.value.length)
      }
    }
  })
  inputs[0]?.focus()
  return inputs
}
function showSolution(input,g,ok){
  const blank=input.closest('.blank')
  const value=input.value
  blank.innerHTML=esc(g.prefix)+'<b class="'+(ok?'right':'wrong')+'">'+esc(g.answer)+'</b>'
  if(!ok)blank.after('（你的答案 '+(value||'未填')+'）')
}
function phraseGap(w,i=0){
  const candidates=[]
  for(const pair of (w.entry?.phrases||'').split('；')){
    const [sentence,hint]=pair.split(/ (?=[一-龥…])/)
    if(!hint)continue
    const g=gap({en:w.en,sentence},i)
    if(g)candidates.push({...g,hint})
  }
  if(candidates.length)return candidates[w.log.filter(l=>l.mode===7).length%candidates.length]
}
function clozeRound(items,m,sample,done,continuous){
  const forms=items.map(w=>m===6?nextForm(w):null)
  const gaps=items.map((w,i)=>m===6?formGap(forms[i],i):m===7?phraseGap(w,i):gap(w,i))
  main.innerHTML=`<section class="quiz cloze"><div class="row"><small>${continuous?'不限量 · ':''}${sample?'示例 · ':''}${modes[m]}</small><button id="quit">退出</button></div>
  <p>每条短线填一个字母，填满自动跳到下一空。</p>
  <form>${items.map((w,i)=>`<div class="exercise">
    ${m===6?`<span>提示词　<b>${esc(w.en)}</b> · ${esc(w.zh)}　→　${esc(forms[i].meaning.split(' · ')[0].split(' ')[0])}</span>`:''}
    ${m===7?`<span>搭配　${esc(gaps[i].hint)}</span>`:''}
    <div class="sentence">${gaps[i].html}</div></div>`).join('')}
    <button class="primary">核对答案</button></form></section>`
  $('#quit').onclick=()=>go(1)
  const form=main.querySelector('form')
  const inputs=connectBlanks(form,gaps)
  form.onsubmit=e=>{
    e.preventDefault()
    form.onsubmit=null
    const wrong=[]
    const blocks=main.querySelectorAll('.exercise')
    items.forEach((w,i)=>{
      const g=gaps[i],input=inputs[i]
      const ok=fitsGap(g,input.value)
      if(!ok)wrong.push(w)
      remember(w,m,ok?2:0,sample,m===6?forms[i].word:g.answer)
      showSolution(input,g,ok)
      blocks[i].insertAdjacentHTML('beforeend',`<details><summary>${ok?'✓':'再记一次'}　${esc(g.term)} · 补入 ${esc(g.answer)}</summary>
        <p>${esc(w.en)}　${esc(w.zh)}</p><button type="button" class="sound">▷ 听读音</button>
        ${phraseView(w)}${familyView(w)}${contextHtml(w)}</details>`)
      blocks[i].querySelector('.sound').onclick=()=>speak(g.term)
    })
    form.querySelector('button.primary').remove()
    form.insertAdjacentHTML('afterend','<button class="primary" id="next">继续 →</button>')
    $('#next').onclick=()=>done(wrong)
    window.scrollTo(0,0)
  }
}
function completion(sentence,term,offset,i=0){
  const parts=Array.from(term.matchAll(/[a-z]{2,}/ig))
  if(!parts.length||offset<0)return
  const part=parts.sort((a,b)=>b[0].length-a[0].length)[0]
  const start=offset+part.index
  const word=part[0]
  const {prefix,answer}=splitLetters(word)
  const html=esc(sentence.slice(0,start))+
    inlineBlank({prefix,answer},i)+
    esc(sentence.slice(start+word.length))
  return {html,prefix,answer,word,term,sentence}
}
function gap(w,i=0){
  if(!/^[a-z]+(?: [a-z]+)*$/i.test(w.en))return
  const re=new RegExp('\\b'+w.en+'\\b','ig')
  const hits=Array.from(w.sentence.matchAll(re))
  if(hits.length!==1)return
  return completion(w.sentence,hits[0][0],hits[0].index,i)
}
function formGap(f,i=0){
  if(!f||f.example.split('___').length!==2)return
  return completion(f.example.replace('___',f.word),f.word,f.example.indexOf('___'),i)
}
function fitsGap(g,answer){
  const value=norm(answer)
  return [g.answer,g.word,g.term||g.word].some(x=>norm(x)===value)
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
// Keep the same word objects so the second pass sees the first answer.
function mixedBatch(words){
  return words.concat(words)
}
function mixedMode(w,position){
  const rotation=[2]
  if(gap(w))rotation.push(0)
  rotation.push(3)
  if(phraseGap(w))rotation.push(7)
  rotation.push(1)
  if(nextForm(w))rotation.push(6)
  rotation.push(5)
  if(window.speechSynthesis)rotation.push(4)
  // Prefer the least recently practiced format, even after a mistake.
  const history=w.log.map(l=>l.mode)
  const last=rotation.indexOf(history.at(-1))
  const start=last<0?position%rotation.length:(last+1)%rotation.length
  const ordered=rotation.slice(start).concat(rotation.slice(0,start))
  return ordered.reduce((best,m)=>history.lastIndexOf(m)<history.lastIndexOf(best)?m:best)
}
function practice(items,mode,size,priority,sample,pool){
  let queue=shuffle([...items])
  if(priority){
    const rank=w=>w.due>Date.now()?3:w.log.at(-1)?.ok===false?0:w.log.length?1:2
    queue.sort((a,b)=>rank(a)-rank(b)||a.due-b.due)
  }
  const continuous=size===Infinity?continuousPicker(queue):null
  if(continuous)queue=[]
  else queue=mode===-1?mixedBatch(queue.slice(0,size)):queue.slice(0,size)
  let index=0,missed=[],completed=0
  function next(){
    window.scrollTo(0,0)
    if(continuous&&index===queue.length){
      completed+=index
      index=0
      queue=mode===-1?mixedBatch(continuous(5)):continuous([0,6,7].includes(mode)?5:1)
    }
    const w=queue[index]
    if(!w){
      main.innerHTML=`<section class="quiz"><h1>本轮复习结束</h1><p>${sample?'示例未写入个人记录。':missed.length?'下次优先复习这些单词。':'已安排下次复习。'}</p>${missed.map(x=>'<p>'+esc(x.en)+'　'+esc(x.zh)+'</p>').join('')}${missed.length?'<button class="primary" id="retry">只练错词 →</button> ':''}<button id="back">返回复习</button></section>`
      if(missed.length)$('#retry').onclick=()=>practice(missed,mode,missed.length,false,sample,pool)
      $('#back').onclick=()=>go(1)
      return
    }
    const m=mode===-1?mixedMode(w,completed+index):mode
    const advance=()=>{index++;next()}
    if(m===0||m===6||m===7){
      const batch=mode===-1?[w]:queue
      return clozeRound(batch,m,sample,wrong=>{
        if(!continuous)missed.push(...wrong.filter(x=>!missed.includes(x)))
        index+=batch.length
        next()
      },continuous)
    }
    if(m===5){
      main.innerHTML=`<section class="quiz flash"><div class="row"><small>${continuous?'不限量 · ':''}语境闪卡</small><button id="quit">退出</button></div>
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
          if(!continuous&&!r&&!missed.includes(w))missed.push(w)
          advance()
        })
      }
      $('#flip').focus()
      return
    }
    const field=m===2?'zh':'en', target=w[field]
    const choices=shuffle([...new Set(pool.filter(x=>x.zh!==w.zh).map(x=>x[field]))]).slice(0,3)
    const pick=(m===2||m===3)&&choices.length>0
    const prompt=[null,w.zh,w.en,w.zh,'听发音，写出完整单词'][m]
    main.innerHTML=`<section class="quiz"><div class="row"><small>${continuous?'不限量 · ':''}${sample?'示例 · ':''}${modes[m]}</small><button id="quit">退出</button></div>
    <h2 class="focusWord">${esc(prompt)}</h2>
    ${m===2?'<button id="listen">▷ 听读音</button>':''}
    ${m===4?'<button id="audio">▷ 播放发音</button><p id="hint"></p>':''}
    <form class="${pick?'answers':''}">${pick?shuffle([...choices,target]).map((c,i)=>`<button type="button" class="choice" data-key="${i+1}">${esc(c)}</button>`).join(''):`<input id="answer" autocomplete="off" spellcheck="false" placeholder="${m===2?'输入词库中的中文释义':'输入完整英文'}"><button class="primary">提交</button>`} <button type="button" id="pass">不会，查看答案</button></form><div id="result"></div></section>`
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
      const ok=norm(answer)===norm(target)||(m===2&&!pick&&answer.trim()&&target.split(/[，、；]/).some(s=>norm(s)===norm(answer)))
      remember(w,m,ok?2:0,sample,target)
      if(!continuous&&!ok&&!missed.includes(w))missed.push(w)
      $('form').remove()
      const typed=norm(answer),expected=norm(target)
      const correction=!ok&&answer?`<p>你的答案　<del>${esc(answer)}</del></p><p>正确答案　<strong>${Array.from(expected).map((c,i)=>typed[i]===c?esc(c):'<mark>'+esc(c)+'</mark>').join('')}</strong></p>`:''
      $('#result').className=ok?'correct':'mistake'
      $('#result').innerHTML=`${correction}<h3>${ok?'答对了':'再记一次'} · ${esc(w.en)}　${esc(w.zh)}</h3><p>${esc(w.sentence)}</p> ${phraseView(w)}${familyView(w)}${contextHtml(w)}<button class="primary" id="next">${!continuous&&index+1===queue.length?'查看结果':'下一题 →'}</button>`
      $('#result').insertAdjacentHTML('afterbegin','<button id="pronounce">▷ 听读音</button>')
      $('#pronounce').onclick=()=>speak(w.en)
      $('#next').onclick=advance
      if(!ok){
        const spelling=w.en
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
        return inlineBlank(answers.at(-1),answers.length-1)
      }
    })())
    if(!answers.length)return $('#error').textContent='请填写至少两句英文，用英文句号和空格分隔。'
    localStorage.setItem('zeyu-vocab.passage',source)
    dialog.close()
    main.innerHTML=`<section class="quiz"><div class="row"><small>段落补全 · ${answers.length} 空</small><button id="quit">退出</button></div><form><div class="passage">${html}</div><button class="primary">核对答案</button></form><div id="result"></div></section>`
    $('#quit').onclick=()=>go(1)
    const form=main.querySelector('form')
    const inputs=connectBlanks(form,answers)
    form.onsubmit=e=>{
      e.preventDefault()
      form.onsubmit=null
      inputs.forEach((input,i)=>{
        const g=answers[i]
        showSolution(input,g,fitsGap({...g,term:g.word},input.value))
      })
      $('form button').remove()
      $('#result').innerHTML=`<h2>参考原文</h2><p>${esc(source)}</p><button id="again">再练一篇</button>`
      $('#again').onclick=passage
    }

  }
}
