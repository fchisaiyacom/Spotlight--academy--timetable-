(()=>{"use strict";})();
const KEY="spotlightAcademyV1",days=["Monday","Tuesday","Wednesday","Thursday","Friday"];
const blank={school:{name:"Spotlight Academy",motto:"Strive for excellence",logo:"",pin:"1234",primary:"#102a56",gold:"#d5a63a",start:"08:00",end:"15:00",period:40,breakTime:"10:00",breakMins:20,lunch:"12:00",lunchMins:40,sport:"Friday"},teachers:[],classes:[],subjects:[],lessons:[],exams:[],duties:[],history:[],demo:false,lastBackup:"",trialStart:"",licenseKey:"",licenseExpiry:"",lastSync:""};
let d=load(),admin=false,page="Dashboard";
d={...structuredClone(blank),...d};d.school={...blank.school,...(d.school||{})};
if(!d.trialStart){d.trialStart=new Date().toISOString();save()}
function load(){try{return {...blank,...JSON.parse(localStorage.getItem(KEY))}}catch(e){return structuredClone(blank)}}
function save(){localStorage.setItem(KEY,JSON.stringify(d))}
function log(a,b){d.history.unshift({date:new Date().toLocaleString(),action:a,detail:b});d.history=d.history.slice(0,200);save()}
function $(x){return document.getElementById(x)}
function esc(x){return String(x??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function id(){return Date.now().toString(36)+Math.random().toString(36).slice(2,6)}
function say(x){$("toast").textContent=x;$("toast").style.display="block";setTimeout(()=>$("toast").style.display="none",3000)}
function n(a,k){let f=a.find(x=>x.id===k);return f?f.name:"—"}
function timeNum(t){let a=(t||"0:0").split(":").map(Number);return a[0]*60+a[1]}
function fmt(m){return String(Math.floor(m/60)).padStart(2,"0")+":"+String(m%60).padStart(2,"0")}let st=document.createElement("style");st.textContent="body{font-family:Arial;background:#f4f6fb}aside{background:linear-gradient(180deg,var(--navy),#071831)!important;color:#fff}aside button.active{background:var(--gold)!important;color:#102a56!important;font-weight:bold}.panel,.card{background:#fff;border-radius:16px;box-shadow:0 3px 14px #102a5618;border-top:4px solid var(--gold)}button{background:var(--navy);color:#fff;border:0;border-radius:10px;padding:10px 14px}button.gold{background:var(--gold);color:#102a56;font-weight:bold}button.secondary{background:#e8edf7;color:#102a56}button.danger{background:#b42318}th{background:var(--navy)!important;color:#fff!important}input,select{border:1px solid #cbd5e1;border-radius:9px;padding:10px}@media print{@page{size:A3 landscape;margin:10mm}aside,header,.no-print,#toast{display:none!important}main{margin:0!important}.daygrid{display:grid!important;grid-template-columns:repeat(5,1fr)!important}.single .daygrid,.single .head{display:none!important}}.printhead{text-align:center;padding:14px;border-bottom:4px solid var(--gold);margin-bottom:12px}.printhead img{max-height:80px}.printhead h1{color:var(--navy)}";document.head.appendChild(st);
function hash(s){let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h.toString(36).toUpperCase().slice(-6).padStart(6,"0")}
function makeKey(name,exp){return "SA-"+exp.replace(/-/g,"")+"-"+hash(name.trim().toLowerCase()+exp+"SPOTLIGHT2026")}
function trialLeft(){return 14-Math.floor((Date.now()-new Date(d.trialStart))/86400000)}
function isLicensed(){return d.demo||(d.licenseExpiry&&new Date(d.licenseExpiry+"T23:59:59")>new Date())||trialLeft()>0}
function licenseText(){if(d.licenseExpiry&&new Date(d.licenseExpiry+"T23:59:59")>new Date())return "✅ Licensed until "+d.licenseExpiry;if(trialLeft()>0)return "🎓 Trial: "+trialLeft()+" day(s) left";return "⚠️ License expired. Activate in Settings."}
function licenseBanner(){return `<div class="notice">${licenseText()}</div>`}
function licensePanel(){return `<div class="panel"><h3>License / Trial</h3><p>${licenseText()}</p><label>License key</label><input id="licenseInput" value="${esc(d.licenseKey)}" placeholder="SA-YYYYMMDD-XXXXXX"><p><button type="button" id="activateLicense" class="gold">Activate License</button></p></div>`}
function slots(){let o=[],t=timeNum(d.school.start),e=timeNum(d.school.end),p=+d.school.period||40,num=1;while(t+p<=e&&num<=14){let b=timeNum(d.school.breakTime),l=timeNum(d.school.lunch);if(t>=b&&t<b+ +d.school.breakMins){t=b+ +d.school.breakMins;continue}if(t>=l&&t<l+ +d.school.lunchMins){t=l+ +d.school.lunchMins;continue}if(t<b&&t+p>b){t=b+ +d.school.breakMins;continue}if(t<l&&t+p>l){t=l+ +d.school.lunchMins;continue}o.push({num:num,start:fmt(t),end:fmt(t+p)});t+=p;num++}return o}
function teacherLoad(t){return d.lessons.filter(l=>l.teacherId===t).reduce((s,l)=>s+(l.doublePeriod?2:1),0)}
function printHead(t){return `<div class="printhead">${d.school.logo?`<img src="${esc(d.school.logo)}">`:""}<h1>${esc(d.school.name)}</h1><div>${esc(d.school.motto)}</div><h2>${esc(t)}</h2></div>`}
function showPrint(t,h){$("view").innerHTML='<button id="backBtn" class="no-print secondary">← Back</button>'+printHead(t)+h;setTimeout(()=>print(),150)}
function backupReminder(){if(!d.lastBackup)return `<div class="notice">⚠️ No backup yet. Go to Data & backup.</div>`;let x=Math.floor((Date.now()-new Date(d.lastBackup))/86400000);return x>=7?`<div class="notice">⚠️ Last backup ${x} days ago.</div>`:`<div class="notice ok">✅ Last backup ${new Date(d.lastBackup).toLocaleString()}</div>`}function dashboard(){return head("Welcome to "+esc(d.school.name),"Timetable and examinations.",'<button class="gold" data-new="lesson">＋ Create lesson</button>')+(d.demo?`<div class="notice">🎓 DEMO MODE <button id="exitDemo" class="secondary">Exit Demo</button></div>`:"")+licenseBanner()+backupReminder()+`<div class="cards">${stats("Teachers",d.teachers.length)}${stats("Classes",d.classes.length)}${stats("Subjects",d.subjects.length)}${stats("Lessons",d.lessons.length)}</div><div class="panel"><h3>${esc(d.school.motto)}</h3><p>${esc(d.school.start)}–${esc(d.school.end)} · ${d.school.period} min · ${slots().length} periods/day</p><p>${slots().map(s=>"P"+s.num+" "+s.start+"–"+s.end).join(" · ")}</p>${admin&&!d.demo?'<button id="enterDemo" class="gold">Start Demo for Buyers</button>':""}</div><div class="panel"><h3>Recent activity</h3>${table(["Date","Action","Details"],d.history.slice(0,8).map(x=>`<tr><td>${esc(x.date)}</td><td>${esc(x.action)}</td><td>${esc(x.detail)}</td></tr>`).join(""))}</div>`}
function settings(){return head("School settings","Name, logo, colours, times, PIN, license.")+printHead("School Preview")+licensePanel()+`<div class="panel"><form id="settingsForm"><div class="formgrid">${field("name","School name",d.school.name)}${field("motto","Motto",d.school.motto)}${field("logo","Logo link",d.school.logo)}${field("primary","Primary colour",d.school.primary,"color")}${field("gold","Accent colour",d.school.gold,"color")}${field("start","Start",d.school.start,"time")}${field("end","End",d.school.end,"time")}${field("period","Period minutes",d.school.period,"number")}${field("breakTime","Break start",d.school.breakTime,"time")}${field("breakMins","Break minutes",d.school.breakMins,"number")}${field("lunch","Lunch start",d.school.lunch,"time")}${field("lunchMins","Lunch minutes",d.school.lunchMins,"number")}${field("sport","Sport day",d.school.sport)}${field("pin","New PIN blank=keep","","password")}</div><button>Save settings</button></form></div><div class="panel"><h3>Auto period times</h3>${slots().map(s=>"<b>P"+s.num+"</b> "+s.start+"–"+s.end).join("<br>")}</div>`}
const configs={Teachers:{arr:"teachers",fields:[["name","Teacher name"],["code","Staff ID"],["maxLoad","Max periods/week","number"]]},Classes:{arr:"classes",fields:[["name","Class name"],["classTeacher","Class teacher"],["room","Classroom"],["size","Learners","number"]]},Subjects:{arr:"subjects",fields:[["name","Subject name"],["code","Code"],["periods","Periods/week","number"],["type","Theory/Practical"]]},Examinations:{arr:"exams",fields:[["date","Date","date"],["className","Class"],["subject","Subject"],["paper","Paper"],["start","Start","time"],["end","Finish","time"],["room","Room"],["candidates","Candidates","number"],["invigilators","Invigilators, comma"],["supervisor","Supervisor"]]},"Duty rosters":{arr:"duties",fields:[["day","Day"],["duty","Duty"],["person","Teacher/prefect"],["location","Location"]]}};
function teacherSummary(){let total=slots().length*5;return `<div class="panel"><h3>Teacher load & free periods</h3>${table(["Teacher","Load","Max","Free","Status"],d.teachers.map(t=>{let l=teacherLoad(t.id),m=+t.maxLoad||0;return `<tr><td>${esc(t.name)}</td><td>${l}</td><td>${m||"—"}</td><td>${total-l}</td><td>${m&&l>m?"⚠️ Overloaded":"OK"}</td></tr>`}).join(""))}</div>`}
function names(s){return String(s||"").split(",").map(x=>x.trim().toLowerCase()).filter(Boolean)}
function examWarnings(){let o=[];for(let i=0;i<d.exams.length;i++)for(let j=i+1;j<d.exams.length;j++){let a=d.exams[i],b=d.exams[j];if(a.date!==b.date||timeNum(a.start)>=timeNum(b.end)||timeNum(b.start)>=timeNum(a.end))continue;if(a.room&&a.room===b.room)o.push("Room clash "+a.room+" "+a.date);names(a.invigilators).forEach(x=>{if(names(b.invigilators).includes(x))o.push("Invigilator clash "+x+" "+a.date)});if(a.supervisor&&a.supervisor===b.supervisor)o.push("Supervisor clash "+a.supervisor);if(a.className&&a.className===b.className)o.push("Class clash "+a.className)}return [...new Set(o)]}
function candidatesPerRoom(){let m={};d.exams.forEach(x=>{let k=[x.date,x.start,x.end,x.room||"No room"].join("|");m[k]=(m[k]||0)+(+x.candidates||0)});return Object.keys(m).sort().map(k=>{let p=k.split("|");return `<tr><td>${p[0]}</td><td>${p[1]}–${p[2]}</td><td>${esc(p[3])}</td><td><b>${m[k]}</b></td></tr>`}).join("")}
function examTools(){let w=examWarnings();return `<div class="panel"><h3>Exam tools</h3>${w.length?`<div class="notice">⚠️ ${w.map(esc).join("<br>⚠️ ")}</div>`:'<div class="notice ok">No exam clashes.</div>'}<h4>Candidates per room</h4>${table(["Date","Time","Room","Candidates"],candidatesPerRoom())}<button id="printExams" class="gold">Print Exam Duty</button></div>`}
function dutyTools(){return `<div class="panel"><h3>Duty tools</h3><p>Assembly, Break, Lunch, Gate, Sports.</p><button id="printDuties" class="gold">Print Duty Roster</button></div>`}function records(p){let c=configs[p];return head(p,"Add, edit and maintain.",admin?`<button class="gold" data-new="${p}">＋ Add record</button>`:"")+'<div id="editor"></div>'+table(c.fields.map(f=>f[1]).concat(["Actions"]),d[c.arr].map(x=>`<tr>${c.fields.map(f=>`<td>${esc(x[f[0]])}</td>`).join("")}<td>${admin?`<button class="secondary" data-edit="${p}:${x.id}">Edit</button> <button class="danger" data-del="${p}:${x.id}">Delete</button>`:"Read only"}</td></tr>`).join(""))+(p==="Teachers"?teacherSummary():"")+(p==="Examinations"?examTools():"")+(p==="Duty rosters"?dutyTools():"")}
function formRecord(p,obj={}){if(!admin)return;let c=configs[p];$("editor").innerHTML=`<div class="panel"><h3>${obj.id?"Edit":"Add"} ${p}</h3><form id="recordForm" data-page="${p}"><input type="hidden" name="id" value="${esc(obj.id||"")}"><div class="formgrid">${c.fields.map(f=>field(f[0],f[1],obj[f[0]]||"",f[2]||"text")).join("")}</div><button>Save</button> <button type="button" class="secondary" id="cancel">Cancel</button></form></div>`}
function clashes(){let o=[];for(let i=0;i<d.lessons.length;i++)for(let j=i+1;j<d.lessons.length;j++){let a=d.lessons[i],b=d.lessons[j];if(a.day!==b.day||timeNum(a.start)>=timeNum(b.end)||timeNum(b.start)>=timeNum(a.end))continue;if(a.teacherId===b.teacherId||a.classId===b.classId||(a.room&&a.room===b.room))o.push(1)}return o}
function selectOptions(a,sel){return a.map(x=>`<option value="${x.id}" ${sel===x.id?"selected":""}>${esc(x.name)}</option>`).join("")}
function slotOptions(sel){return slots().map(s=>`<option value="${s.start}|${s.end}" ${sel===s.start?"selected":""}>P${s.num} ${s.start}–${s.end}</option>`).join("")}
function lessonForm(l={}){$("editor").innerHTML=`<div class="panel"><h3>${l.id?"Edit":"Create"} lesson</h3><form id="lessonForm"><input type="hidden" name="id" value="${esc(l.id||"")}"><div class="formgrid"><div><label>Day</label><select name="day">${days.map(x=>`<option ${l.day===x?"selected":""}>${x}</option>`).join("")}</select></div><div><label>Period</label><select name="slot">${slotOptions(l.start)}</select></div><div><label>Double?</label><select name="doublePeriod"><option value="">Single</option><option value="yes" ${l.doublePeriod?"selected":""}>Double</option></select></div><div><label>Class</label><select name="classId" required>${selectOptions(d.classes,l.classId)}</select></div><div><label>Subject</label><select name="subjectId" required>${selectOptions(d.subjects,l.subjectId)}</select></div><div><label>Teacher</label><select name="teacherId" required>${selectOptions(d.teachers,l.teacherId)}</select></div>${field("room","Room",l.room||"")}</div><button>Save lesson</button> <button type="button" class="secondary" id="cancel">Cancel</button></form></div>`}
function reliefPanel(){return `<div class="panel"><h3>Free teacher finder</h3><div class="formgrid"><div><label>Day</label><select id="reliefDay">${days.map(x=>`<option>${x}</option>`).join("")}</select></div><div><label>Period</label><select id="reliefSlot">${slotOptions("")}</select></div></div><button id="reliefBtn">Find free teachers</button><div id="reliefResult"></div></div>`}
function timetable(){let c=clashes();return head("Timetable","Lessons, double periods, clashes.",admin?'<button class="gold" data-new="lesson">＋ Create lesson</button>':"")+(c.length?`<div class="notice">⚠️ ${c.length} clash(es)</div>`:'<div class="notice ok">No clashes.</div>')+'<div id="editor"></div>'+reliefPanel()+table(["Day","Time","Class","Subject","Teacher","Room","Actions"],d.lessons.slice().sort((a,b)=>days.indexOf(a.day)-days.indexOf(b.day)||a.start.localeCompare(b.start)).map(x=>`<tr><td>${x.day}</td><td>${x.start}–${x.end}${x.doublePeriod?" Double":""}</td><td>${n(d.classes,x.classId)}</td><td>${n(d.subjects,x.subjectId)}</td><td>${n(d.teachers,x.teacherId)}</td><td>${esc(x.room)}</td><td>${admin?`<button class="secondary" data-edit="lesson:${x.id}">Edit</button> <button class="danger" data-del="lesson:${x.id}">Delete</button>`:"View"}</td></tr>`).join(""))}function singleHTML(title,list){return printHead(title)+`<div class="daygrid">${days.map(day=>`<div class="day"><b>${day}</b>${list.filter(l=>l.day===day).sort((a,b)=>a.start.localeCompare(b.start)).map(l=>`<div class="lesson"><b>${l.start}–${l.end}</b><br>${n(d.classes,l.classId)} · ${n(d.subjects,l.subjectId)}<br>${n(d.teachers,l.teacherId)} ${esc(l.room||"")}</div>`).join("")||"<p>No lessons</p>"}</div>`).join("")}</div>`}
function singleText(title,list){let txt="*"+d.school.name+"*\n*"+title+"*\n";days.forEach(day=>{txt+="\n*"+day+"*\n";let ls=list.filter(l=>l.day===day).sort((a,b)=>a.start.localeCompare(b.start));txt+=ls.length?ls.map(l=>l.start+"-"+l.end+" "+n(d.classes,l.classId)+" "+n(d.subjects,l.subjectId)).join("\n")+"\n":"No lessons\n"});return txt}
function master(){return head("Master timetable","A3 print, teacher/class, WhatsApp.",'<button id="printMaster" class="secondary no-print">Print Master A3</button>')+`<div class="panel no-print"><h3>Teacher / Class</h3><div class="formgrid"><div><label>Teacher</label><select id="selTeacher">${selectOptions(d.teachers,"")}</select></div><div><label>Class</label><select id="selClass">${selectOptions(d.classes,"")}</select></div></div><p><button id="viewTeacher">View Teacher</button> <button id="printTeacher" class="secondary">Print Teacher</button> <button id="shareTeacher" class="gold">WhatsApp Teacher</button></p><p><button id="viewClass">View Class</button> <button id="printClass" class="secondary">Print Class</button> <button id="shareClass" class="gold">WhatsApp Class</button></p></div><div id="singleOut"></div>`+printHead("Master Timetable")+`<div class="daygrid">${days.map(day=>`<div class="day"><b>${day}</b>${d.lessons.filter(l=>l.day===day).sort((a,b)=>a.start.localeCompare(b.start)).map(l=>`<div class="lesson"><b>${l.start}–${l.end}</b><br>${n(d.classes,l.classId)} · ${n(d.subjects,l.subjectId)}<br>${n(d.teachers,l.teacherId)}</div>`).join("")}</div>`).join("")}</div>`}
function dataPage(){return head("Data, backup & sync","Move data between phones.")+licenseBanner()+backupReminder()+`<div class="panel"><h3>Sync between phones</h3><p>Download sync file, send WhatsApp, other phone Restore.</p><p>Last sync: ${d.lastSync?new Date(d.lastSync).toLocaleString():"Never"}</p><button id="backup" class="gold">Download backup / sync</button> <label class="secondary" style="display:inline-block;padding:10px;border-radius:8px">Restore / Import <input type="file" id="restore" accept=".json" style="width:auto"></label></div><div class="panel"><h3>Demo</h3>${d.demo?'<button id="exitDemo" class="secondary">Exit Demo</button>':'<button id="enterDemo" class="gold">Start Demo</button>'}</div><div class="panel"><h3>History</h3>${table(["Date","Action","Details"],d.history.map(x=>`<tr><td>${esc(x.date)}</td><td>${esc(x.action)}</td><td>${esc(x.detail)}</td></tr>`).join(""))}</div>`}
function render(){$("view").classList.remove("single");document.documentElement.style.setProperty("--navy",d.school.primary);document.documentElement.style.setProperty("--gold",d.school.gold);$("schoolSide").textContent=d.school.name+(d.demo?" (DEMO)":"");$("title").textContent=page;$("nav").querySelectorAll("button").forEach(b=>b.classList.toggle("active",b.dataset.page===page));$("view").innerHTML=page==="Dashboard"?dashboard():page==="Settings"?settings():page==="Timetable"?timetable():page==="Master timetable"?master():page==="Data & backup"?dataPage():records(page)}
function doSingle(kind,action){let isT=kind==="teacher",sel=$(isT?"selTeacher":"selClass");if(!sel||!sel.value){say("Add teacher/class first");return}let title=(isT?"Teacher: ":"Class: ")+n(isT?d.teachers:d.classes,sel.value),list=d.lessons.filter(l=>isT?l.teacherId===sel.value:l.classId===sel.value);if(action==="share"){open("https://wa.me/?text="+encodeURIComponent(singleText(title,list)),"_blank");return}$("singleOut").innerHTML=singleHTML(title,list);if(action==="print"){$("view").classList.add("single");setTimeout(()=>{print();setTimeout(()=>$("view").classList.remove("single"),500)},100)}}$("view").addEventListener("click",e=>{let b=e.target.closest("button");if(!b)return;
if(b.id==="activateLicense"){let key=$("licenseInput").value.trim().toUpperCase(),m=key.match(/^SA-(\d{4})(\d{2})(\d{2})-[A-Z0-9]{6}$/);if(!m){say("Wrong key format");return}let exp=m[1]+"-"+m[2]+"-"+m[3];if(key!==makeKey(d.school.name,exp)){say("Key does not match school name");return}d.licenseKey=key;d.licenseExpiry=exp;log("License",exp);render();say("Licensed until "+exp);return}
if(b.id==="enterDemo")return enterDemo();if(b.id==="exitDemo")return exitDemo();if(b.id==="backBtn")return render();
if(b.id==="printExams"){let w=examWarnings();showPrint("Examination Duty",(w.length?`<div class="notice">⚠️ ${w.map(esc).join("<br>")}</div>`:"")+table(["Date","Time","Class","Subject","Paper","Room","Candidates","Invigilators","Supervisor"],d.exams.map(x=>`<tr><td>${esc(x.date)}</td><td>${esc(x.start)}–${esc(x.end)}</td><td>${esc(x.className)}</td><td>${esc(x.subject)}</td><td>${esc(x.paper)}</td><td>${esc(x.room)}</td><td>${esc(x.candidates)}</td><td>${esc(x.invigilators)}</td><td>${esc(x.supervisor)}</td></tr>`).join(""))+"<h3>Candidates per room</h3>"+table(["Date","Time","Room","Candidates"],candidatesPerRoom()));return}
if(b.id==="printDuties"){showPrint("Duty Roster",table(["Day","Duty","Person","Location"],d.duties.slice().sort((a,b)=>days.indexOf(a.day)-days.indexOf(b.day)).map(x=>`<tr><td>${esc(x.day)}</td><td>${esc(x.duty)}</td><td>${esc(x.person)}</td><td>${esc(x.location)}</td></tr>`).join("")));return}
if(b.id==="printMaster"){$("singleOut").innerHTML="";print();return}
if(b.id==="viewTeacher")return doSingle("teacher","view");if(b.id==="printTeacher")return doSingle("teacher","print");if(b.id==="shareTeacher")return doSingle("teacher","share");
if(b.id==="viewClass")return doSingle("class","view");if(b.id==="printClass")return doSingle("class","print");if(b.id==="shareClass")return doSingle("class","share");
if(b.id==="reliefBtn"){let day=$("reliefDay").value,p=$("reliefSlot").value.split("|"),busy=d.lessons.filter(l=>l.day===day&&timeNum(l.start)<timeNum(p[1])&&timeNum(p[0])<timeNum(l.end)).map(l=>l.teacherId),free=d.teachers.filter(t=>!busy.includes(t.id));$("reliefResult").innerHTML=free.length?free.map(t=>`<p>✅ ${esc(t.name)} load ${teacherLoad(t.id)}</p>`).join(""):"<p>No free teacher</p>";return}
if(b.dataset.new){if(b.dataset.new==="lesson"){page="Timetable";render();lessonForm()}else formRecord(b.dataset.new);return}
if(b.dataset.edit){let p=b.dataset.edit.split(":");let item=p[0]==="lesson"?d.lessons.find(x=>x.id===p[1]):d[configs[p[0]].arr].find(x=>x.id===p[1]);if(p[0]==="lesson"){page="Timetable";render();lessonForm(item)}else formRecord(p[0],item);return}
if(b.dataset.del){if(!admin)return;let p=b.dataset.del.split(":"),key=p[0]==="lesson"?"lessons":configs[p[0]].arr;if(confirm("Delete?")){d[key]=d[key].filter(x=>x.id!==p[1]);log("Deleted",p[0]);render()}return}
if(b.id==="cancel")render();
if(b.id==="backup"){d.lastBackup=new Date().toISOString();d.lastSync=d.lastBackup;save();let a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(d,null,2)],{type:"application/json"}));a.download="spotlight-backup.json";a.click();log("Backup","Downloaded");render()}
});$("view").addEventListener("submit",e=>{e.preventDefault();let f=e.target,data=Object.fromEntries(new FormData(f));
if(!admin){say("Teacher view only");return}
if(!isLicensed()&&f.id!=="settingsForm"){say("License expired. Activate in Settings.");page="Settings";render();return}
if(f.id==="settingsForm"){let pin=data.pin;delete data.pin;Object.assign(d.school,data);if(pin)d.school.pin=pin;d.school.period=+data.period||40;d.school.breakMins=+data.breakMins||0;d.school.lunchMins=+data.lunchMins||0;log("Settings","Updated");render();say("Settings saved");return}
if(f.id==="recordForm"){let p=f.dataset.page,c=configs[p];c.fields.forEach(x=>{if(x[2]==="number")data[x[0]]=+data[x[0]]||0});if(data.id){let i=d[c.arr].findIndex(x=>x.id===data.id);if(i>=0)d[c.arr][i]=data}else{data.id=id();d[c.arr].push(data)}log("Saved",p+" "+(data.name||data.subject||data.duty||""));render();say("Saved");return}
if(f.id==="lessonForm"){let p=data.slot.split("|");data.start=p[0];data.end=p[1];delete data.slot;data.doublePeriod=data.doublePeriod==="yes";if(data.doublePeriod){let all=slots(),i=all.findIndex(s=>s.start===data.start);if(all[i+1])data.end=all[i+1].end;else{data.doublePeriod=false;say("No next period, saved single")}}if(data.id){let i=d.lessons.findIndex(x=>x.id===data.id);if(i>=0)d.lessons[i]=data}else{data.id=id();d.lessons.push(data)}log("Saved","Lesson "+data.day+" "+data.start);render();say(clashes().length?"Saved, clash found":"Lesson saved")}
});
$("view").addEventListener("change",e=>{if(e.target.id!=="restore")return;let file=e.target.files[0];if(!file)return;let r=new FileReader();r.onload=()=>{try{let x=JSON.parse(r.result);if(!x.school||!Array.isArray(x.teachers))throw 0;d={...structuredClone(blank),...x};d.school={...blank.school,...x.school};d.lastSync=new Date().toISOString();log("Restored","Sync imported");render();say("Imported")}catch(err){say("Wrong backup file")}};r.readAsText(file)});let ms=document.createElement("style");ms.textContent="@media(max-width:850px){aside{position:fixed!important;left:0;top:0;bottom:0;width:78%;max-width:320px;z-index:50;transform:translateX(-105%);transition:.25s}aside.open{transform:translateX(0)}}";document.head.appendChild(ms):
/* ==========================================
   SPOTLIGHT ACADEMY
   MISSING FUNCTIONS AND APPLICATION STARTUP
========================================== */

