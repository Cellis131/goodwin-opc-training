Object.assign(window.COURSE.mods,{
'2.1':{t:'Creating a project',les:'Lessons 3 and 4',min:25,
 goals:['Choose the right way to create a project','Create a project from Template 0','Give it a proper name, ID, status and codes','Know when teammates can be added'],
 ideas:[['Start from Template 0','Template 0 holds Goodwin\'s standard settings, calendars and codes, with no WBS or activities. Every project and future template starts from it.'],['Create from the Projects list','Object selector, Project, View Projects List, then Add. It\'s the one place to learn.'],['Fill in the codes','Whoever creates the project fills in its five project code fields in the project codes view (02w), plus status and location.'],['P6 imports go through admins','Importing a P6 or Microsoft Project file is an admin task, so workspace standards don\'t get overwritten.']],
 why:['A project built from Template 0 inherits Goodwin\'s calendars, codes, auto-numbering and schedule settings. A project built from scratch or imported raw misses them, and someone has to fix it later.','Project codes are how the company sorts and reports across jobs. A project with blank codes disappears from those reports.'],
 vids:['2.01.03','2.01.02','2.02.03'],
 tips:[['One project per job','Versions of the schedule live inside the project as baselines and scenarios, not as extra projects.',''],['No decimals in project IDs','Roger called this out specifically. Use the job number without a decimal.','warn'],['Add teammates while you create it','The new project form has steps for users and permission sets. After that, the Security page has no Add button for Level 2, so ask the enablement team.','warn'],['Imports protect the standards','If you have a P6 file, ask the enablement team to import it rather than trying it yourself.',''],['Practice all you want','Roger\'s rule: make as many projects as you like in Training. Real jobs go in the Projects workspace, and every project starts from a template.','']],
 prac:{intro:'Make a project from the template. It\'s only for practice, so you won\'t build on it.',items:['Open the Projects list in the Training workspace','Create a project from Template 0 named Template (Your Name)','Set its status to Planned and its start date to 6 July 2026','Fill in the five project codes in the 02w codes view','Change your own permission from Administrator to Level 2']},
 quiz:[
  ['What template do Goodwin projects start from?',['A blank project','Template 0','Last year\'s job','A P6 export'],1,'Template 0 carries the standard settings, calendars and codes.'],
  ['Where should you learn to add a project?',['From a baseline','From the Projects list','From the Gantt chart','From Preferences'],1,'Object selector, Project, View Projects List, then Add.'],
  ['What should a project ID never contain?',['Letters','A decimal','The job number','Numbers'],1,'Leave decimals out of project IDs.'],
  ['What status does a new job start with?',['Active','Planned','Complete','Rejected'],1,'New projects start as Planned.'],
  ['You have a P6 schedule to bring in. What do you do?',['Import it yourself','Ask the enablement team to import it','Retype it by hand','Email it to the owner'],1,'Admins handle imports so workspace standards stay intact.']
 ]},

'2.2':{t:'Project settings and risk register',les:'Lessons 4 and 5',min:30,
 goals:['Find and check a project\'s Summary and Settings','Know which settings come from the workspace','Log risks with the right type and category','Pick the right schedule level of detail'],
 ideas:[['Summary and Settings','Project details, defaults, schedule calculation settings and health check settings all live here. Most come from Template 0.'],['The risk register starts early','Risks belong in the register from the proposal stage on, not just once the job starts.'],['Four risk types','Threats (the most common), opportunities such as value engineering, weather, and risk factors that could go either way.'],['Level of detail on purpose','AACE practice 27R-03 classifies schedules by level. Pick the level before you build, because it drives the WBS and activities.']],
 why:['Settings decide how OPC calculates your dates. Changing one without knowing why can quietly change the whole critical path.','A risk register kept from day one is your early warning system and your record. Classifying each risk with a PESTLE category makes it easy to sort and review.'],
 vids:[],
 tips:[['Settings are standards','Calculation and health check settings come from Template 0. Ask before you change them.','warn'],['Every risk gets a category','PESTLE categories (political, economic, social, technological, legal, environmental) make the register sortable.',''],['Review on a schedule','Set a review frequency for each risk so it doesn\'t sit stale.',''],['Tidy your menu','Main menu → Edit Menu hides apps you don\'t use and lets you drag the rest into order. Roger keeps Risk at the top, then Schedule and Resources.','']],
 prac:{intro:'Do these in your tank training project.',items:['Open Summary and Settings and add a project description','Find the default calendar and the schedule calculation settings','Add one threat and one opportunity to the risk register','Give each risk a category, status, identified date and review frequency']},
 quiz:[
  ['When should a project\'s risk register start?',['At substantial completion','From the proposal stage on','Only when something goes wrong','After the first update'],1,'Risks belong in the register from the very beginning.'],
  ['Which of these is a risk type in OPC\'s register?',['Opportunity','Invoice','Submittal','Calendar'],0,'Types are threat, opportunity, weather and risk factor.'],
  ['Where do most project settings come from?',['You type them in fresh','Template 0','The owner','Last week\'s update'],1,'Template 0 carries the standard settings.'],
  ['What does the R in RACI stand for?',['Risk','Responsible','Review','Release'],1,'Responsible, accountable, consulted, informed.'],
  ['Why choose a schedule level before building?',['It sets the color scheme','It drives how detailed the WBS and activities get','It sets the data date','It isn\'t needed'],1,'The level of detail shapes everything you build next.']
 ]},

'2.3':{t:'Work breakdown structure',les:'Lesson 5',min:30,
 goals:['Build a WBS with child and sibling elements','Give WBS elements clean codes','Move, copy and reorganize the WBS','Find and fix orphaned activities'],
 ideas:[['The outline of the job','The WBS is the hierarchy every activity sits in: milestones, pre-construction, startup, construction and so on.'],['Milestones go first','Every project starts with a milestone section at the top so key dates are the first thing anyone sees.'],['Two places to build it','The WBS page, or right on the Activities page. The Activities page lets you build the WBS and activities together.'],['No sort when you move','To move WBS elements up or down on the Activities page, turn off any column sort first.']],
 why:['A clean WBS makes a schedule readable, filterable and reportable. It\'s also how you roll up dates, hours and costs by area or package.','Copying WBS elements with their activities and relationships lets you build repeated areas, like the east and west halves of a foundation, in minutes.'],
 vids:['2.03.01'],
 tips:[['Turn off the sort first','If Move Up is missing, you\'re sorted by a column. Click the header until the sort clears.',''],['Submittals by package','Group submittals and procurement into packages under pre-construction so each package stays together.',''],['Standardize in templates','Repeatable WBS structures belong in templates the enablement team maintains.',''],['Give each element an owner','Set a responsible manager on each WBS element, so there\'s one name to ask.','']],
 prac:{intro:'Do these in your tank training project. It\'s your own copy, so you can\'t hurt a real job.',items:['Add a child element named Practice under Construction','Add a sibling element beside it','Clear the column sort, then move Practice with Alt+Up','Copy one element and paste it with renumbering','Expand everything and look for orphaned activities']},
 quiz:[
  ['What goes at the top of every WBS?',['Construction','Milestones','Punch list','Pre-construction'],1,'A milestone section up front shows key dates first.'],
  ['Move Up is missing on the Activities page. Why?',['You\'re not an admin','The grid is sorted by a column','The WBS is locked','You\'re in a baseline'],1,'Clear the column sort and Move Up comes back.'],
  ['What does Alt+Up do on a WBS element?',['Deletes it','Moves it up','Copies it','Collapses it'],1,'Alt+Up and Alt+Down move the selected element.'],
  ['When you copy a WBS element, what can come with it?',['Only its name','Its activities and relationships','The project calendar','Nothing'],1,'You can copy the element with its activities and relationships, and renumber them.'],
  ['What\'s an orphaned activity?',['An activity with no resource','An activity sitting at the wrong level of the WBS','A deleted activity','A milestone'],1,'Orphans end up at the wrong level after moves and need to go back where they belong.']
 ]},

'2.4':{t:'Adding activities',les:'Lesson 6',min:35,
 goals:['Add activities with the required fields','Choose the right activity type','Follow Goodwin\'s activity ID rules','Collect activities with the Excel template'],
 ideas:[['Activity types','Activity dependent, start and finish milestones, level of effort, and WBS summary. The type changes how dates calculate.'],['IDs with prefixes','Letter prefixes tell you where you are, like M for milestones and P for permits, with numbers in increments.'],['Required fields','ID, name, type, calendar, duration and WBS. Without them the activity can\'t schedule correctly.'],['Excel for collaborators','The activity import template lets people without OPC, like a foreman, help build the activity list.']],
 why:['Activities are the work. Clear names, consistent IDs and the right type make a schedule anyone can read, and they keep the scheduler from producing strange dates.','Building with the people who do the work makes the plan real. The Excel import lets subs and foremen contribute even without an OPC license.'],
 vids:['2.03.02','2.03.03','2.03.08'],
 tips:[['Name with a verb','"Install windows and doors" reads better than "Windows."',''],['Increments leave room','Numbering by 10 leaves gaps so you can insert activities later without renumbering.',''],['WBS summaries update themselves','Don\'t give a WBS summary activity its own dates or progress. It rolls up from the activities under it.','warn'],['Use title case','Write Install Roof, not INSTALL ROOF. It\'s easier to read on a printout.','']],
 prac:{intro:'Do these in your tank training project, inside your Practice element.',items:['Add a start milestone and a finish milestone','Add three activities with verb names, calendars and durations','Add a PM and admin WBS summary activity','Download the activity import template and open it in Excel']},
 quiz:[
  ['Which type fits PM and admin that spans the whole WBS element?',['Start milestone','WBS summary','Activity dependent','Finish milestone'],1,'A WBS summary spans and rolls up the activities in its element.'],
  ['Why number activities in increments?',['It looks nicer','It leaves room to insert activities later','OPC requires it','To match P6'],1,'Gaps let you add activities without renumbering.'],
  ['What key adds a new activity with auto-numbering?',['Delete','Insert','F9','Tab'],1,'Insert adds a row and fills the next ID.'],
  ['How can a foreman without OPC help build activities?',['They can\'t','Fill in the Excel import template','Email a photo','Use your login'],1,'The import template lets people without OPC write rows that get imported.'],
  ['Which is the better activity name?',['Roof','Install roof','Roofing stuff','EX120'],1,'Start with a verb and say what the work is.']
 ]},

'2.5':{t:'Filters, codes and tasks',les:'Lesson 7',min:35,
 goals:['Search a project with the right operators','Create activity codes and group by them','Build and save a filter','Add tasks to an activity'],
 ideas:[['Search smart','A space means OR, and quotes mean an exact phrase. Page search finds things on screen. Global search looks wider.'],['Codes sort the work','Activity codes tag activities (area, trade, responsible party). Workspace codes are standards. Project codes are just for one job.'],['Filters isolate what matters','Build a filter with conditions and choose All or Any. Save it to a project view so it runs every time.'],['Tasks back up an activity','Tasks are the steps inside one activity. Use them to combine small submittals or break up a long activity.']],
 why:['A real schedule has hundreds of activities. Search, codes and filters let you get straight to the 15 that matter today.','Tasks keep the schedule lean while still showing the detail. One submittal activity with tasks beats five tiny activities.'],
 vids:['1.01.06'],
 tips:[['Find what\'s missing','A filter for activities with no code value catches gaps before reports go out.',''],['Project filters need project views','A project or personal filter can\'t be saved into a workspace view. Make your own copy of the view first.','warn'],['Long activities get tasks','The health check flags long durations. Breaking them into tasks makes progress easier to see.','']],
 prac:{intro:'Do these in your tank training project.',items:['Search for two words with a space, then an exact phrase in quotes','Create a project activity code with three values and assign them','Save BL01w as a project view ending in P and group it by your code','Create a filter for activities with no code value','Add three tasks to one activity']},
 quiz:[
  ['In OPC search, what does a space between words mean?',['AND','OR','NOT','Exact phrase'],1,'A space finds either word. Quotes find the exact phrase.'],
  ['Why can\'t you save a filter into BL01w?',['Filters are off','It\'s a workspace view, which Level 2 can\'t save','BL01w is broken','Filters need admin rights everywhere'],1,'Copy it to a project or personal view first.'],
  ['What are tasks for?',['Replacing the WBS','Showing the steps inside one activity','Storing calendars','Assigning rates'],1,'Tasks are the detail inside an activity.'],
  ['What\'s the difference between workspace and project codes?',['None','Workspace codes are standards; project codes are for one job','Project codes are company-wide','Workspace codes are personal'],1,'Workspace codes are shared standards. Project codes belong to one project.'],
  ['A filter set to Any returns activities that…',['Meet every condition','Meet at least one condition','Meet no conditions','Have no code'],1,'All needs every condition. Any needs at least one.']
 ]},

'2.6':{t:'Calendars and durations',les:'Lessons 8 and 9',min:40,
 goals:['Explain how calendars drive durations','Pick and create the right calendar','Add restrictions like cold-weather work','Enter durations the Goodwin way'],
 ideas:[['Durations are stored in hours','A 5-day duration on a 5x8 calendar is 40 hours. Put it on a 4x10 and it\'s still 40 hours, so it finishes in 4 days.'],['Four calendar types','Global, workspace, project and resource. Most work uses workspace calendars from the company library.'],['Project calendars for restrictions','Concrete curing, cold temperatures, environmental windows, lane and railroad closures get their own calendars.'],['Four duration numbers','Planned, actual, remaining and at completion. Planned is the estimate. The others come into play during updates.']],
 why:['The calendar decides when work can happen. The wrong calendar makes every date downstream wrong, even with perfect logic.','Durations are estimates you\'ll be held to. Getting them from the foremen who do the work, and noting how you got them, makes them defensible.'],
 vids:['2.03.10'],
 tips:[['Check imported calendars','Calendars imported from P6 may have odd time period conversions. Check hours per day, week, month and year.','warn'],['Holiday lists, not exceptions','OPC uses holiday lists. P6-style holiday exceptions should be cleaned up.',''],['Crew size drives duration','More crew usually means shorter duration. Ask the foreman what crew the duration assumes.','']],
 prac:{intro:'Do these in your tank training project.',items:['Confirm the project default calendar','Assign a 7-day calendar to your practice finish milestone','Create a project calendar with a cold-temperature exception','Add a curtain for that period on the Gantt','Enter one duration in weeks and check it in hours']},
 quiz:[
  ['A 40-hour activity moves from a 5x8 to a 4x10 calendar. What happens?',['It becomes 50 hours','It still has 40 hours and finishes in 4 days','It stays 5 days','It breaks'],1,'OPC stores hours, so the duration in days changes with the calendar.'],
  ['When should you set the project default calendar?',['After scheduling','Before adding activities','At the first update','Never'],1,'Set it first so new activities pick it up.'],
  ['What calendar fits an owner review period?',['5x8','7-day','4x10','Resource calendar'],1,'Owner review periods usually run in calendar days.'],
  ['Where do you add a cold-weather blackout?',['Preferences','Manage Exceptions on a project calendar','The risk register','A filter'],1,'Create a project calendar and add exceptions for the restricted period.'],
  ['Which duration is your original estimate?',['Actual','Remaining','Planned','At completion'],2,'Planned is the estimate. Actual and remaining come from updates.']
 ]},

'2.7':{t:'Roles and resources',les:'Lessons 9 and 10',min:35,
 goals:['Explain labor, non-labor and material resources','Know why Goodwin assigns resources, not roles','Read Goodwin\'s resource lists and IDs','Set the duration type before loading'],
 ideas:[['Resources at Goodwin','Labor (self-performed trades and staff) and non-labor (company equipment). Material resources aren\'t used.'],['Resources, not roles','Goodwin assigns parent resources like Laborer or Carpenter Foreman instead of roles. Named staff replace placeholders later.'],['Workspace vs. project lists','The workspace list is everything available. The project list fills in automatically from what you assign.'],['The three-legged stool','Duration, units per time and units are tied together. The duration type says which one holds when another changes.']],
 why:['Self-performed labor and company equipment are Goodwin\'s critical resources. Loading them shows whether you have the people and machines to hit the dates.','Durations padded "just in case" inflate crew costs once resources are loaded. Resourcing while you set durations keeps both honest.'],
 vids:[],
 tips:[['Level 2 can\'t see rates','You\'ll see a lock on the price. Rates and deleting resources are admin-only. You work in hours.',''],['Deactivate, don\'t delete','Retired resources get deactivated so history stays intact.',''],['Don\'t pad durations','Extra days on a loaded activity mean extra paid hours on paper.','warn']],
 prac:{intro:'Do these in OPC.',items:['Open Resources, Resource List','In BL03w, open Assign Resources, filter to Workspace and search foreman, laborer and excavator','Click a resource in the Resource List and read its General tab. If your list is empty, come back after 2.8','Check that your project\'s default duration type is fixed duration and units per time']},
 quiz:[
  ['Which resource type does Goodwin NOT use?',['Labor','Non-labor','Material','Equipment as non-labor'],2,'Labor and non-labor, yes. Material, no.'],
  ['What does Goodwin assign instead of roles?',['Nothing','Parent resources like Laborer','Cost codes','Tasks'],1,'Resources, with named staff replacing placeholders later.'],
  ['How does the project resource list fill in?',['You type it','Automatically from assignments','From P6','From the owner'],1,'Assign from the workspace list and the project list builds itself.'],
  ['Which duration type do you build with?',['Fixed units','Fixed duration and units per time','Fixed duration and units','Any'],1,'Hold duration and crew rate, and let OPC calculate the hours.'],
  ['A resource is retired. What happens to it?',['Delete it','Deactivate it','Rename it','Leave it active'],1,'Deactivating keeps its history.']
 ]},

'2.8':{t:'Resource assignments',les:'Lessons 10, 11 and 13',min:40,
 goals:['Assign resources to one activity four ways','Load crews and equipment in batches','Replace a placeholder resource','Find activities with no resources'],
 ideas:[['BL03w for loading','Baseline Development with Resourcing, in grid-only layout, gives you the columns you need.'],['Four ways in','Assign button, double-click, right-click, or Ctrl+Alt+R on the Resource Assignments tab.'],['Batch from the Assignments list','Load many activities at once, or remove many assignments at once.'],['Staff on level of effort','Put the PM and superintendent on the PM and admin activity, with units per time set to their share.']],
 why:['A loaded schedule tells you, week by week, how many people and machines you need. It can replace the weekly manpower spreadsheet and give union halls advance notice.','The health check scores a schedule higher when it\'s resource loaded, because the durations have real crews behind them.'],
 vids:[],
 tips:[['Project list vs. workspace list','In the assign dialog, project resources are already used here. Workspace resources are everything available.',''],['Read the ID to be sure','LABF is a laborer foreman, LAB a laborer, OP an operator, and EQ marks equipment. STL or KC is the office.',''],['Check for gaps','Run the health check to find construction activities with no resources.','warn']],
 prac:{intro:'Do these in your tank training project, on your practice activities.',items:['Assign a laborer foreman and two laborers to one activity','Assign an equipment class to another activity','Put placeholder PM and superintendent on PM and admin','Batch-assign one resource to three activities from the Assignments list','Run the health check and find unresourced activities']},
 quiz:[
  ['Which shortcut opens Assign Resources?',['F9','Ctrl+Alt+R','Alt+Up','Insert'],1,'Ctrl+Alt+R is one of four ways in.'],
  ['Where do you assign one resource to many activities at once?',['Preferences','The Assignments list','The risk register','Manage Calendars'],1,'The Assignments list handles batch assigning and removing.'],
  ['The PM spends half their time on this job. What do you change?',['The duration','Units per time on their assignment','The calendar','Nothing'],1,'Lower units per time to their share.'],
  ['What view is set up for resource loading?',['UP01w','BL03w','RP01w','CM02w'],1,'BL03w is Baseline Development with Resourcing.'],
  ['How do you find construction activities with no resources?',['Guess','The schedule health check','The Projects list','Preferences'],1,'The health check flags activities without resources.']
 ]},

'2.9':{t:'Relationships and lags',les:'Lessons 11 and 12',min:40,
 goals:['Pick the right relationship type','Follow Goodwin\'s relationship rules','Link activities three ways','Check logic with Trace Logic'],
 ideas:[['Order of preference','Finish-to-start first, then finish-to-finish, then start-to-start. Start-to-finish almost never.'],['Physical before discretionary','Physical logic is required by the work. Discretionary logic is a choice, so write down why you made it.'],['Only two open ends','The start milestone has no predecessor and the finish milestone has no successor. Everything else connects both ways.'],['No negative lags','A negative lag plans work out of sequence. Use a finish-to-finish or start-to-start with a positive lag instead.']],
 why:['Relationships turn a list into a schedule. With sound logic, one slip shows you exactly what it pushes. With loose logic, the dates mean nothing.','Plan forward and audit backward. Each activity needs a reason to start and something waiting on it to finish.'],
 vids:['2.03.04','2.03.05','2.03.06'],
 tips:[['No single start-to-start successor','An activity whose only successor is start-to-start leaves a dangling finish. Add a finish tie.','warn'],['Replace finish-to-start lags with activities','Concrete cure or cylinder breaks become their own activities instead of hidden lag days.',''],['Substantial completion, then punch','End activities at substantially complete and move the leftovers to punch list tasks.','']],
 prac:{intro:'Do these in your tank training project, on your practice activities.',items:['Link your three practice activities finish-to-start','Add one start-to-start with a lag and give that activity a finish tie too','Tie PM and admin start-to-start and finish-to-finish','Use the predecessor and successor columns to check that nothing you added is left open','Use Trace Logic on one activity']},
 quiz:[
  ['Which relationship type is preferred?',['Start-to-finish','Finish-to-start','Start-to-start','It doesn\'t matter'],1,'Finish-to-start first, then FF, then SS.'],
  ['How many open ends should a finished network have?',['None','Two: the start and finish milestones','One per WBS','As many as needed'],1,'Only the start and finish milestones are open.'],
  ['What\'s wrong with a negative lag?',['Nothing','It plans work out of sequence and hides the real logic','It\'s too slow','It breaks the calendar'],1,'Use FF or SS with a positive lag instead.'],
  ['Ctrl-click A, then C, then B, then Link. What happens?',['A to B to C','A to C to B','Nothing','They all link to A'],1,'They link in the order you selected them.'],
  ['A concrete cure is modeled as a 7-day finish-to-start lag. What\'s better?',['Leave it','Make the cure its own activity','Use a negative lag','Use a constraint'],1,'Real waiting time gets its own activity.']
 ]},

'2.10':{t:'Building the garage baseline',les:'Lessons 12 and 13',min:90,
 goals:['Explain the critical path method and float','Schedule the project and read the results','Annotate activities three ways','Build a schedule one WBS element at a time'],
 ideas:[['Forward and backward pass','The forward pass sets early dates. The backward pass sets late dates. The difference is float.'],['Total vs. free float','Total float is how long an activity can slip before the finish moves. Free float is how long before its next activity moves.'],['Schedule as you go','Build one WBS element at a time and press F9 after each so problems show up early.'],['Annotate the why','Discussions for conversations, the activity note field for public notes, and notebook topics for longer write-ups.']],
 why:['The garage project is the course\'s full practice baseline: milestones, submittals, startup, construction, resources and logic. Until now you\'ve practiced one skill at a time in a schedule someone else built. This one is all yours, from an empty project to a finished baseline.','Durations and crew sizes should come from the foremen who\'ll do the work. A trade partner input workbook collects their risks, submittals, activities and crews.'],
 vids:['2.03.07'],
 tips:[['F9 then Enter','The quickest way to schedule as you build.',''],['Release near-term dates early','You can share the first few weeks of dates before the whole schedule is finished.',''],['Sustained vs. maximum crew','Ask foremen for the crew they can keep on site, not the most they could ever send.','warn']],
 prac:{intro:'Build the whole garage from the sheet below. Take your time. Roger gave his class a week.',items:['Create the garage project from Template 0 with a start date of 24 Aug 2026','Add the three risks, then the four WBS elements','Add every activity with its calendar, duration, crew and equipment, plus the four window and door tasks','Link them the way the network shows, so only the two milestones are open','Schedule with F9 and Enter and check that Weather Tight lands on 19 Oct 2026','Annotate two activities with a discussion or activity note']},
 quiz:[
  ['What does the backward pass calculate?',['Early dates','Late dates','Resources','Costs'],1,'Forward pass gives early dates, backward pass late dates.'],
  ['What is total float?',['Time before the next activity moves','Time before the project finish moves','Hours left','Calendar days'],1,'Total float measures slip before the finish date moves.'],
  ['What\'s the quickest way to schedule?',['F9 then Enter','Alt+Up','Ctrl+Alt+R','Insert'],0,'F9 opens the dialog, Enter runs it.'],
  ['Where should crew sizes and durations come from?',['A guess','The foremen who\'ll do the work','The owner','Last job\'s schedule'],1,'The people doing the work give the most realistic numbers.'],
  ['Which annotation is a public note on the activity?',['Discussion','Activity note field','Notification','Inbox'],1,'The activity note is a configured field everyone can see.']
 ]},

'2.11':{t:'Constraints and schedule audit',les:'Lessons 14 and 15',min:40,
 goals:['Use constraints only where they belong','Apply Goodwin\'s completion milestone constraint','Audit with the scheduling log','Read the schedule health check'],
 ideas:[['Constraints override logic','They pin dates instead of letting logic drive them, so use as few as possible.'],['Goodwin standard','Completion milestones get Finish On or Before the contract date. Use Start On or After for sub or equipment availability.'],['Two audit tools','The scheduling log lists warnings like open ends and constraints. The health check scores the schedule against set metrics.'],['Avoid mandatory dates','Mandatory start and finish are hard constraints that can break logic and hide problems.']],
 why:['A schedule full of constraints looks on time but can\'t warn you when it isn\'t. Logic should drive dates, and constraints mark real limits only.','Auditing before you submit catches open ends, dangling finishes, loops and long durations that would otherwise surface in front of an owner.'],
 vids:['2.03.09','2.05.03'],
 tips:[['Hard vs. soft constraints','The health check separates hard constraints like mandatory dates from soft ones like on or before.',''],['Holidays move constrained dates','A constraint that lands on a holiday may shift. Check the calendar.','warn'],['Every submission gets a narrative','Explain the critical path, constraints and changes in a short narrative with each schedule you send.',''],['Two places for a contract date','Must Finish By covers the whole project. Finish On or Before goes on one milestone, and that\'s Goodwin\'s standard.','']],
 prac:{intro:'Audit your garage baseline. The owner wants it finished by 9 October.',items:['Set Finish On or Before 9 Oct 2026 on Weather Tight','Note the contract date in the activity name','Schedule with the log on and read the warnings','Run the health check and fix anything it finds']},
 quiz:[
  ['What constraint goes on Goodwin completion milestones?',['Mandatory finish','Finish On or Before','Start On','As late as possible'],1,'Finish On or Before the contract date is the standard.'],
  ['Why avoid mandatory constraints?',['They\'re slow','They override logic and can hide problems','They cost money','They need admin rights'],1,'Hard constraints can break the logic.'],
  ['Where do you look first in the scheduling log?',['Statistics','Scheduler warnings','Settings','Date stamp'],1,'The warnings show the issues to fix.'],
  ['The health check shows 89%. What do you do?',['Submit','Read the raw counts behind it','Ignore it','Delete constraints'],1,'The counts tell you what\'s actually wrong.'],
  ['A sub can\'t start before a certain date. Which constraint?',['Finish On or Before','Start On or After','Mandatory finish','None ever'],1,'Start On or After models availability.']
 ]},

'2.12':{t:'Optimizing the schedule',les:'Lesson 15',min:40,
 goals:['Compress a schedule in the right order','Change one thing at a time and reschedule','Shorten a loaded activity without changing hours','Read resource profiles'],
 ideas:[['Cheapest first','Re-estimate durations, overlap activities, add resources, adjust constraints, then change calendars for extended hours.'],['One change, then F9','Make one change, schedule, and see what moved before making the next.'],['Keep the hours','To shorten a loaded activity, switch it to fixed duration and units. The hours stay and the crew grows.'],['Watch the crew load','Resources, Analysis shows the weeks where you\'ve planned more hours than you have people for. Fix those before you save the baseline.']],
 why:['A first-draft schedule usually finishes late. Optimizing is how you bring it in without hiding problems behind constraints.','The order matters because the later methods cost more. Re-estimating is free. Overlapping, extra crew and constraints might cost money. Longer days and weekends will.'],
 vids:[],
 tips:[['Units per time is crew size','On an 8-hour calendar, 24 hours a day is a crew of 3.',''],['Clean up unused resources','Remove resources from the project list that nothing uses anymore.',''],['Don\'t add a missed activity quietly','If a contract activity like the allowance is missing, add it, then reschedule and see the effect.','warn']],
 prac:{intro:'You\'re finishing 19 October and the owner wants 9 October. Bring it in.',items:['Filter to the critical path','Re-estimate one critical duration and reschedule','Overlap two activities with a finish-to-finish lag','Shorten one loaded activity with fixed duration and units and check the hours stayed the same','Look at one resource profile for over-allocation']},
 quiz:[
  ['Which compression method comes first?',['Overtime calendars','Re-estimating durations','Adding crews','Mandatory constraints'],1,'Start with the one that\'s free.'],
  ['How do you shorten a loaded activity without changing its hours?',['Fixed duration and units per time','Fixed duration and units','Delete the resource','Add a lag'],1,'Hold the units, cut the duration, and the crew rate rises.'],
  ['After each change you should…',['Make three more','Reschedule and check what moved','Save a baseline','Email the owner'],1,'One change, then F9.'],
  ['What does a red triangle on the Analysis page mean?',['The activity is critical','That week has more work than the resource has time for','The activity is finished','The calendar is wrong'],1,'Move the activity, add crew, or talk to the superintendent.'],
  ['What\'s better than a negative lag for overlapping?',['A constraint','Finish-to-finish or start-to-start with a positive lag','A longer duration','Nothing'],1,'Positive lags on FF or SS keep the logic honest.']
 ]}
});
