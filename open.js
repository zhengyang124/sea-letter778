(async function(){
const el=document.querySelector('#state'),retry=document.querySelector('#retry');
retry.onclick=()=>location.reload();
window.addEventListener('hashchange',()=>location.reload(),{once:true});
const fragment=location.hash.slice(1).split(/[?&#]/)[0];
if(!/^[\w-]{43}$/.test(fragment)){el.textContent='如果链接没有复制完整，请粘贴收到的整条链接。';
document.getElementById('paste').hidden=false;
document.getElementById('read').onclick=()=>{
 const input=document.getElementById('whole'), m=input.value.match(/#([\w-]{43})(?![\w-])/);
 input.value='';
 if(m){location.hash=m[1]}else{el.textContent='没有找到 # 后面的部分，请复制整条链接。'}
};

return;}
if(!window.crypto||!crypto.subtle){el.textContent='请复制完整链接，粘贴到手机浏览器打开。';return}
try{
 const b=atob(fragment.replace(/-/g,'+').replace(/_/g,'/')+'=');
 const k=await crypto.subtle.importKey('raw',Uint8Array.from(b,v=>v.charCodeAt(0)),'AES-GCM',false,['decrypt']);
 const res=await fetch('./pages.bin',{credentials:'same-origin',referrerPolicy:'no-referrer'});
 if(!res.ok)throw Error();
 const bytes=new Uint8Array(await res.arrayBuffer());
 const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.slice(0,12)},k,bytes.slice(12));
 const contents=new TextDecoder('utf-8',{fatal:true}).decode(plain);
 document.open();
 document.write(contents);
 document.close();
}catch(e){el.textContent='暂时没能打开。请检查网络和链接是否完整。';retry.hidden=false}
})();