// 1. GENERAL DISPLAY FUNCTIONS

function head(title, subtitle = "", actions = "") {
  return `
    <div class="head">
      <h2>${title}</h2>
      <p>${subtitle}</p>
      <div>${actions}</div>
    </div>`;
}

function table(headers, rows) {
  return `
    <div class="table-wrap">
      <table>
        <thead>
          <tr>${headers.map(h => `<th>${esc(h)}</th>`).join("")}</tr>
        </thead>
        <tbody>
          ${rows || `<tr><td colspan="${headers.length}">No records available</td></tr>`}
        </tbody>
      </table>
    </div>`;
}

function field(name, label, value = "", type = "text") {
  return `
    <div class="form-field">
      <label for="${esc(name)}">${esc(label)}</label>
      <input
        id="${esc(name)}"
        name="${esc(name)}"
        type="${esc(type)}"
        value="${esc(value)}"
        ${type === "number" ? 'min="0"' : ""}
      >
    </div>`;
}

function stats(label, value) {
  return `
    <div class="card">
      <h3>${esc(label)}</h3>
      <h2>${value}</h2>
    </div>`;
}

// 2. DEMO MODE

function enterDemo() {
  if (!confirm("Start demonstration mode?")) return;

  d.demo = true;
  admin = true;

  log("Demo", "Demonstration mode started");
  save();
  render();
  say("Demo mode activated");
}

