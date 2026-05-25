module.exports=function(line){

if(!line||line.trim()==='') return null;

try{

line=line.trim();

if(line.startsWith('{')){
const j=JSON.parse(line);
return{
path:j.path||'/unknown',
status:Number(j.status)||0,
time:Number(j.response)||0
}
}

const regex=/\S+\s+\S+\s+(GET|POST|PUT|DELETE)\s+(\S+)\s+([0-9-]+)\s+([0-9.]+)(ms|s)?/

const m=line.match(regex);

if(!m) return null;

let time=parseFloat(m[4]);

if(m[5]==='s'){
time=time*1000;
}return{
path:m[2],
status:m[3]=='-'?0:Number(m[3]),
time
}

}catch{
return null;
}
}