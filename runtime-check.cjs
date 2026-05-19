const fs = require('fs');
const vm = require('vm');
function el(){ return { textContent:'', innerHTML:'', value:'all', dataset:{}, classList:{toggle(){}, add(){}}, style:{}, matches(){return false}, addEventListener(){}, appendChild(){}, remove(){}, closest(){return null} }; }
const elems = new Map();
['#departmentList','#qualityList','#qualityDepartment','#qualitySummary','#qualityConclusion','#sectionSummary','#criteriaList','[data-refresh-status]','#generalStats','#formulaStats','#mergedCriteriaCharts','#satisfactionQuality'].forEach(s=>elems.set(s,el()));
const doc = { activeElement: el(), head: el(), createElement(){return el()}, querySelector(sel){return elems.get(sel)||el()}, querySelectorAll(sel){return [el(),el()]}};
const context = { window:{}, document:doc, localStorage:{getItem(){return null}, setItem(){}}, setInterval(){}, Date, Number, String, console, encodeURIComponent, decodeURIComponent };
context.window = context;
vm.createContext(context);
vm.runInContext(fs.readFileSync('quality-dataset.generated.js','utf8'), context);
vm.runInContext(fs.readFileSync('script.js','utf8'), context);
console.log('runtime ok', elems.get('#satisfactionQuality').innerHTML.length);
