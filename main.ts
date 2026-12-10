f=require('fs'),n=f.globSync('/input/*')[0],s=f.readFileSync(n)+''
f.writeFileSync(n.replace(/in(?=put|$)/g,'out'),s.replace(/.*\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))