function exitDemo() {
  if (!confirm("Exit demonstration mode?")) return;

  d.demo = false;
  admin = false;

  log("Demo", "Demonstration mode ended");
  save();
  render();
  say("Demo mode ended");
}

// 3. NAVIGATION

function buildNavigation() {
  const pages = [
    "Dashboard",
    "Teachers",
    "Classes",
    "Subjects",
    "Timetable",
    "Master timetable",
    "Examinations",
    "Duty rosters",
    "Settings",
    "Data & backup"
  ];

  const nav = $("nav");
  if (!nav) return;

  nav.innerHTML = pages.map(p => `
    <button type="button" data-page="${p}">
      ${p}
    </button>
  `).join("") + `
    <button type="button" id="adminLogin">
      Administrator login
    </button>
    <button type="button" id="adminLogout">
      Log out
    </button>
  `;

  nav.addEventListener("click", function(e) {
    const button = e.target.closest("button");
    if (!button) return;

    if (button.id === "adminLogin") {
      const pin = prompt("Enter administrator PIN:");

      if (pin === null) return;

      if (pin === d.school.pin) {
        admin = true;
        say("Administrator access granted");
        render();
      } else {
        say("Incorrect PIN");
      }
      return;
    }

    if (button.id === "adminLogout") {
      admin = false;
      render();
      say("Administrator logged out");
      return;
    }

    if (button.dataset.page) {
      page = button.dataset.page;
      render();
    }
  });
}

