/* Diagrams and the garage project sheet, drawn for this course. COURSE.figs = one diagram per module (Overview part).
   COURSE.garage = the shared practice project, shown in the Practice part of the modules in COURSE.garageIn and as reference R5. */
{
const tbl=(cols,rows,cls='')=>`<div class="scroll"><table class="stack ${cls}"><thead><tr>${cols.map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((c,i)=>`<td data-l="${cols[i]}"><span>${c}</span></td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const box=(x,y,w,h,cls,lines,tl='',br='')=>`<g class="${cls}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7"/>${tl?`<text class="s" x="${x+8}" y="${y+17}">${tl}</text>`:''}${lines.map((l,i)=>`<text class="n" x="${x+(tl?8:w/2)}" y="${y+(tl?36:h/2+5-(lines.length-1)*8)+i*16}"${tl?'':' text-anchor="middle"'}>${l}</text>`).join('')}${br?`<text class="s" x="${x+w-8}" y="${y+h-8}" text-anchor="end">${br}</text>`:''}</g>`;
const ln=(d,cls='')=>`<path class="ln ${cls}" d="${d}" marker-end="url(#ah${cls.includes('cr')?'r':''})"/>`;
let sid=0;const defs='<defs><marker id="ah" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path class="ahp" d="M0 0L8 4L0 8z"/></marker><marker id="ahr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path class="ahp r" d="M0 0L8 4L0 8z"/></marker></defs>';
const uq=s=>{const n=++sid;return s.replace(/id="(ahr?)"/g,`id="$1${n}"`).replace(/url\(#(ahr?)\)/g,`url(#$1${n})`)};
const svg=(w,h,label,body,min)=>uq(`<div class="scroll fig" tabindex="0" role="group" aria-label="${label}"><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" style="min-width:${min||0}px;max-width:${w}px">${defs}${body}</svg></div>`);

/* garage network: critical chain on top */
const X=i=>4+i*135,W=117;
const net=svg(936,262,'Garage network. Critical chain: Notice to Proceed, prepare mix design, review mix design, form rebar and pour foundation, erect steel, install windows and doors, weather tight. A second chain runs from Notice to Proceed through mobilization, erosion control and excavation into the foundation. Install roof follows steel and ties to weather tight.',
 box(X(0),20,W,84,'ms crit',['Notice to','Proceed'],'M10','start')+box(X(1),20,W,84,'crit',['Prepare, submit','mix design'],'PC110','10d')+box(X(2),20,W,84,'crit',['Review, approve','mix design'],'PC120','14d, 7-day')+box(X(3),20,W,84,'crit',['Form, rebar and','pour foundation'],'EX100','10d')+box(X(4),20,W,84,'crit',['Erect structural','steel'],'EX200','5d')+box(X(5),20,W,84,'crit',['Install windows','and doors'],'EX400','6d')+box(X(6),20,W,84,'ms crit',['Weather Tight'],'M20','finish')
 +box(X(1),150,W,84,'',['Mobilization'],'SU100','5d')+box(X(2),150,W,84,'',['Install erosion','control, clear'],'SU110','5d')+box(X(3),150,W,84,'',['Excavate','foundation'],'SU120','5d')+box(X(5),150,W,84,'',['Install roof'],'EX300','3d')
 +[0,1,2,3,4,5].map(i=>ln(`M${X(i)+W} 62H${X(i+1)-1}`,'cr')).join('')
 +ln(`M${X(0)+58} 104V192H${X(1)-1}`)+ln(`M${X(1)+W} 192H${X(2)-1}`)+`<text class="s" x="${X(2)-9}" y="143" text-anchor="middle">SS2</text>`+ln(`M${X(2)+W} 192H${X(3)-1}`)+ln(`M${X(3)+58} 150V105`)
 +ln(`M${X(4)+58} 104V192H${X(5)-1}`)+ln(`M${X(5)+W} 192H${X(6)+58}V105`)
 +ln(`M${X(1)+58} 234V250H${X(3)+58}V235`,'dash'),800);

/* dates worked out with the 5x8 calendar, Labor Day off; review on the 7-day calendar */
const G=[['Prepare and submit mix design','2026-08-24','2026-09-04',1],['Review and approve mix design','2026-09-05','2026-09-18',1],['Mobilization','2026-08-24','2026-08-28',0],['Install erosion control','2026-08-26','2026-09-01',0],['Excavate foundation','2026-09-02','2026-09-09',0,'2026-09-18','7d float'],['Form, rebar and pour foundation','2026-09-21','2026-10-02',1],['Erect structural steel','2026-10-05','2026-10-09',1],['Install roof','2026-10-12','2026-10-14',0,'2026-10-19','3d float'],['Install windows and doors','2026-10-12','2026-10-19',1]];
const D=s=>(Date.parse(s)-Date.parse('2026-08-24'))/864e5,PX=d=>236+d*12;
const gantt=svg(1000,342,'Garage bar chart. The foundation, steel, windows and doors and the two mix design activities are critical. Excavation has 7 days of float and the roof has 3. Weather Tight lands on 19 October 2026.',
 ['2026-08-24','2026-08-31','2026-09-07','2026-09-14','2026-09-21','2026-09-28','2026-10-05','2026-10-12','2026-10-19'].map(s=>`<path class="grid" d="M${PX(D(s))} 24V330"/><text class="s" x="${PX(D(s))+3}" y="16">${+s.slice(8)} ${s[6]==='8'?'Aug':s[6]==='9'?'Sep':'Oct'}</text>`).join('')
 +G.map(([n,a,b,c,f,ft],i)=>{const y=34+i*31;return `<text class="n" x="4" y="${y+15}">${n}</text>${f?`<rect class="flt" x="${PX(D(b)+1)}" y="${y+4}" width="${(D(f)-D(b))*12}" height="12" rx="2"/><text class="s" x="${PX(D(f)+1)+5}" y="${y+15}">${ft}</text>`:''}<rect class="${c?'cb':'gb'}" x="${PX(D(a))}" y="${y}" width="${(D(b)-D(a)+1)*12}" height="20" rx="3"/>`}).join('')
 +`<path class="cbm" d="M${PX(D('2026-10-20'))} 312l8 8l-8 8l-8-8z"/><text class="n" x="4" y="325">Weather Tight</text><text class="s" x="${PX(D('2026-10-20'))+13}" y="325">19 Oct</text>`,760);

const acts=tbl(['ID','Activity','Duration','Calendar','Comes after'],[
 ['M10','Notice to Proceed','Start milestone','7x8','Nothing. It\'s the first open end'],
 ['PC110','Prepare and submit concrete mix design','10d','5x8 with holidays','M10'],
 ['PC120','Review and approve mix design','14d','7x8','PC110'],
 ['SU100','Mobilization','5d','5x8 with holidays','M10'],
 ['SU110','Install erosion control, clear and grub','5d','5x8 with holidays','SU100, start-to-start with a 2d lag'],
 ['SU120','Excavate foundation','5d','5x8 with holidays','SU110. Also tie SU100 to it, so Mobilization has a finish tie'],
 ['EX100','Form, rebar and pour foundation','10d','5x8 with holidays','PC120 and SU120'],
 ['EX200','Erect structural steel','5d','5x8 with holidays','EX100'],
 ['EX300','Install roof','3d','5x8 with holidays','EX200'],
 ['EX400','Install windows and doors','6d','5x8 with holidays','EX200'],
 ['M20','Weather Tight','Finish milestone','7x8','EX300 and EX400. It\'s the last open end'],
 ['Auto','PM and admin','WBS summary','5x8 with holidays','M10 start-to-start, then finish-to-finish to M20']]);
const crews=tbl(['Activity','Labor (one person each unless noted)','Equipment'],[
 ['Mobilization','Laborer foreman, laborer','None'],
 ['Install erosion control, clear and grub','Laborer foreman, 2 laborers','None'],
 ['Excavate foundation','Laborer foreman, laborer, operator','CAT 315 excavator'],
 ['Form, rebar and pour foundation','Carpenter foreman, carpenter, laborer','None'],
 ['Erect structural steel','Carpenter foreman, carpenter, crane operator','Broderson deck crane'],
 ['Install roof','Carpenter foreman, carpenter, laborer, crane operator','Broderson deck crane'],
 ['Install windows and doors','Carpenter foreman, carpenter, laborer','None'],
 ['PM and admin','Placeholder PM and superintendent','None']]);
const risks=tbl(['Risk','Type','PESTLE code','Status'],[['Labor availability','Threat','Social','Proposed'],['Adverse weather','Weather','Environmental','Proposed'],['Material cost','Risk Factor','Economic','Proposed']]);
const tasks=tbl(['Task under Install windows and doors','Days'],[['Install 3 windows','2'],['Install entry door','1'],['Install 2 overhead doors','2'],['Install overhead door opener','1']]);
const about='<p>One-story detached garage: two bays, a 600 SF concrete slab, a side door, two overhead doors, side windows and a gable roof. <b>Data date: 24 Aug 2026.</b></p>';
const wbs='<p>WBS elements: <b>M</b> Milestones, <b>PC</b> Pre-construction, <b>SU</b> Startup and <b>EX</b> Exterior, which sits under Construction. OPC may number your activities differently. That\'s fine as long as the names and links match.</p>';
const netCap='<p class="cap">Red is the critical path. SS2 means start-to-start with a 2-day lag. The dashed line is the extra finish tie that keeps Mobilization from dangling.</p>';
const ganCap='<p class="cap">Check your work: with these durations, Weather Tight lands on 19 Oct 2026. Labor Day is the only Goodwin holiday in the way. If yours is months off, check the data date and the planned start in Summary & Settings. If it\'s a few days off, look for a missing link or the wrong calendar on the review.</p>';
window.COURSE.garage={
 build:about+`<h3>Network</h3>${net}${netCap}<h3>Activities and links</h3>${wbs}${acts}`,
 crews:`<h3>Crews</h3>${crews}`,risks:`<h3>Risks</h3>${risks}`,tasks:`<h3>Tasks</h3>${tasks}`,
 check:`<h3>What you should end up with</h3>${gantt}${ganCap}`};
/* which parts each practice needs, first one open */
window.COURSE.garageIn={'2.2':['risks'],'2.3':['build'],'2.4':['build'],'2.5':['tasks'],'2.6':['build'],'2.8':['crews'],'2.9':['build'],'2.10':['build','crews','check'],'2.11':['build','check'],'2.12':['check','crews']};

const pair=(t,note,links,bx=74,cls='')=>uq(`<div class="rel ${cls}"><svg viewBox="0 0 230 112" role="img" aria-label="${t}. ${note}">${defs}${box(12,10,96,32,'',['Activity A'])}${box(bx,68,96,32,'b2',['Activity B'])}${links}</svg><h4>${t}</h4><p>${note}</p></div>`);
const cal=(name,off,on)=>`<div class="calr"><b>${name}</b><div>${['Thu','Fri','Sat','Sun','Mon','Tue'].map((d,i)=>`<span class="${on.includes(i)?'on':off.includes(i)?'off':''}">${d}<i>${on.includes(i)?'Work '+(on.indexOf(i)+1):off.includes(i)?'Off':'\u00a0'}</i></span>`).join('')}</div></div>`;
window.COURSE.figs={
'2.2':{h:'What each risk status means',b:tbl(['Status','Meaning'],[['Proposed','Someone spotted it. It\'s waiting to be accepted as a real risk.'],['Open','Accepted as real, waiting on a management decision.'],['Monitoring','Management agreed, and you\'re watching it.'],['Impacting','It\'s happening now.'],['Impacted','It happened, and it\'s over.'],['Cannot Impact','The work it could have hit is done.'],['Rejected','Turned down. Nobody tracks it.']])},
'2.3':{h:'The garage as a WBS',b:svg(900,214,'WBS tree. Garage splits into Milestones, Pre-construction, Startup and Construction. Exterior sits under Construction. Activities hang from the lowest elements.',
  box(370,8,160,40,'crit0',['Garage'])+[['Milestones (M)',20],['Pre-construction (PC)',240],['Startup (SU)',460],['Construction',680]].map(([t,x])=>`<path class="ln" d="M450 48V66H${x+100}V84"/>`+box(x,84,200,36,'',[t])).join('')+'<path class="ln" d="M780 120V138"/>'+box(680,138,200,30,'',['Exterior (EX)'])+[['Notice to Proceed',20],['Mix design',240],['Mobilization',460]].map(([t,x])=>`<path class="ln dash" d="M${x+100} 120V138"/>`+box(x,138,200,30,'act',[t])).join('')+'<path class="ln dash" d="M780 168V180"/>'+box(680,180,200,30,'act',['Install roof']),720)+'<p class="cap">Solid boxes are WBS elements. Dashed boxes are activities. Activities always go on the lowest element.</p>'},
'2.6':{h:'Same 3 days, different calendars',b:cal('Install roof on 5x8',[2,3],[0,1,4])+cal('Owner review on 7x8',[],[0,1,2])+'<p class="cap">Both start Thursday with a duration of 3 days. The 5x8 work ends Monday. The 7x8 review ends Saturday.</p>'},
'2.7':{h:'Duration × units per time = units',b:tbl(['Duration type','What holds still','Example'],[['Fixed Duration & Units/Time','Days and crew size. OPC works out the hours.','5 days × 16h/d = <b>80 hours</b>'],['Fixed Duration & Units','Days and hours. OPC works out the crew.','80 hours over 4 days = <b>20h/d</b>'],['Fixed Units/Time','Crew size. Change the hours and the days follow.','120 hours at 16h/d = <b>7.5 days</b>'],['Fixed Units','Hours. Change the crew and the days follow.','80 hours at 32h/d = <b>2.5 days</b>']])},
'2.9':{h:'The links, in the order to use them',b:`<div class="rels">${pair('1. Finish-to-start (FS)','B starts after A finishes. Use it whenever you can.',ln('M108 26H122V60H118V67'),110)}${pair('2. Finish-to-finish (FF)','B can\'t finish until A finishes.',ln('M108 26H196V84H171'),74)}${pair('3. Start-to-start (SS) with a lag','B starts a set time after A starts. Give A a finish tie too.',ln('M12 26H5V84H73')+'<text class="s" x="28" y="79">2d</text>',74)}${pair('Not this: a lag on finish-to-start','The wait is hidden. Make it an activity, like Cure concrete.',ln('M108 26H122V60H118V67','cr')+'<text class="s" x="130" y="50">7d</text>',110,'bad')}${pair('Not this: a negative lag','It plans B before A is done. Use FF or SS with a positive lag.',ln('M108 26H120V54H64V84H73','cr')+'<text class="s" x="126" y="50">-3d</text>',74,'bad')}</div>`},
'2.10':{h:'Reading the critical path and float',b:gantt+'<p class="cap">This is the garage you\'re about to build. Red work has no float, so one day late there is one day late at the finish. The dashed outlines show float: excavation can slip 7 days before it touches the foundation.</p>'},
'2.11':{h:'What each constraint does',b:tbl(['Constraint','What it does','Pass it affects'],[['Start On or After','Work can\'t start sooner than the date','Forward (early dates)'],['Finish On or After','Work can\'t finish sooner than the date','Forward (early dates)'],['Start On or Before','Shows negative float if the start runs late','Backward (late dates)'],['Finish On or Before','Shows negative float if the finish runs late. Use this for contract dates','Backward (late dates)'],['Mandatory Start or Finish','Forces the date and ignores the logic. Avoid it','Both']])},
'2.12':{h:'Try these in order',b:tbl(['Order','What you change','Cost'],[['1','Re-estimate long durations by breaking the work down','<span class="pill g">Free</span>'],['2','Overlap activities with links and lags','<span class="pill y">Might cost</span>'],['3','Add crew to shorten an activity','<span class="pill y">Might cost</span>'],['4','Adjust constraints','<span class="pill y">Might cost</span>'],['5','Change calendars: longer days, weekends or holidays','<span class="pill r">Will cost</span>']])},
'3.1':{h:'Goodwin\'s baseline categories',b:tbl(['Number','Use it for'],[['10','Proposal or response to an RFP'],['20','Preconstruction schedule'],['30','Early trade packages'],['40','Bid schedule sent to subs'],['50 / 55','Original GMP contract, submitted / approved'],['60','Subcontractor commitment'],['70 / 75','Revised contract, submitted / approved'],['<b>80</b>','<b>Internal weekly updates. You\'ll use this one most.</b>'],['90 / 95','Monthly contract update, submitted / approved'],['99','As-built']])},
'3.5':{h:'What you type and what OPC works out',b:tbl(['Row','Duration','Units per time','Units'],[['Planned','You type it','Depends on duration type','Depends on duration type'],['Actual','OPC works it out','Not used','<b>You type it</b>'],['Remaining','You type it','Depends on duration type','Depends on duration type'],['At completion','OPC works it out','Not used','OPC works it out']])},
'3.7':{h:'Step 2, one question at a time',b:`<ol class="flow">${[['Did Step 1 leave out-of-sequence warnings, missing activities or resubmittals?','Fix them and reschedule before anything else.'],['Is the finish late now?','Work out a recovery plan with the team and subs, then reschedule.'],['Do the crews and subs agree with the 3-week look-ahead?','If not, make their changes and reschedule until they do.'],['Does the log and health check look clean?','Run the audit again after the last change.'],['Has the contract changed?','Yes: save a scenario and go to Step 3 (module 3.8). No: save the weekly baseline and you\'re done.']].map(([q,a])=>`<li><b>${q}</b>${a}</li>`).join('')}</ol><h4>Scenario or baseline?</h4>${tbl(['','Baseline','Scenario'],[['What it is','A snapshot for the record','A working copy for trying things'],['Can you edit it?','No, leave it alone','Yes'],['Use it to','Measure how the job is doing','Test a change before it touches the live schedule']])}`}
};
window.COURSE.refs.R5={t:'Garage practice project',lead:'Everything you need to build the practice schedule used all through this course.',blocks:[{html:Object.values(window.COURSE.garage).join('')}]};
window.COURSE.refOrder.push('R5');
}
