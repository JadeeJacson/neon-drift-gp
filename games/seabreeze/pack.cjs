// The standalone edition needs neither a web server nor the enclosing lobby.
const fs = require('node:fs');
const path = require('node:path');
const read = name => fs.readFileSync(path.join(__dirname,name),'utf8');
const scripts = [];
const html = read('index.html')
  .replace('<link rel="stylesheet" href="airmail.css">',()=>'<style>\n'+read('airmail.css')+'\n</style>')
  .replace(/<script defer src="([^"]+\.js)"><\/script>/g,(_,name)=>{
    scripts.push('<script>\n'+read(name).replace(/<\/script/gi,'<\\/script')+'\n</script>');
    return '';
  })
  .replace(/<a id="lobby"[^>]*>.*?<\/a>/,
    '<span id="lobby" style="display:inline-flex;align-items:center;font-weight:700;padding:0 16px;gap:7px"><svg><use href="#mail"/></svg> AIR MAIL 13</span>')
  .replace('</body>',()=>scripts.join('\n')+'\n</body>');
if(scripts.length!==3 || /(?:src|href)="[^#]/.test(html)) throw Error('Unexpected standalone dependency');
const file=path.join(__dirname,'海风邮局.html');
fs.writeFileSync(file,html);
console.log(file,fs.statSync(file).size,'bytes');
