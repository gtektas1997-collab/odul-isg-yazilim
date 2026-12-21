const tmp=require('fs').mkdtempSync(require('path').join(require('os').tmpdir(),'isg360-')),fs=require('fs'),assert=require('assert'),vm=require('vm');
let dom={},context={tmp,document:{getElementById:id=>dom[id]??={value:''}},localStorage:{getItem:()=>null},JSZip:require('./jszip.min.js'),assert,fs,console};
vm.runInNewContext(fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]+`
(async()=>{
for(let t=0;t<7;t++){
let v=Object.fromEntries(names(t).map(n=>[n,'Örnek & Çelik']));
Object.assign(v,{Olasılık:'4',Şiddet:'5',Durum:'Açık',Termin:'2026-01-02'});
let r={t,id:'abc',v};assert(valid(r));assert(overdue(v,'2026-01-03'));assert(!overdue(v,'2026-01-02'));assert(!overdue({...v,Durum:'Tamamlandı'},'2026-01-03'));
rows=[r];tab(t);assert.equal(visible.length,1);assert($('list').innerHTML.includes('&amp;'));
if(!t){assert.equal(rating(v),20);assert.equal(dof(v).Öneri,v.Önlem);assert.equal(data()[1][7],20)}
for(let word of [true,false])fs.writeFileSync(tmp+'/isg360test'+t+(word?'.docx':'.xlsx'),new Uint8Array(await(await office(word,data(),types[t])).arrayBuffer()))
}
console.log('7 modül, 14 çıktı başarılı')})()`,context)
