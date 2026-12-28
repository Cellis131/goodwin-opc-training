Object.assign(window.COURSE.mods,{
'3.1':{t:'Baselines and the update process',les:'Lessons 16, 19 and 21',min:35,
 goals:['Explain the four baseline types','Save and name baselines the Goodwin way','Compare the schedule to a baseline','Describe the three steps of a weekly update'],
 ideas:[['A baseline is a snapshot','It freezes the schedule at a moment so you can compare against it later. The live schedule keeps moving.'],['Original and current','The original baseline is the approved plan. The current baseline is last week\'s update, saved each week.'],['Weekly naming','Weekly baselines are named with the job number, data date and week number, like GAR-260907-W2. They go in category 80 - Internal Weekly Updates and are set as Current.'],['Three steps every week','Step 1: status what happened. Step 2: make elective revisions. Step 3: close out and save.']],
 why:['A weekly baseline is a contemporaneous record: what everyone knew and agreed to at the time. That\'s the strongest evidence you can have if dates are ever disputed.','Comparing against last week shows exactly what changed. Comparing against the original shows how far the job has drifted from the plan.'],
 vids:['2.05.05','2.05.06'],
 tips:[['Update every week','Weekly updates keep the record tight. Longer gaps make it harder to remember what happened.',''],['Daily reports feed the update','Actual dates and hours come from daily reports. Ask the field to fill them in fully.',''],['Level 2 can\'t change baselines','You can save and view them. Changing or deleting one is an admin task.','warn'],['Pick the category first','It shows the naming pattern, so you know what to type.','']],
 prac:{intro:'Do these in your garage project.',items:['Save your finished garage schedule as the Original baseline','Save a second baseline as Current, named GAR-260831-W1, to stand in for last week\'s update','Open CM01w and CM02w and find the baseline bars','Open Schedule Comparison and compare the two baselines']},
 quiz:[
  ['What does the current baseline hold?',['The original bid','Last week\'s update','The owner\'s schedule','Nothing'],1,'It\'s saved every week at the end of the update.'],
  ['Which name follows the weekly standard?',['Week 5','400-261204-W5','garage update','W5-2026'],1,'Job number, data date as YYMMDD, then the week number.'],
  ['Which view compares against the original baseline?',['CM01w','CM02w','UP01w','RP01w'],0,'CM01w is the original. CM02w is the current.'],
  ['What happens in Step 1?',['Elective changes','Statusing what actually happened','Pricing a change order','Saving the original baseline'],1,'Step 1 records progress. Changes come in Step 2.'],
  ['Why are weekly baselines valuable later?',['They look nice','They\'re a contemporaneous record','They\'re required by Oracle','They speed up OPC'],1,'They show what was known and agreed at the time.']
 ]},

'3.2':{t:'Views, printing and sharing',les:'Lessons 17 and 19',min:35,
 goals:['Tell workspace, project and personal views apart','Copy a workspace view to make your own','Print a clean schedule to PDF','Share a page or export to Excel'],
 ideas:[['Three kinds of view','Workspace views end in W and are company standards. Project views end in P. Personal views carry your initials.'],['Two printouts','RP01w is the owner printout. RP02w is the subcontractor printout, with float hidden.'],['Print settings matter','Tabloid landscape, fit to one page wide, quarter-inch margins, repeated headings and row numbers.'],['Share, don\'t screenshot','The Share button sends a link that opens the same project and view.']],
 why:['A clean, consistent printout is what owners and subs actually see. Standard views and print settings make every Goodwin schedule look the same and read the same.','Hiding float from subs keeps them focused on the dates you need, not the slack they think they have.'],
 vids:['1.02.07','1.01.06'],
 tips:[['Reset before copying','A workspace view may carry your unsaved tweaks. Reset first so your copy starts clean.',''],['Background graphics','Without it, Gantt bars disappear from the PDF.','warn'],['Ordinal dates on exports','Dates in Excel downloads may need formatting before you send them.','']],
 prac:{intro:'Do these in your garage project.',items:['Open RP01w and RP02w and find what\'s different','Reset BL01w and save a personal copy with your initials','Print RP01w to PDF with the Goodwin print settings','Share a link to your view with a classmate','Download the activities to Excel']},
 quiz:[
  ['A view ending in P is a…',['Workspace view','Project view','Personal view','Printout'],1,'W is workspace, P is project, initials are personal.'],
  ['Which printout hides float?',['RP01w','RP02w','UP01w','BL01w'],1,'RP02w is for subcontractors.'],
  ['Your PDF has no Gantt bars. What\'s missing?',['Fit to page','Background graphics','Row numbers','Landscape'],1,'Turn on background graphics in the print dialog.'],
  ['What should you do before copying a workspace view?',['Delete it','Reset it','Rename it','Print it'],1,'Reset clears unsaved tweaks.'],
  ['Someone needs the schedule but has no OPC. What do you send?',['A Share link','A PDF or Excel download','Your password','Nothing'],1,'Share links need OPC. PDFs and Excel don\'t.']
 ]},

'3.3':{t:'Entering actuals',les:'Lessons 18 and 19',min:40,pic:'actuals',
 goals:['Status activities that finished, are in progress, or didn\'t start','Use remaining duration and expected finish correctly','Enter actuals in UP01w','Avoid the common statusing mistakes'],
 why:['Actuals are the facts of the job. Getting them right is what makes everything after them, from the critical path to the forecast finish, trustworthy.','The progress spotlight in UP01w shows the activities that should have moved since last week, so nothing gets skipped.'],
 vids:['2.08.01'],
 tips:[['Actuals can\'t be in the future','Actual dates must be before the data date.','warn'],['Remaining counts from the data date','Two days remaining means two working days after the data date.',''],['Don\'t fix logic in Step 1','Adding predecessors or constraints is a Step 2 change.','warn'],['Ask the field','Use daily reports and the foremen\'s turnaround form, not a guess from the office.','']],
 prac:{intro:'It\'s Monday, 7 September, and the field just handed you these. Enter them in your garage project in UP01w and check each one off.',cols:['Activity','Actual start','Actual finish','What\'s left'],num:[1,2],rows:[
  ['Prepare and Submit Concrete Mix Design','24 Aug','3 Sep','Done'],
  ['Review and Approve Mix Design','4 Sep','','Expected finish 17 Sep'],
  ['Mobilization','25 Aug','2 Sep','Done'],
  ['Install Erosion Control, Clear and Grub','26 Aug','','1 day remaining'],
  ['Excavate Foundation','3 Sep','','3 days remaining']]},
 quiz:[
  ['An activity finished last week. What do you enter?',['Remaining duration','Actual start and actual finish','Expected finish','Nothing'],1,'Both actual dates mark it complete.'],
  ['An activity is half done. What do you enter?',['Actual finish','Actual start and remaining duration','A constraint','A new predecessor'],1,'Actual start plus what\'s left from the field.'],
  ['When do you use expected finish?',['Always','For committed dates more than a week out','Never','For milestones only'],1,'Like an owner review with a known date.'],
  ['An activity didn\'t start. What do you do in Step 1?',['Add a constraint','Leave it blank and note why','Delete it','Give it an actual start anyway'],1,'OPC moves it to the data date. Fixes come in Step 2.'],
  ['Can an actual date be after the data date?',['Yes','No','Only for milestones','Only with admin rights'],1,'Actuals are history, so they come before the data date.'],
  ['What does the yellow spotlight in UP01w show?',['Critical activities','Last week\'s window','Constraints','Resources'],1,'Everything inside it should be checked.']
 ]},

'3.4':{t:'Scheduling and auditing the update',les:'Lessons 18, 20 and 21',min:35,
 goals:['Schedule with the right data date','Read the log for update problems','Fix out-of-sequence progress','Analyze the critical path and variances'],
 ideas:[['Data date at midnight','The data date is the start of the day, so work done that day hasn\'t happened yet.'],['Out-of-sequence progress','An activity started before its predecessor finished. The health check flags it.'],['Retained logic','Goodwin schedules with retained logic, so remaining work still waits on unfinished predecessors.'],['Variance tells the story','CM02w shows finish variance against last week. Negative means it slipped.']],
 why:['Statusing without auditing hides problems. A quick look at the log and health check catches bad actuals before anyone sees the printout.','The critical path and variances are what you explain in the narrative. They tell the owner what changed and why.'],
 vids:['2.05.03','2.11.01','2.08.03'],
 tips:[['Invalid progress','Actual dates after the data date or remaining work before it show up as invalid. Fix them before going on.','warn'],['Retained logic vs. progress override','Retained logic is the Goodwin standard. Don\'t switch it.',''],['Write it down','Note what changed on the critical path for the narrative.',''],['One person runs the schedule','Only the person who owns the project\'s schedule should press Schedule. That way everyone knows whose dates they\'re looking at.','warn']],
 prac:{intro:'Audit your garage update.',items:['Schedule with the data date set to 7 Sep 2026 and the log on','Read the log warnings','Run the health check and find out-of-sequence activities','Filter to the critical path','Make a personal negative-variance filter on a personal copy of CM02w']},
 quiz:[
  ['When is the data date?',['End of the day','Midnight at the start of the day','Noon','Whenever you schedule'],1,'Work that day hasn\'t happened yet.'],
  ['What is out-of-sequence progress?',['A finished milestone','Work that started before its predecessor finished','A deleted activity','A constraint'],1,'The health check flags it.'],
  ['Which scheduling option does Goodwin use?',['Progress override','Retained logic','Actual dates','None'],1,'Remaining work still waits on unfinished predecessors.'],
  ['Where do you see finish variance against last week?',['CM01w','CM02w','RP02w','BL03w'],1,'CM02w compares to the current baseline.'],
  ['The health check shows invalid progress. What first?',['Ignore it','Check the actual dates','Delete the activity','Add constraints'],1,'Bad actuals are the usual cause.']
 ]},

'3.5':{t:'Updating resources',les:'Lessons 18 and 19',min:30,
 goals:['Enter actual hours from daily reports','Forecast remaining hours','Find over-allocated weeks','Switch duration types for updating'],
 ideas:[['UP02w for resources','The resource input view shows each assignment\'s actual, remaining and at-completion units.'],['At completion = actual + remaining','Enter actuals and adjust remaining, and the total follows.'],['Analysis shows overload','Resources, Analysis lists each resource by week. A red triangle means more work than time.'],['Different duration type now','During updates, use fixed duration and units so hours you enter stay put.']],
 why:['Tracking hours shows whether crews are running over or under the plan long before the job is done.','A forecast of remaining hours tells the field how many people they\'ll need over the next few weeks.'],
 vids:[],
 tips:[['Hours from daily reports','The office shouldn\'t guess hours. Use what the field logged.',''],['Over-allocation is a conversation','Red hours mean talk with the superintendent, not just level the schedule.',''],['Duration type changes behavior','The wrong type can change hours when you change remaining duration.','warn']],
 prac:{intro:'Update resources on your garage project.',items:['Open UP02w','Enter actual hours for two assignments','Adjust remaining units on one in-progress assignment','Open Resources, Analysis and look for red Under/Over hours','Check duration types on in-progress activities']},
 quiz:[
  ['At completion units equal…',['Actual only','Actual plus remaining','Planned only','Remaining minus actual'],1,'Actual plus remaining.'],
  ['Where do actual hours come from?',['A guess','Daily reports','The owner','The baseline'],1,'Use what the field logged.'],
  ['Which view is for resource updating?',['UP01w','UP02w','BL01w','RP01w'],1,'UP02w is resource input.'],
  ['What duration type do you use during updates?',['Fixed duration and units','Fixed units per time','Anything','Fixed units only'],0,'It keeps the hours you enter in place.'],
  ['Where do you see over-allocation?',['The Resources Analysis page','Risk register','Preferences','Baselines'],0,'The Under/Over rows show it by week.']
 ]},

'3.6':{t:'Look-ahead and closing the update',les:'Lessons 19, 20 and 21',min:35,
 goals:['Turn on the look-ahead filter','Collect the update from the field','Get buy-off on the plan','Close the update and save the baseline'],
 ideas:[['Look-ahead window','One week back and three weeks forward, plus anything in progress. Set to Any.'],['Twice the update period','A weekly update gets at least a two-week look-ahead. Goodwin uses more.'],['Turnaround form','A printout with yellow columns for the field to fill in actual dates and remaining.'],['Should, can, will, did','Buy-off means the people doing the work agree they can and will do it.']],
 why:['The look-ahead is the part of the schedule the field actually uses. It turns the plan into this week\'s work.','Closing the update the same way every week means nothing gets missed and the record stays clean.'],
 vids:['2.08.04'],
 tips:[['Include in-progress work','Long activities that started weeks ago still belong on the look-ahead.',''],['Make it the field\'s plan','A look-ahead the foremen didn\'t agree to won\'t happen.',''],['Don\'t skip the baseline save','Without it, next week has nothing to compare against.','warn'],['How far to look ahead','Look back one update period and ahead at least two. Weekly updates use one week back and three ahead.','']],
 prac:{intro:'Close your garage update.',items:['Turn on the two LA filters and In Progress, with Match set to Any applied','Print the turnaround form to PDF','Fill it in for two activities and enter them','Save the weekly baseline as Current, named GAR-260907-W2','Print RP01w for the owner']},
 quiz:[
  ['What window does the Goodwin look-ahead cover?',['Next week only','One week back to three weeks forward, plus in progress','The whole job','Last month'],1,'And it\'s set to Any.'],
  ['How long should a look-ahead be?',['Same as the update period','At least twice the update period','One day','Six months'],1,'Weekly updates need at least two weeks.'],
  ['What\'s the turnaround form?',['A change order','A printout with yellow columns for field updates','A risk form','A timesheet'],1,'The field fills in actuals and remaining.'],
  ['What closes the update?',['Deleting old baselines','Saving the weekly baseline as Current','Emailing the PM','Leveling resources'],1,'Then send the owner printout.'],
  ['What does buy-off mean?',['The owner paid','The field agrees they can and will do the work','The PM signed','Nothing'],1,'Should, can, will, did.']
 ]},

'3.7':{t:'Elective revisions and scenarios',les:'Lessons 20 and 21',min:35,
 goals:['Use a scenario for Step 2 changes','Make recovery changes cleanly','Copy and rename work with find and replace','Fix out-of-sequence logic properly'],
 ideas:[['Scenario first','Before any Step 2 change, create a scenario so you can compare and back out.'],['Change the current schedule','Once the changes are agreed, make them in the current schedule.'],['Recovery','Show how you\'ll recover lost time, using the same compression order as optimizing.'],['Allowances need notes','Any allowance gets a discussion note saying what it\'s for.']],
 why:['Step 2 is where the plan changes on purpose. Doing it in a scenario keeps Step 1 facts separate from choices.','Clean revisions are easier to explain to an owner and easier to defend later.'],
 vids:['2.05.04','2.08.06'],
 tips:[['Never Replace All','Replace one at a time so you don\'t rename the wrong things.','warn'],['Out-of-sequence fix','Use a finish-to-finish so the remaining work still waits.',''],['One scenario per option','Keep options separate so you can compare them.',''],['Ways to win back time','Shorten a duration with a bigger crew, switch to a 5x10 calendar, or use the schedule allowance. If you use the allowance, write down why.','']],
 prac:{intro:'Make a Step 2 change in your garage project.',items:['Create a scenario named UMW03.1','Add a recovery change in the scenario','Compare it to the current schedule','Copy a WBS element and rename with find and replace one at a time','Remove progress from the copied activities']},
 quiz:[
  ['What do you make before Step 2 changes?',['A new project','A scenario','A baseline only','A filter'],1,'Scenarios let you compare and back out.'],
  ['Which name follows the scenario standard?',['Option A','UMW03.1','Scenario new','Test'],1,'UMW03.1, .2, .3.'],
  ['Why never Replace All?',['It\'s slow','It can rename things you didn\'t mean to','It\'s admin only','It deletes activities'],1,'Replace one at a time.'],
  ['What goes with every allowance?',['A constraint','A discussion note','A resource','A baseline'],1,'Say what it\'s for.'],
  ['Copied activities show actuals. What do you do?',['Leave them','Remove progress','Delete the WBS','Add lags'],1,'Copies shouldn\'t carry old progress.']
 ]},

'3.8':{t:'Change management and impact',les:'Lesson 21',min:40,
 goals:['Set up the change management WBS','Insert a change from the CMAR template','Measure a change\'s schedule impact','Explain concurrent delay and extended general conditions'],
 ideas:[['CM WBS under milestones','Change management lives in a CM element right below the milestones.'],['Three phases','Each change has phases from identification through approval and the work itself.'],['Point of impact','A milestone marks where the change hits the schedule.'],['Impact before pricing','Know the time impact before you price the change.']],
 why:['A change that isn\'t in the schedule can\'t be measured. Putting it in the CM WBS shows the impact and protects Goodwin\'s right to time.','Extended general conditions cost money. Knowing the impact before pricing makes sure that cost is included.'],
 vids:[],
 tips:[['Can\'t do it in a scenario','Add WBS from Project only works in the current schedule. Add first, then tie in within a scenario.','warn'],['Concurrent delay','If two delays overlap, the impact is shared. Document both.',''],['Keep the IDs','Retaining the template IDs keeps every change consistent.','']],
 prac:{intro:'Add a change to your garage project.',items:['Create the CM WBS under milestones','Add a change from the CMAR template keeping source IDs','Give the phases durations and add a point of impact milestone','Tie it in within a scenario and schedule','Compare the finish date to the current schedule']},
 quiz:[
  ['Where does the CM WBS go?',['At the bottom','Right under milestones','In a separate project','Under punch list'],1,'Right below the milestones.'],
  ['Which template do you use for changes?',['Template 0','CMAR','BL01w','RP01w'],1,'CM01 uses the CMAR template.'],
  ['Can you Add WBS from Project inside a scenario?',['Yes','No','Only admins','Only on weekends'],1,'Add it in the current schedule, then tie it in within a scenario.'],
  ['When should you know the time impact?',['After pricing','Before pricing','Never','At closeout'],1,'Impact first so the price includes time costs.'],
  ['What is concurrent delay?',['One delay','Two delays that overlap','A late sub','A holiday'],1,'Document both delays.']
 ]}
});
