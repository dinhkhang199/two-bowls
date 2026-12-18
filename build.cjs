const f=require('fs'),read=p=>f.readFileSync(__dirname+'/'+p,'utf8');
f.writeFileSync(__dirname+'/index.html',read('view.html').replace('/*MODEL*/',()=>read('model.js')).replace('/*PANELS*/',()=>read('panels.js')));
