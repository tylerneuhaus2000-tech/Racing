// node extract-def.cjs <track-id> <out.js>  – zieht eine Track-Definition aus assets/tracks.js als TRACKS.push({...})-Datei
const vm=require('vm'),fs=require('fs'),path=require('path');const c={console};vm.createContext(c);
vm.runInContext(fs.readFileSync(path.join(__dirname,'../../assets/tracks.js'),'utf8')+'\n;globalThis.__T=TRACKS;',c);
const t=c.__T.find(x=>x.id===process.argv[2]);if(!t)throw new Error('id?');fs.writeFileSync(process.argv[3],'TRACKS.push('+JSON.stringify(t)+');');console.log(Object.keys(t).join(','),t.pts.length);