// 4. IMPROVED TIMETABLE VALIDATION

function validateLesson(lesson) {
  const errors = [];

  if (!d.teachers.some(x => x.id === lesson.teacherId))
    errors.push("Select a valid teacher.");

  if (!d.classes.some(x => x.id === lesson.classId))
    errors.push("Select a valid class.");

  if (!d.subjects.some(x => x.id === lesson.subjectId))
    errors.push("Select a valid subject.");

  if (timeNum(lesson.start) >= timeNum(lesson.end))
    errors.push("Lesson finishing time must be later than starting time.");

  const conflict = d.lessons.some(x =>
    x.id !== lesson.id &&
    x.day === lesson.day &&
    timeNum(lesson.start) < timeNum(x.end) &&
    timeNum(x.start) < timeNum(lesson.end) &&
    (
      x.teacherId === lesson.teacherId ||
      x.classId === lesson.classId ||
      (lesson.room && x.room === lesson.room)
    )
  );

  if (conflict)
    errors.push("Teacher, class or classroom timetable clash detected.");

  return errors;
}

// 5. AUTOMATIC TIMETABLE GENERATION

function generateTimetable() {
  if (!admin) {
    say("Administrator access required");
    return;
  }

  if (!d.teachers.length || !d.classes.length || !d.subjects.length) {
    say("Register teachers, classes and subjects first");
    return;
  }

  if (!confirm("Generate a new timetable? Existing lessons will be replaced.")) return;

  const periods = slots();
  const generated = [];
  const teacherBusy = new Set();
  const classBusy = new Set();

  for (const cls of d.classes) {
    for (const subject of d.subjects) {
      let required = Math.max(0, Number(subject.periods) || 0);

      while (required > 0) {
        let placed = false;

        for (const day of days) {
          for (const period of periods) {
            if (required <= 0) break;

            const key = day + "|" + period.start;

            if (classBusy.has(cls.id + "|" + key)) continue;

            const teacher = d.teachers.find(t =>
              !teacherBusy.has(t.id + "|" + key)
            );

            if (!teacher) continue;

            const lesson = {
              id: id(),
              day,
              start: period.start,
              end: period.end,
              classId: cls.id,
              subjectId: subject.id,
              teacherId: teacher.id,
              room: cls.room || "",
              doublePeriod: false
            };

            generated.push(lesson);
            teacherBusy.add(teacher.id + "|" + key);
            classBusy.add(cls.id + "|" + key);

            required--;
            placed = true;
          }
          if (!required) break;
        }

        if (!placed) {
          say("Not all lessons could be scheduled. Check available periods and teacher allocations.");
          d.lessons = generated;
          log("Timetable", "Partially generated");
          save();
          render();
          return;
        }
      }
    }
  }

  d.lessons = generated;
  log("Timetable", "Automatic timetable generated");
  save();
  render();
  say("Timetable generated successfully");
}

// 6. SAFE BACKUP

function saveBackup() {
  try {
    const backup = JSON.stringify(d, null, 2);
    const blob = new Blob([backup], {
      type: "application/json"
    });

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");

    a.href = url;
    a.download = "Spotlight-Academy-Backup.json";
    a.click();

    setTimeout(() => URL.revokeObjectURL(url), 1000);

    d.lastBackup = new Date().toISOString();
    save();

    say("Backup downloaded");
  } catch (error) {
    say("Backup failed");
  }
}

// 7. APPLICATION STARTUP

function startSpotlightAcademy() {
  const required = ["nav", "view", "title", "schoolSide", "toast"];

  required.forEach(id => {
    if (!$ (id)) {
      const element = document.createElement("div");
      element.id = id;
      document.body.appendChild(element);
    }
  });

  buildNavigation();
  render();

  console.log("Spotlight Academy system started successfully.");
}

// 8. START APPLICATION WHEN PAGE LOADS

if (document.readyState === "loading") {
  document.addEventListener(
    "DOMContentLoaded",
    startSpotlightAcademy,
    { once: true }
  );
} else {
  startSpotlightAcademy();
}
