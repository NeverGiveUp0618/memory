const fs = require('fs');
const vm = require('vm');
const assert = require('assert');
const path = require('path');
const nodes = {};
for (const id of ['summary','status','cards','phase','kind','search']) {
  nodes[id] = {value:'',innerHTML:'',textContent:'',listeners:{},addEventListener(k,fn){this.listeners[k]=fn;}};
}
nodes.kind.value = '';
const players = [], spoken = [];
class FakeAudio {
  constructor(src) { this.src=src; players.push(this); }
  play() { return new Promise((resolve,reject) => {this.resolve=resolve;this.reject=reject;}); }
  pause() { if (this.reject) this.reject(Object.assign(new Error('paused'),{name:'AbortError'})); }
}
const card = (word,kind,phase) => ({id:word,track:'k12',subject:'英语',front:word,phase,term:phase,detail:'n. 示例',sceneMnemonic:{kind,ready:true,recall:'回想刚才的场景，要用哪个英文词？',cue:kind==='sound-scene'?'提示':'Open the dictionary.',scene:'一个与这个词的含义直接有关的具体生活情景。',link:'与词义相连。'}});
const context = vm.createContext({window:{MEMORY_PRACTICE_DATA:[card('strong','sound-scene','小学'),card('dictionary','context-scene','初中')],speechSynthesis:{cancel(){},speak(u){spoken.push(u.text);}}},document:{getElementById:id=>nodes[id]},Audio:FakeAudio,SpeechSynthesisUtterance:function(text){this.text=text;},encodeURIComponent});
vm.runInContext(fs.readFileSync(path.join(__dirname,'../js/english-scenes.js'),'utf8'),context);
assert.ok(nodes.cards.innerHTML.includes('strong'));
assert.ok(nodes.cards.innerHTML.includes('dictionary'),'默认必须显示完成的情境助记');
assert.ok(nodes.summary.innerHTML.includes('2/2'),'完成数应覆盖所有方法');
nodes.kind.value='context-scene';nodes.kind.listeners.change();
assert.ok(nodes.cards.innerHTML.includes('dictionary'));
assert.ok(!nodes.cards.innerHTML.includes('strong'));
nodes.kind.value='';nodes.phase.value='初中';nodes.search.value='dictionary';nodes.search.listeners.input();
assert.ok(nodes.cards.innerHTML.includes('dictionary'));
assert.ok(!nodes.cards.innerHTML.includes('strong'));
const recall = id => nodes.cards.listeners.click({target:{closest(){return {dataset:{recall:id}};}}});
recall('dictionary');
assert.ok(nodes.cards.innerHTML.includes('显示答案'));
assert.strictEqual(nodes.search.hidden,true,'回想时搜索栏也不能显示目标词');
assert.ok(!nodes.cards.innerHTML.includes('Open the dictionary.'),'回想时必须遮住提示、例句与英文答案');
assert.ok(!nodes.cards.innerHTML.includes('>dictionary<'),'回想时必须遮住单词标题');
recall('dictionary');
assert.ok(nodes.cards.innerHTML.includes('Open the dictionary.'),'显示答案应恢复完整助记');
assert.strictEqual(nodes.search.hidden,false,'结束回想应恢复搜索栏');
recall('dictionary');
nodes.phase.value='小学';nodes.phase.listeners.change();
assert.strictEqual(nodes.search.hidden,false,'切换筛选后应退出回想，不能留下不可恢复的隐藏搜索栏');
const click = word => nodes.cards.listeners.click({target:{closest(){return {dataset:{word}};}}});
(async () => {
  click('strong'); click('dictionary');
  await Promise.resolve(); await Promise.resolve();
  assert.strictEqual(spoken.length,0,'切词主动暂停旧音频不能触发旧词降级朗读');
  players[1].reject(new Error('network failed'));
  await Promise.resolve(); await Promise.resolve();
  assert.deepStrictEqual(spoken,['dictionary'],'当前词播放失败才降级朗读');
  players[1].onerror(new Error('second error'));
  assert.deepStrictEqual(spoken,['dictionary'],'重复错误不能重复朗读');
  console.log('ENGLISH SCENES CHECKS PASSED: filtering, stale audio cancellation, current-word fallback');
})().catch(e=>{console.error(e);process.exitCode=1;});
