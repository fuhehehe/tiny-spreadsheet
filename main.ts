import fs from'node:fs';
const I='/input',O='/output';
const M=Math,R=c=>({e:c}),$=v=>v?.e!==undefined,U=R(1);
const EC='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ');
const L=['^','*/','+-','&','=<> < > <= >='];
const cc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const TR=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2})(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),:]))/y;
function P(s){
TR.lastIndex=0;
let m=TR.exec(s),c;
const nx=()=>(c=m,m=TR.exec(s),c);
const is=v=>m&&m[5]==v;
const ex=i=>{let a=i?ex(i-1):pc();while(L[i].includes(m?.[5])){const o=m[5];nx();a=['b',o,a,i?ex(i-1):pc()]}return a};
const pc=()=>{let a=is('-')||is('+')?['n',m[5],(nx(),pc())]:prim();for(;is('%');nx())a=['p',a];return a};
const prim=()=>{
const t=nx();
if(t[1])return['l',+t[1]];
if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){const a=cc(t[3].replaceAll('$',''));if(is(':')){nx();const b=cc(m[3].replaceAll('$',''));nx();return['g',M.min(a[0],b[0]),M.min(a[1],b[1]),M.max(a[0],b[0]),M.max(a[1],b[1])]}return['r',a[0],a[1]]}
if(t[4]){const w=t[4].toUpperCase();if(is('(')){nx();const a=[];while(!is(')')){a.push(ex(4));if(is(','))nx()}nx();return['f',w,a]}if(w=='TRUE'||w=='FALSE')return['l',w[0]=='T'];return['w',w]}
const e=ex(4);nx();return e;
};
return ex(4);
}
function B(text){
const D={};
for(const[,ref,s]of text.matchAll(/([A-Z]\d+)\t(.*)/g)){
const[c,r]=cc(ref),x={c,r,f:ref};
if(s[0]=='=')x.a=P(s.slice(1));
else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
D[r*32+c]=x;
}
const S=Object.values(D).filter(x=>x.a);
const cl=(n,o)=>{
const k=n[0];
if(k=='r'){const x=D[n[2]*32+n[1]];if(x&&x.a)o.add(x)}
else if(k=='g'){for(const x of S)if(x.c>=n[1]&&x.c<=n[3]&&x.r>=n[2]&&x.r<=n[4])o.add(x)}
else for(const x of n)if(Array.isArray(x))cl(x,o);
};
const K=new Set();
for(const f of S){
const s=new Set,q=[f];
while(q.length){
const o=new Set();
cl(q.pop().a,o);
for(const w of o)if(w===f)K.add(f);else if(!s.has(w)){s.add(w);q.push(w)}
}
}
const tN=v=>{if(typeof v!='string')return typeof v=='number'?v:$(v)?v:v===null?0:+v;const m=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);return m?m[2]?+m[1]/100:+m[1]:U};
const tT=v=>typeof v=='string'?v:$(v)?v:v===null?'':typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const tB=v=>typeof v=='boolean'?v:$(v)?v:v===null?0:typeof v=='number'?!!v:{TRUE:1,FALSE:0}[v.toUpperCase()]??U;
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const o2=(a,b)=>{
const d=(x,y)=>x??(typeof y=='number'?0:typeof y=='string'?'':false);
a=d(a,b);b=d(b,a);
const x=rk(a),y=rk(b);
if(x!=y)return x<y?-1:1;
x==1&&(a=a.toLowerCase(),b=b.toLowerCase());
return a<b?-1:a>b?1:0;
};
const Q=x=>x*0==0?x:R(5);
const W=a=>{const v=tN(ev(a));return $(v)?v:M.trunc(v)};
const ck2=(f,l,h)=>(a,b)=>a.length<l||a.length>h?U:f(a,b);
const rc=n=>n[0]=='g'?n.slice(1):n[0]=='r'?[n[1],n[2],n[1],n[2]]:0;
const V=(c,r)=>{
const x=D[r*32+c];
if(!x)return null;
if(!x.a)return x.v;
if(K.has(x))return R(6);
x.v??=ev(x.a)??0;
return x.v;
};
const C=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(V(c,r));return o};
const N=a=>{const o=[];for(const n of a){const q=rc(n);if(q)for(const v of C(q)){if($(v))return v;if(typeof v=='number')o.push(v)}else{const v=tN(ev(n));if($(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{
let f=-1;
for(let k=0;k<l.length;k++){
const x=l[k];
if(x===null||$(x)||rk(x)!=rk(v))continue;
const o=o2(x,v);
if(!t){if(!o)return k}
else if(o*t<=0)f=k;
else break;
}
return f;
};
const sm=x=>x.reduce((s,y)=>s+y,0);
const ag=(a,f,z)=>{const x=N(a);return $(x)?x:x.length?f(x):z};
const sd=ck2((a,l)=>{
const t=tT(ev(a[0]));
if($(t))return t;
const n=a[1]?W(a[1]):1;
if($(n))return n;
if(n<0)return U;
return l?t.slice(0,n):n==0?'':t.slice(-n);
},1,2);
const pt=ck2((a,k)=>{
let n=tN(ev(a[0]));
if($(n))return n;
n|=0;
if(n<61||n>2958465)return R(5);
const t=new Date((n-25569)*864e5);
return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k];
},1,1);
const F={
SUM:a=>ag(a,x=>Q(sm(x)),0),
AVERAGE:a=>ag(a,x=>Q(sm(x)/x.length),R(0)),
MIN:a=>ag(a,x=>M.min(...x),0),
MAX:a=>ag(a,x=>M.max(...x),0),
COUNT:a=>{
let n=0;
for(const x of a){
const q=rc(x);
if(q){for(const v of C(q))typeof v=='number'&&n++;continue}
const v=ev(x);
if(typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!$(tN(v)))n++;
}
return n;
},
IF:ck2(a=>{
const c=tB(ev(a[0]));
if($(c))return c;
return c?ev(a[1]):a[2]?ev(a[2]):false;
},2,3),
VLOOKUP:ck2(a=>{
const v=ev(a[0]);
if($(v))return v;
if(v==null)return R(4);
const q=rc(a[1]);
if(!q)return U;
const col=W(a[2]);
if($(col))return col;
const ap=a[3]?tB(ev(a[3])):1;
if($(ap))return ap;
if(col<1||col>q[2]-q[0]+1)return R(col<1?1:2);
const k=lk(v,C([q[0],q[1],q[0],q[3]]),ap);
if(k<0)return R(4);
return V(q[0]+col-1,q[1]+k);
},3,4),
INDEX:ck2(a=>{
const q=rc(a[0]);
if(!q)return U;
let row=W(a[1]),col=1;
if($(row))return row;
if(a[2]){col=W(a[2]);if($(col))return col}
else if(q[1]==q[3]&&q[2]>q[0]){col=row;row=1}
if(row<1||col<1)return U;
if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)return R(2);
return V(q[0]+col-1,q[1]+row-1);
},2,3),
MATCH:ck2(a=>{
const v=ev(a[0]);
if($(v))return v;
if(v==null)return R(4);
const q=rc(a[1]);
if(!q)return U;
let t=a[2]?W(a[2]):1;
if($(t))return t;
t=M.sign(t);
if(q[1]!=q[3]&&q[0]!=q[2])return R(4);
const k=lk(v,C(q),t);
return k<0?R(4):k+1;
},2,3),
CONCAT:a=>{
let s='';
for(const n of a){
const q=rc(n);
for(const v of q?C(q):[ev(n)]){
const t=tT(v);
if($(t))return t;
s+=t;
}
}
return s;
},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:ck2(a=>{
const t=tT(ev(a[0]));
return $(t)?t:t.length;
},1,1),
DATE:ck2(a=>{
const p=a.map(W),e=p.find($);
if(e)return e;
const[y,m,d]=p;
if(y<1900||y>9999)return R(5);
const mo=y*12+m-1,yy=M.floor(mo/12),s=Date.UTC(yy+400,mo-yy*12,1)/864e5-120528+d-1;
return!(s>=61&&s<=2958465)?R(5):s;
},3,3),
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2),
};
function ev(n){
const k=n[0];
if(k=='l')return n[1];
if(k=='r')return V(n[1],n[2]);
if(k=='g')return U;
if(k=='w')return R(3);
if(k=='n'){const v=ev(n[2]),x=tN(v);return n[1]=='+'?v:$(x)?x:-x||0}
if(k=='p'){const x=tN(ev(n[1]));return $(x)?x:x/100}
if(k=='f'){const f=F[n[1]];return f?f(n[2]):R(3)}
const a=ev(n[2]),b=ev(n[3]),o=n[1];
if(o=='&'){const s=tT(a);if($(s))return s;const t=tT(b);return $(t)?t:s+t}
if(o>'/'&&o<'A'){if($(a))return a;if($(b))return b;const d=o2(a,b);return eval('d'+(o=='='?'==':o=='<>'?'!=':o)+'0')}
const x=tN(a);
if($(x))return x;
const y=tN(b);
if($(y))return y;
if(o=='/')return y==0?R(0):Q(x/y);
if(o!='^')return Q(o=='+'?x+y:o=='-'?x-y:x*y);
if(!x)return y?y<0?R(0):0:R(5);
const p=x**y;
return p!=p?R(5):Q(p);
}
return S.map(x=>{
const v=V(x.c,x.r);
return x.f+'\t'+($(v)?EC[v.e]:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):''+v)+'\n';
}).join('');
}
for(const d of fs.readdirSync(I))fs.mkdirSync(O+'/'+d,{recursive:true}),fs.writeFileSync(O+'/'+d+'/values.txt',B(fs.readFileSync(I+'/'+d+'/workbook.txt','utf8')));
