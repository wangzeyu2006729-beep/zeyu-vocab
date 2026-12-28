const $=s=>document.querySelector(s)
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const norm=s=>s.normalize('NFKC').trim().replace(/\s+/g,' ').toLowerCase()
const options=items=>items.map(x=>`<option>${esc(x)}</option>`).join('')
const key='zeyu-vocab.v1'
const read=()=>JSON.parse(localStorage.getItem(key)||'{"words":[]}')
function update(fn){
  const db=read()
  fn(db)
  localStorage.setItem(key,JSON.stringify(db))
}
function addWord(db,w){
  const old=db.words.find(x=>norm(x.en)===norm(w.en))
  if(old){
    for(const k of ['zh','sentence','source']) if(!old[k] && w[k])old[k]=w[k]
    return false
  }
  db.words.unshift({...w,log:[],due:0,level:0})
  return true
}
const wordFields='<label>英文<input id="en" maxlength="100"></label><label>中文释义<input id="zh"></label><label>英文例句（可选，含目标词原形）<textarea id="sentence"></textarea></label><label>来源（可选）<input id="source"></label>'
const values=ids=>Object.fromEntries(ids.split(' ').map(k=>[k,$('#'+k).value.trim()]))
