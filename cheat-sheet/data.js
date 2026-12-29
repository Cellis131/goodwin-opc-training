/* All the content of the OPC cheat sheet. **bold** = words you see on the OPC screen.
   Ids are saved with people's ticks: add new ones freely, but never rename or reuse an old one.
   m = the matching module in the Goodwin OPC Training course. */
window.SHEET={
/* ---------- new project, in order. Each item: [id, text, how-to id or ''] ---------- */
path:[
 {id:'gather',t:'Gather what you need',why:'Ten minutes here saves you from retyping an ID or guessing at a contract date later.',items:[
  ['g-num','Job number, with no decimal. It becomes the project ID',''],
  ['g-dates','Contract start, completion dates and any milestones the contract names',''],
  ['g-scope','Drawings, specs and the submittal list',''],
  ['g-limits','Limits on when you can work: lane closures, cold weather, owner blackout dates',''],
  ['g-team','Names of everyone who needs access. It\'s easiest to add them while you create the project',''],
  ['g-level','How detailed it needs to be: a bid schedule needs far fewer activities than a construction schedule','']]},
 {id:'create',t:'Create the project',why:'Template 0 brings Goodwin\'s calendars, codes, numbering and schedule settings with it.',items:[
  ['c-ws','Check you\'re in the right workspace: **Projects** for a live job, **Training** for practice','find-ws'],
  ['c-new','Create it from **Template 0** with status **Planned**','new-project'],
  ['c-perm','Change yourself from Administrator to your Level 2 set','perm'],
  ['c-star','Star the project so it stays at the top of the list','open-project']]},
 {id:'setup',t:'Set it up',why:'Projects with blank codes drop out of company reports.',items:[
  ['s-codes','Fill in the five GBC project codes','proj-codes'],
  ['s-loc','Add the location and a short description','summary'],
  ['s-cal','Check the default calendar before you add any activities','default-cal'],
  ['s-dur','Check the default duration type is **Fixed Duration & Units/Time**','dur-type']]},
 {id:'risk',t:'Log the risks',why:'The register starts at the proposal stage, not when something goes wrong.',items:[
  ['r-add','Add the threats and opportunities you already know about','risk'],
  ['r-own','Give each one a category, a status, one owner and a review frequency','risk']]},
 {id:'wbs',t:'Build the WBS',why:'The WBS is the outline everything hangs from. Get it right before you add activities.',items:[
  ['w-ms','Put **Milestones** (M) at the top','wbs-add'],
  ['w-main','Add the main sections, such as Pre-Construction, Start Up and Construction','wbs-add'],
  ['w-pkg','Under Pre-Construction, group submittals and procurement by package','wbs-add'],
  ['w-own','Give each section a responsible manager','']]},
 {id:'acts',t:'Add the activities',why:'Name the work the way the field says it. Start every name with a verb.',items:[
  ['a-ms','Add the start and finish milestones first','act-add'],
  ['a-sub','Add a submittal pair for each package: prepare and submit, then review and approve','submittal'],
  ['a-work','Add the construction work, in the lowest WBS element it fits','act-add'],
  ['a-pm','Add PM and admin as a **Level of Effort**','loe'],
  ['a-code','Create and assign codes for area or trade if you\'ll want to sort by them','codes']]},
 {id:'time',t:'Set calendars and durations',why:'The wrong calendar makes every date after it wrong, even with perfect logic.',items:[
  ['t-cal','Put owner reviews and completion milestones on a 7-day calendar, normal work on 5x8','act-cal'],
  ['t-lim','Make a project calendar for each work restriction','proj-cal'],
  ['t-dur','Enter durations you got from the foremen who\'ll do the work','durations'],
  ['t-zero','Filter for work that still has a zero duration','zero']]},
 {id:'crew',t:'Load crews and equipment',why:'This shows whether you have the people and machines to hit the dates.',items:[
  ['l-crew','Assign self-performed labor and company equipment in **BL03w**','res-assign'],
  ['l-staff','Put the PM and superintendent on PM and admin at their share of the week','staff'],
  ['l-gap','Check for construction activities with no resources','health']]},
 {id:'logic',t:'Link the work',why:'Each activity needs a reason to start and something waiting on it to finish.',items:[
  ['k-fs','Link the work finish-to-start wherever you can','link'],
  ['k-pm','Tie PM and admin start-to-start and finish-to-finish to the milestones','loe'],
  ['k-ends','Leave only two open ends: the start milestone and the finish milestone','trace']]},
 {id:'check',t:'Schedule and check it',why:'Schedule after each section, not once at the end, so problems show up while they\'re small.',items:[
  ['x-f9','Schedule with **F9**, then Enter','schedule'],
  ['x-con','Put **Finish On or Before** the contract date on the completion milestone','constraint'],
  ['x-log','Read the scheduling log warnings','log'],
  ['x-health','Run the health check and fix what it flags','health']]},
 {id:'pull',t:'Bring in the finish date',why:'First drafts usually finish late. Start with the changes that cost nothing.',items:[
  ['p-crit','Filter to the critical path','critical'],
  ['p-est','Re-estimate long durations first, then overlap work, then add crew','compress'],
  ['p-load','Check no crew is overbooked after your changes','overload'],
  ['p-buy','Get the foremen to agree to the plan','']]},
 {id:'base',t:'Save the baseline',why:'From here on you measure the job against this snapshot.',items:[
  ['b-orig','Save the approved schedule as the **Original** baseline','bl-original'],
  ['b-narr','Write a short narrative: critical path, constraints and assumptions',''],
  ['b-print','Print **RP01w** for the owner and **RP02w** for subs','print'],
  ['b-week','Start the weekly update','']]}
],
/* ---------- weekly update ---------- */
weekly:[
 {t:'Step 1. Status what happened',note:'Facts only. Don\'t touch logic or constraints yet.',items:[
  ['u-last','Confirm last week\'s baseline was saved','bl-weekly'],
  ['u-view','Open **UP01w** and check the yellow spotlight covers last week','actuals'],
  ['u-get','Collect the update from the field: daily reports, foremen, turnaround form','turnaround'],
  ['u-act','Enter the actuals','actuals'],
  ['u-dd','Move the data date and schedule','data-date'],
  ['u-aud','Audit: scheduling log and health check','log'],
  ['u-var','Analyze: critical path, variances and comparison','variance'],
  ['u-res','Enter resource hours and adjust what\'s left','res-update'],
  ['u-over','Check for overbooked weeks','overload'],
  ['u-look','Print the look-ahead and get buy-off','lookahead']]},
 {t:'Step 2. Change the plan, only if it needs it',note:'No changes? Skip to Step 3.',items:[
  ['v-scen','Create a scenario before you change anything','scenario'],
  ['v-chg','Make the recovery, logic or duration changes in the scenario','compress'],
  ['v-cmp','Compare it to the current schedule','compare'],
  ['v-app','Agree the change, then make it in the current schedule','scenario'],
  ['v-note','Note every change in a discussion or the narrative','notes']]},
 {t:'Step 3. Close out',note:'Same way every week, so nothing gets missed.',items:[
  ['z-f9','Schedule and run the health check one last time','health'],
  ['z-bl','Save the weekly baseline: category 80, type **Current**','bl-weekly'],
  ['z-prt','Print **RP01w** for the owner and **RP02w** for subs','print'],
  ['z-nar','Send the narrative with the printout','']]}
],
/* ---------- how do I ---------- */
how:[
{g:'Get around',items:[
 {id:'signin',t:'Sign in',m:'1.2',s:['In Edge or Chrome, go to **primavera-us2.oraclecloud.com** and sign in with your Goodwin account.','Landed on the **Construction and Engineering Lobby**? Click **•••** on your project\'s row, then **Open in Application**.']},
 {id:'open-project',t:'Open a project',m:'1.2',s:['Click the object selector. It\'s the project name in the blue bar, or **Select an item…** if nothing is open.','Click **Project** on the left of the list and pick yours. Click its star to keep it at the top.','Not there? Click **View Projects List** at the bottom.'],n:'Read the line under the name before you click. **Training** is practice. **Projects** is a live job.'},
 {id:'find-ws',t:'Switch workspace',m:'1.5',s:['Click the object selector, then **Workspace** on the left.','Pick **Projects** for live jobs or **Training** for practice.'],n:'Never build practice work in Projects. It shows up in company reports.'},
 {id:'activities',t:'Get to the Activities page',m:'1.2',s:['Open the project.','Main menu (three lines, top left) → **Schedule** → **Activities**.'],n:'You\'ll do most of your work on this page.'},
 {id:'view',t:'Switch or reset a view',m:'1.2',s:['Click the box above the grid that starts with **View:**.','Goodwin\'s views are under **Workspace** and end in w.','If it says **(Edited)** and you want it back to normal, choose **Reset View**, then **Yes**.']},
 {id:'collapse',t:'Collapse, expand and zoom to fit',m:'1.2',s:['Point at the left end of the column header row, just left of the **#**, and click the gear.','Use **Collapse To** → **WBS Level 2**, or **Expand All**.','To fit the whole job, right-click the months above the bars → **Calendar Timescale** → **Zoom to fit**.']},
 {id:'search',t:'Search the schedule',m:'2.5',s:['Use the **Search** box at the right end of the bar above the grid. The box in the blue bar searches all of OPC.','A space finds either word. Quotes find the exact phrase.','Click the **X** to clear it.']},
 {id:'prefs',t:'Set your preferences the Goodwin way',m:'1.3',s:['Click your picture or initials → **Preferences…**','**Display Density**: Compact. **Codes**: Path. **Other Objects**: ID - Name.','**Date Format**: Day, Month, Year, with **Month name** and **Leading zeros** on and **Four digit year** off.','Turn on **Show Actuals** and **Show Constraints**.','**Display Units in**: Hour. **Units/Time Format**: Show as Units/Duration. **Display Durations in**: Day, with **Sub units** on.','**Save Views**: Save views manually.','Click Save, then refresh the page (F5).']},
 {id:'help',t:'Find help and Oracle\'s videos',m:'1.1',s:['Click **?** in the blue bar. It opens help for the page you\'re on.','For videos, click **•••** in that panel → **Oracle University**. You need a free Oracle account.']}
]},
{g:'Start a project',items:[
 {id:'new-project',t:'Create a project from Template 0',m:'2.1',s:['Object selector → **Project** → **View Projects List**. Check the workspace in the blue bar.','Click **Add** → **Project…**','Type the name, and the job number as the ID with no decimal.','**Do you want to copy from an existing project or template?** → **Yes**.','Set **When will this project start?** to the real start. It also becomes the data date.','Scroll down and change the status from **Active** to **Planned**.','Click the **•••** by the template box, set **Filter By** to **Templates**, pick **Template 0**, then **Select**.','Click **Next** once per page. On **User and Group Access**, add your teammates.','On **Summary**, check it and click **Add Project**.'],n:'Go slowly. From the second page on, **Finish** sits right beside **Next** and makes the project early. After it\'s made, Level 2 can\'t add teammates, so you\'d have to ask the enablement team.'},
 {id:'perm',t:'Change yourself to Level 2',m:'2.1',s:['Open the project, then main menu → **Project Team** → **Security**.','On your row, double-click **Administrator** under **Project Permission Sets**.','Type L2 and pick the **GBC PS-PJ L2** set, then save.'],n:'Check it before you save, because it locks. OPC makes you administrator of anything you create, and an administrator can delete the whole project by accident.'},
 {id:'proj-codes',t:'Fill in the project codes',m:'2.1',s:['On the Projects list, click the **View:** box and pick **02w Project Codes Assignment**.','On your row, fill in **GBC Current Project Phase**, **GBC Market**, **GBC Delivery Method**, **GBC Project Size Estimate** and **Construction Value**.']},
 {id:'summary',t:'Add the description and location',m:'2.1',s:['Main menu → **Summary & Settings** → **Details**.','Type a sentence or two in **Description**.','Scroll to **Location**, type the address and click **Locate**.'],n:'The other settings came from Template 0. Look, but don\'t change them.'},
 {id:'default-cal',t:'Check the default calendar',m:'2.6',s:['Main menu → **Summary & Settings** → **Details**.','Read **Calendar**. Click the **•••** to change it.'],n:'Do this before you add activities. New ones pick it up, old ones don\'t change.'},
 {id:'risk',t:'Add a risk',m:'2.2',s:['Main menu → **Risk** → **Risk Register** → **Add**.','Name it. In the **General** tab set **Type**, **Status** and **Identified Date**.','Fill in **GBC Risk PESTLE Code** in the list.','Put one person in **Manager**.','On **Risk Details**, set how often it gets reviewed.']},
 {id:'p6',t:'Bring in a P6 or Microsoft Project file',m:'2.1',s:['Send the file to the enablement team. Imports are an admin task, so they don\'t overwrite the workspace standards.']}
]},
{g:'Build the schedule',items:[
 {id:'wbs-add',t:'Add a WBS element',m:'2.3',s:['On the Activities page in **BL01w**, right-click a WBS row (the colored ones).','**Add Child WBS** goes one level down. **Add Sibling WBS** stays at the same level.','Type the name and a short code in the **General** tab, like CN for Construction.']},
 {id:'wbs-move',t:'Move or copy a WBS element',m:'2.3',s:['Clear any column sort first: click the small arrow on the sorted header → **Sort**.','Click the row and press **Alt+Up** or **Alt+Down**. **Alt+Right** moves it down a level.','To copy, right-click → **Copy Row**, then paste where it goes. Bring the relationships and renumber.'],n:'If Move Up is missing, a column is sorted.'},
 {id:'act-add',t:'Add an activity',m:'2.4',s:['Click the WBS row it belongs to, or the activity it should follow.','Press **Insert**. The next ID fills in by itself.','In the **General** tab, type the **Name** and pick the **Type** and **Calendar**.','Type the duration in the **Plan Dur** column.'],n:'Red stars mark the required fields.'},
 {id:'submittal',t:'Add a submittal pair',m:'2.10',s:['Add "Prepare and Submit …" on the normal 5x8 calendar.','Add "Review and Approve …" on the 7-day calendar.','Link them finish-to-start, then link the approval to the work that needs it.'],n:'Small submittals can share one activity, with a task for each.'},
 {id:'loe',t:'Set up PM and admin',m:'2.9',s:['Add an activity with the type **Level of Effort**.','Give it the start milestone as a predecessor, type SS.','Give it the finish milestone as a successor, type FF.'],n:'Its bar stretches to match the job. Don\'t type a duration for it.'},
 {id:'excel',t:'Import activities from Excel',m:'2.4',s:['Click **Actions** above the grid → **Download Import Template**.','Fill it in, or send it to a foreman who doesn\'t have OPC.','**Actions** → **Import…** and choose the file.'],n:'If Import is gray, send the file to the enablement team.'},
 {id:'tasks',t:'Add tasks inside an activity',m:'2.5',s:['Click the activity, then the **Tasks** tab below the grid.','Click **Add** and type each step.'],n:'Good for long activities, and for grouping small submittals.'},
 {id:'act-cal',t:'Change an activity\'s calendar',m:'2.6',s:['Click the activity and open the **General** tab.','Click the **•••** in **Calendar** and pick one.'],n:'**(p)** after the name is a project calendar. **(rw)** is a workspace one.'},
 {id:'proj-cal',t:'Make a calendar for a work restriction',m:'2.6',s:['Main menu → **Summary & Settings** → the **+** beside **Dictionaries** → **Calendars**.','Click **Add…** and name it for the restriction.','Click **Manage Exceptions** and block out the dates.','Assign it to the activities it affects.','To shade it on the bars, click **Gantt Settings** at the bottom right and add a curtain.']},
 {id:'durations',t:'Enter durations',m:'2.6',s:['Click the **Plan Dur** cell and type a number with a letter: 5d, 2w or 40h.','OPC turns it into days.'],n:'Ask the foreman what crew the duration assumes, and write it down.'},
 {id:'zero',t:'Find work with no duration',m:'2.6',s:['Funnel → **Manage Filters…** → **Add**.','Set planned duration equal to 0 and type equal to Activity Dependent, with **All applied**.']},
 {id:'link',t:'Link two activities',m:'2.9',s:['Click the activity, then the **Relationships** tab.','Click **Assign…** beside **Predecessors** or **Successors**.','Click the other activity in the panel, then the black **+**.','Change the type or lag in its cell if you need to.'],n:'Faster: drag from the end of one bar to the start of the next. For several, Ctrl-click them in work order, right-click and choose the link command.'},
 {id:'trace',t:'Follow the logic and find open ends',m:'2.9',s:['Click an activity, then the **Trace Logic** tab. Set the predecessor and successor levels with the arrows.','To find open ends, run the health check and open **No Predecessors** and **No Successors**.'],n:'Your activity is green. Red boxes are critical.'},
 {id:'notes',t:'Leave a note on an activity',m:'2.10',s:['For a conversation, click the speech bubble beside the name. Type @ and a name to notify someone.','For a note everyone sees, use the **Activity Note** column in **BL01w**.','For a longer write-up, use **Notebook Topics** beside it.'],n:'Discussions don\'t print or export.'}
]},
{g:'Crews and equipment',items:[
 {id:'res-assign',t:'Assign a resource',m:'2.8',s:['Switch to **BL03w**. Click **Layout** → **Grid** for more room.','Click the activity → **Resource Assignments** tab → **Assign…**, or press **Ctrl+Alt+R**.','Set **Filter By** to **Workspace** to see everything, and search.','Click the resource, then **Assign**.']},
 {id:'crew-size',t:'Set the crew size',m:'2.8',s:['In **Resource Assignments**, find **Planned Units/Time**.','8h/d is one person. Two laborers is 16h/d.']},
 {id:'staff',t:'Load the PM and superintendent',m:'2.8',s:['Assign the placeholder PM and superintendent to the PM and admin activity.','Lower **Planned Units/Time** if they split their time. Half time is 4h/d.']},
 {id:'batch',t:'Load many activities at once',m:'2.8',s:['Main menu → **Schedule** → **Assignment List**.','Click **Assign…**, choose the activities, then the resource.']},
 {id:'replace',t:'Swap a placeholder for a real person',m:'2.8',s:['Right-click the activity → **Replace Resource**.','Pick the placeholder, then the named person. The hours stay.']},
 {id:'dur-type',t:'Check the duration type',m:'2.7',s:['For the project: main menu → **Summary & Settings** → **Settings** → **Activity Defaults**.','For one activity: the **General** tab.','Build with **Fixed Duration & Units/Time**. Update with **Fixed Duration & Units**.']},
 {id:'overload',t:'Find overbooked weeks',m:'2.12',s:['Main menu → **Resources** → **Analysis**.','Scroll along the weeks and look at the **Under/Over** rows. A red triangle means more work than time.','Move the activity, add crew, or talk to the superintendent.']}
]},
{g:'Schedule and check',items:[
 {id:'schedule',t:'Run the scheduler',m:'2.10',s:['Press **F9** on the Activities page.','Check the **Data Date**. Leave **Settings** alone: **Retained Logic** and **Longest Path**.','Press Enter, or click **Schedule Now**.'],n:'Only the person who owns the schedule should run it.'},
 {id:'log',t:'Read the scheduling log',m:'2.11',s:['Press **F9** and tick **Display scheduling log upon completion**.','Click **Schedule Now** and go straight to the warnings.','Look for open ends, constraints, actual dates after the data date, and out-of-sequence work.']},
 {id:'health',t:'Run the health check',m:'2.11',s:['Click the heart icon at the top right of the Activities page.','Read the counts, not just the percent. Click a line\'s arrow to see its activities.','Fix **No Predecessors**, **No Successors**, **Dangling Start** and **Dangling Finish** first.','Reschedule, then click the round arrow in the panel to refresh.']},
 {id:'constraint',t:'Add the contract completion date',m:'2.11',s:['Click the completion milestone, then the **Status** tab.','Set **Primary Constraint** to **Finish On or Before** and enter the contract date.','Say why in a discussion or in the milestone\'s name.'],n:'A dark **C** appears beside the date. If total float goes negative, you\'re missing the contract date.'},
 {id:'critical',t:'Show only the critical path',m:'2.12',s:['Funnel → **Manage Filters…**','Under **Standard**, tick **Critical** → **Save**.','Untick it the same way when you\'re done.']},
 {id:'compress',t:'Pull the finish date in',m:'2.12',s:['Filter to the critical path. Shortening anything else won\'t help.','Make one change, press **F9** and Enter, and read **TF** on the completion milestone.','Work through the options in cost order. They\'re listed under Scheduling rules.','To shorten a loaded activity, set **Duration Type** to **Fixed Duration & Units** first. The hours stay and the crew grows.']},
 {id:'codes',t:'Create codes and group by them',m:'2.5',s:['Main menu → **Summary & Settings** → the **+** beside **Dictionaries** → **Codes** → **Add Code**.','Add values with the arrow beside **Add Code**. Make sure **Activities** is ticked under **Applies to**.','On the Activities page, assign values in each activity\'s **Codes** tab.','Save your own copy of the view, click the wrench, open **Grouping** and choose your code.']},
 {id:'filter',t:'Build a filter',m:'2.5',s:['Click the funnel → **Manage Filters…** → **Add** → project filter.','Set the field, condition and value.','Set **Match**: **All applied** needs every one, **Any applied** needs at least one. Tick your filter and **Save**.']}
]},
{g:'Update every week',items:[
 {id:'actuals',t:'Enter actuals',m:'3.3',s:['Switch to **UP01w**. You type in the dark yellow columns and work down the light yellow rows.','**Finished:** enter **Actual Start** and **Actual Finish**.','**In progress:** enter **Actual Start**, then what\'s left in **Rem Dur**.','**In progress with a committed date more than a week out:** enter **Actual Start** and **Expected Finish**. Leave **Rem Dur** alone.','**Didn\'t start:** leave it blank and note why with the speech bubble.'],n:'Actual dates must be before the data date.'},
 {id:'data-date',t:'Move the data date',m:'3.3',s:['Press **F9** after all the actuals are in.','Set the new **Data Date** and click **Schedule Now**.'],n:'It means midnight at the start of that day, so work done that day hasn\'t happened yet.'},
 {id:'variance',t:'See what slipped since last week',m:'3.4',s:['Switch to **CM02w**.','Scroll right to the finish variance column and sort it.','Negative numbers slipped.'],n:'**CM01w** does the same against the original baseline.'},
 {id:'res-update',t:'Enter resource hours',m:'3.5',s:['Switch to **UP02w** and click an activity.','In **Resource Assignments**, scroll right and type each resource\'s actual units from the daily reports.','Update the remaining units from the field\'s forecast.']},
 {id:'lookahead',t:'Make the look-ahead',m:'3.6',s:['Funnel → **Manage Filters…** and set **Match** to **Any applied**.','Under **Workspace**, tick **LA Finish DD -1w / +3w** and **LA Start DD -1w / +3w**.','Under **Standard**, tick **In Progress**, then **Save**.','Untick all three when you\'re done.'],n:'That gives you one week back, three weeks ahead and everything underway.'},
 {id:'turnaround',t:'Print the form the field fills in',m:'3.6',s:['Turn on the look-ahead filters and switch to **UP01w**.','Click the printer icon and save a PDF. The yellow columns are for the field to fill in.']},
 {id:'bl-original',t:'Save the original baseline',m:'3.1',s:['On the Activities page: **Actions** → **Add Baseline…**','Type the name and leave **Source** on **Current Schedule**.','Leave **Type** on **Original** and pick the category that fits.','Click **Add**.'],n:'This one has to come first. OPC only offers Original until one exists.'},
 {id:'bl-weekly',t:'Save the weekly baseline',m:'3.1',s:['**Actions** → **Add Baseline…**','Pick the category first: **80 - Internal Weekly Updates**.','Name it job number, data date, week number, like 400-261204-W5.','Set **Type** to **Current** and click **Add**.'],n:'Seems stuck? Check your user menu → **Manage Services** before you try again.'},
 {id:'compare',t:'Compare two versions',m:'3.1',s:['Main menu → **Schedule** → **Schedule Comparison**.','Leave the source on **Current Schedule**. Under the comparison, choose **Baseline or Scenario** and pick one.','Click **Compare** and read the **Change Type** column.']}
]},
{g:'Change the plan',items:[
 {id:'scenario',t:'Try a change in a scenario',m:'3.7',s:['**Actions** → **Add Scenario…** Name it like UMW03.1.','Click the box beside **Open:** above the grid and pick it under **Scenarios**.','Make the change, then **F9** and Enter.','Compare it to the current schedule.','Agreed? Set **Open:** back to **Current Schedule**, make the change there and post a note.'],n:'Check the **Open:** box before you change anything.'},
 {id:'rename',t:'Reuse a block of work',m:'3.7',s:['Right-click the WBS row → **Copy Row**, then paste it.','Click the arrow on the **Name** header → **Find and Replace**. Replace one at a time, never Replace All.','In **UP01w**, clear any actual dates on the copies.']},
 {id:'change-order',t:'Add a change order to the schedule',m:'3.8',s:['In the **Current Schedule**, add a **Change Management** element (CM) as a sibling of Milestones.','Right-click CM → **Add WBS from Project**.','Open **TMPCM - CM Templates rg** and choose the CMAR element.','Under **Activity ID Handling**, choose **Retain Source Activity IDs**, then **Add WBS**.','Set durations and add a milestone for the point of impact.','Create a scenario, link the change to the work it affects, and schedule.','Compare it to the current schedule. The finish variance is the time impact.'],n:'**Add WBS from Project** doesn\'t work inside a scenario. Know the time impact before you price the change, and include extended general conditions.'}
]},
{g:'Print and share',items:[
 {id:'print',t:'Print a schedule to PDF',m:'3.2',s:['Switch to **RP01w** for owners or **RP02w** for subs. RP02w hides float.','Click the printer icon. The Goodwin settings are already there: Tabloid, Landscape, one page wide.','Click **Print** at the top right and choose **Save as PDF**.','Under **More settings**, turn on **Background graphics**, then **Save**.']},
 {id:'share',t:'Send someone the schedule',m:'3.2',s:['Has OPC: click the share icon at the top right, pick the person and click **Share**. It opens your exact page.','No OPC: send a PDF, or click **Download** below the grid for Excel.']},
 {id:'own-view',t:'Save your own copy of a view',m:'2.5',s:['Click the **View:** box → **Reset View** first, so the copy starts clean.','Click it again → **Save View As…**','End a project view\'s name in P. Put your initials in a personal one.'],n:'**Save View** is gray on Goodwin\'s views because Level 2 can\'t change them.'}
]}
],
/* ---------- something's wrong: [what you see, likely cause, fix, how-to id] ---------- */
fix:[
 ['A button is gray or missing','Your permission set doesn\'t include it, or you\'re on the wrong kind of row','Click an activity, not a WBS row. Still missing? Ask the enablement team','perm'],
 ['I can\'t find my project','It\'s in the other workspace, or not shared with you','Object selector → **View Projects List**, then check both **Projects** and **Training**','open-project'],
 ['Rows are missing from the grid','A filter is on. The funnel has a mark on it','Funnel → **Manage Filters…**, untick it, **Save**','filter'],
 ['Move Up is missing','A column is sorted','Clear the sort on that column\'s header','wbs-move'],
 ['I only see the General and Files tabs','You clicked a WBS row','Click an activity','act-add'],
 ['There\'s no Resource Assignments tab','You\'re in BL01w','Switch to **BL03w**','res-assign'],
 ['The view says (Edited)','You resized, sorted or moved something','**View:** box → **Reset View**','view'],
 ['Dates didn\'t change after an edit','It hasn\'t been scheduled','**F9**, then Enter','schedule'],
 ['The finish is months off','The data date or the planned start is wrong','Check both: **F9** shows the data date, **Summary & Settings** has the start','schedule'],
 ['The finish is a few days off','A missing link, or the wrong calendar','Trace back from the finish. Check that reviews are on the 7-day calendar','trace'],
 ['Total float is negative','The schedule misses a constraint date','Work the critical path. Don\'t just move the constraint','compress'],
 ['An activity has far too much float','It has no successor, so nothing waits on it','Link it to the work that needs it','link'],
 ['The health check shows open ends','An activity is missing a predecessor or successor','Link it. Only the start and finish milestones stay open','link'],
 ['Dangling start or finish','Its only successor is SS, or its only predecessor is FF','Add a finish-to-start, or tie the open end','link'],
 ['Hard constraints flagged','A mandatory date is overriding the logic','Replace it with logic or a soft constraint','constraint'],
 ['Negative lag flagged','Work is planned out of sequence','Use FF or SS with a positive lag','link'],
 ['Loop error','The logic circles back on itself','Remove one link in the loop','trace'],
 ['Out-of-sequence progress','Work started before its predecessor finished','Check the actual dates first. If they\'re right, change the FS to an FF','actuals'],
 ['Invalid progress dates','An actual date is after the data date','Correct the actual dates','actuals'],
 ['Long durations flagged','The activity is too big to track','Split it up, or add tasks','tasks'],
 ['Hours changed when I changed a duration','The duration type holds the crew size, not the hours','Switch to **Fixed Duration & Units**','dur-type'],
 ['Baseline columns are blank in CM02w','There\'s no Current baseline yet','Save the original first, then a weekly one as **Current**','bl-weekly'],
 ['The PDF has no bars','Background graphics is off','Turn it on under **More settings** in the print window','print'],
 ['A baseline or save seems stuck','It\'s running in the background','User menu → **Manage Services**. Don\'t start it again','bl-weekly'],
 ['My changes aren\'t in the live schedule','You\'re in a scenario','Check the box beside **Open:**','scenario'],
 ['Old date or duration formats still show','The page hasn\'t picked up your preferences','Refresh the browser (F5)','prefs']
],
/* ---------- rules ---------- */
rules:[
 {h:'Links, in the order to use them',cols:['Link','What it means','When to use it'],rows:[
  ['Finish-to-start (FS)','B starts after A finishes','Whenever you can. Aim for 90% or more'],
  ['Finish-to-finish (FF)','B can\'t finish until A finishes','Overlapping work that ends together'],
  ['Start-to-start (SS)','B starts a set time after A starts','Overlapping starts. Give A a finish tie too'],
  ['Start-to-finish (SF)','B can\'t finish until A starts','Almost never']],
  n:['No negative lags. Use FF or SS with a positive lag.','Don\'t hide waiting time in a finish-to-start lag. Concrete cure is its own activity.','Physical logic comes first. If a link is a choice, write down why.']},
 {h:'Activity types',cols:['Type','Use it for'],rows:[
  ['Start Milestone','An event that begins something, like Notice to Proceed'],
  ['Finish Milestone','An event that ends something, like Substantial Completion'],
  ['Activity Dependent','Normal work'],
  ['Level of Effort','Work that runs alongside the job, like PM and admin'],
  ['WBS Summary','A roll-up of the dates in its WBS element. Don\'t give it progress']]},
 {h:'Constraints',cols:['Constraint','What it does','Use it?'],rows:[
  ['Finish On or Before','Shows negative float if the finish runs late','Yes, on contract completion milestones'],
  ['Start On or After','Work can\'t start sooner','Yes, for sub or equipment availability'],
  ['Finish On or After','Work can\'t finish sooner','Rarely'],
  ['Start On or Before','Shows negative float if the start runs late','Rarely'],
  ['Mandatory Start or Finish','Forces the date and ignores the logic','No']],
  n:['Use as few as you can, and write down why each one is there.']},
 {h:'Duration types',cols:['Type','What holds still','Example'],rows:[
  ['Fixed Duration & Units/Time','Days and crew. Use it to build','5 days × 16h/d = 80 hours'],
  ['Fixed Duration & Units','Days and hours. Use it to update or shorten','80 hours over 4 days = 20h/d'],
  ['Fixed Units/Time','Crew','120 hours at 16h/d = 7.5 days'],
  ['Fixed Units','Hours','80 hours at 32h/d = 2.5 days']],
  n:['OPC stores durations in hours. A 40-hour activity takes 5 days on a 5x8 calendar and 4 days on a 4x10.']},
 {h:'Pulling the finish in, cheapest first',cols:['Order','Change','Cost'],rows:[
  ['1','Re-estimate long durations','Free'],
  ['2','Overlap work with links and lags','Might cost'],
  ['3','Add crew','Might cost'],
  ['4','Adjust constraints','Might cost'],
  ['5','Longer days, weekends or holidays','Will cost']]},
 {h:'Float',cols:['Term','How to read it'],rows:[
  ['Total float','How far an activity can slip before the project finish moves'],
  ['Free float','How far it can slip before the next activity moves'],
  ['0d on the completion milestone','You\'re meeting the date, with nothing to spare'],
  ['Negative','You\'re already missing the date by that many days']]},
 {h:'Risk status',cols:['Status','Meaning'],rows:[
  ['Proposed','Spotted, waiting to be accepted'],['Open','Accepted, waiting on a decision'],['Monitoring','You\'re watching it'],['Impacting','Happening now'],['Impacted','It happened, and it\'s over'],['Cannot Impact','The work it could hit is done'],['Rejected','Turned down']],
  n:['Types: threat, opportunity, weather and risk factor.','PESTLE categories: political, economic, social, technological, legal, environmental.']}
],
/* ---------- Goodwin standards ---------- */
std:[
 {h:'Which view to use',cols:['View','Use it to'],rows:[
  ['BL01w','Build the schedule'],['BL02w','See early and late dates'],['BL03w','Load crews and equipment'],['UP01w','Enter actuals'],['UP02w','Enter resource hours'],['RP01w','Print for the owner'],['RP02w','Print for subs, with float hidden'],['CM01w','Compare to the original baseline'],['CM02w','Compare to last week'],['02w (Projects list)','Fill in project codes']]},
 {h:'Naming',cols:['Item','Standard','Example'],rows:[
  ['Project ID','Job number, no decimals','As issued'],
  ['Milestone IDs','M prefix','M10'],
  ['Permit IDs','P prefix','P10'],
  ['Activity IDs','Prefix plus numbers in steps of 10','EX100, EX110'],
  ['Activity names','Start with a verb, title case','Install Roof'],
  ['Weekly baseline','Job number-YYMMDD-W#','400-261204-W5'],
  ['Scenario','UMW##.#','UMW03.1'],
  ['Workspace view','Ends in W','BL01w'],
  ['Project view','Ends in P','BL01P'],
  ['Personal view','Has your initials','Your copy of a W view'],
  ['Change management WBS','CM, then a number','CM, CM01'],
  ['Resource ID','Specific to general, with dots','LAB.STL.TRADE.LAB.GBC']],
  n:['Leave dashes out of names and IDs. OPC puts a dash between the two, so extra ones get confusing.']},
 {h:'Baseline categories',cols:['Number','Use it for'],rows:[
  ['10','Proposal or response to an RFP'],['20','Preconstruction schedule'],['30','Early trade packages'],['40','Bid schedule sent to subs'],['50 / 55','Original GMP contract, submitted / approved'],['60','Subcontractor commitment'],['70 / 75','Revised contract, submitted / approved'],['80','Internal weekly updates. You\'ll use this one most'],['90 / 95','Monthly contract update, submitted / approved'],['99','As-built']]},
 {h:'What Level 2 can and can\'t do',cols:['You can','Ask the enablement team to'],rows:[
  ['Create projects from the template','Create workspaces or programs'],
  ['Build and update schedules','Import or export P6 files'],
  ['Save baselines and scenarios','Change or delete a baseline'],
  ['Make project and personal views and filters','Change a workspace view, calendar or code'],
  ['Assign resources, in hours','Show rates, or delete a resource'],
  ['Add teammates while creating a project','Add teammates afterward, or delete a project']]}
],
keys:[['F9, then Enter','Schedule'],['Insert','Add an activity with the next ID'],['Ctrl+Alt+R','Assign resources'],['Alt+Up / Alt+Down','Move a WBS row'],['Alt+Right','Move a WBS row down a level'],['Ctrl+C / Ctrl+V','Copy and paste rows'],['Ctrl+click','Pick several activities, in link order'],['F5','Refresh after changing preferences']],
words:[
 ['Activity','A unit of work with a duration, dates and logic.'],
 ['Actual start / finish','When work really started or finished. Always before the data date.'],
 ['At completion','Actual plus remaining.'],
 ['Backward pass','Works back from the finish to set late dates.'],
 ['Baseline','A saved snapshot of the schedule to compare against.'],
 ['Calendar','Defines working time.'],
 ['Constraint','A date that limits when an activity can start or finish.'],
 ['Critical path','The longest chain of linked work. It sets the finish date.'],
 ['Current schedule','The live one. Scenarios and baselines sit beside it.'],
 ['Data date','The line between what happened and what\'s planned.'],
 ['Expected finish','A committed finish date. OPC works out the remaining duration from it.'],
 ['Forward pass','Works from the start to set early dates.'],
 ['Free float','How far an activity can slip before the next one moves.'],
 ['Lag','Waiting time on a link.'],
 ['Level of effort','An activity that stretches to match the work it\'s tied to.'],
 ['Look-ahead','The next few weeks of work, printed for the field.'],
 ['Object selector','The project name in the blue bar. It opens projects and workspaces.'],
 ['Open end','An activity with no predecessor or no successor.'],
 ['Program','A group of projects seen together.'],
 ['Remaining duration','Working time left, counted from the data date.'],
 ['Resource','A person, crew or machine assigned to work.'],
 ['Retained logic','The setting Goodwin uses. Remaining work still waits on its unfinished predecessors.'],
 ['Scenario','A working copy of the schedule for trying changes.'],
 ['Total float','How far an activity can slip before the project finish moves.'],
 ['Units per time','Hours a day. 16h/d is two people.'],
 ['WBS','Work breakdown structure. The outline every activity sits in.'],
 ['Workspace','The level above projects. It holds the shared standards.']]
};
