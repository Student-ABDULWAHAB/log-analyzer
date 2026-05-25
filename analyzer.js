const fs=require('fs');
const parseLog=require('./parser');

const file=process.argv[2];

if(!file){
console.log('Usage: node analyzer.js logs.txt');
process.exit();
}

const data=fs.readFileSync(file,'utf8').split('\n');

let malformed=0;
let total=0;
let response=[];
let endpoints={};
let errors={};

for(let line of data){
const parsed=parseLog(line);

if(!parsed){
malformed++;
continue;
}

total++;
response.push(parsed.time);

endpoints[parsed.path]=(endpoints[parsed.path]||0)+1;

if(parsed.status>=400){
errors[parsed.status]=(errors[parsed.status]||0)+1;
}
}

const avg=response.length?
(response.reduce((a,b)=>a+b,0)/response.length).toFixed(2):0;

console.log('\n===== REPORT =====');
console.log('Total Requests:',total);
console.log('Malformed:',malformed);
console.log('Average Response:',avg+'ms');
console.log('\nTop Endpoints:');
Object.entries(endpoints)
.sort((a,b)=>b[1]-a[1])
.slice(0,10)
.forEach(x=>console.log(x[0],':',x[1]));

console.log('\nErrors:');
Object.entries(errors)
.forEach(x=>console.log(x[0],':',x[1]));