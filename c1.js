window.COURSE={
levels:[
 {name:'Start here',mods:['0.1']},
 {name:'Level 1 · Overview and Navigation',mods:['1.1','1.2','1.3','1.4','1.5']},
 {name:'Level 2 · Baseline Development',mods:['2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8','2.9','2.10','2.11','2.12']},
 {name:'Level 3 · Schedule Updating',mods:['3.1','3.2','3.3','3.4','3.5','3.6','3.7','3.8']}
],
videos:{
 '1.01.01':['Primavera Cloud Overview',6,'https://mylearn.oracle.com/ou/course/primavera-cloud-day-1-basics/100764/136175'],
 '1.01.02':['Navigating and Opening Projects',2,'https://mylearn.oracle.com/ou/course/primavera-cloud-day-1-basics/100764/136173'],
 '1.01.03':['Using the Lobby to Open Projects',4,'https://mylearn.oracle.com/ou/course/primavera-cloud-day-1-basics/100764/165707'],
 '1.01.05':['Pages and Views',5,'https://mylearn.oracle.com/ou/course/primavera-cloud-day-1-basics/100764/136172'],
 '1.01.06':['Fast Formatting in Views',2,'https://mylearn.oracle.com/ou/course/primavera-cloud-day-1-basics/100764/180125'],
 '1.02.01':['Setting Preferences',3,'https://mylearn.oracle.com/ou/course/primavera-cloud-day-1-basics/100764/140476'],
 '1.02.02':['Using the Inbox',2,'https://mylearn.oracle.com/ou/course/primavera-cloud-day-1-basics/100764/140479'],
 '1.02.06':['Using Discussions',2,'https://mylearn.oracle.com/ou/course/primavera-cloud-day-1-basics/100764/140477'],
 '1.02.07':['Sharing Pages',1,'https://mylearn.oracle.com/ou/course/primavera-cloud-day-1-basics/100764/140478'],
 '2.01.02':['Importing Projects from P6 to Primavera Cloud',7,'https://mylearn.oracle.com/ou/course/primavera-cloud-schedule-management/94350/175664'],
 '2.01.03':['Creating a Project Manually',2,'https://mylearn.oracle.com/ou/course/primavera-cloud-schedule-management/94350/141976'],
 '2.02.03':['Importing Projects from MS Project',2,'https://mylearn.oracle.com/ou/course/primavera-cloud-schedule-management/94350/136167'],
 '2.03.01':['Building a Work Breakdown Structure',2,'https://mylearn.oracle.com/ou/course/primavera-cloud-schedule-management/94350/141974'],
 '2.03.02':['Adding Activities',5,'https://mylearn.oracle.com/ou/course/primavera-cloud-schedule-management/94350/141973'],
 '2.03.03':['Creating a WBS Summary Activity',2,'https://mylearn.oracle.com/ou/course/primavera-cloud-schedule-management/94350/180122'],
 '2.03.04':['Assigning Relationships',4,'https://mylearn.oracle.com/ou/course/primavera-cloud-schedule-management/94350/141972'],
 '2.03.05':['Linking Multiple Activities',1,'https://mylearn.oracle.com/ou/course/primavera-cloud-schedule-management/94350/141971'],
 '2.03.06':['Using Trace Logic',2,'https://mylearn.oracle.com/ou/course/primavera-cloud-schedule-management/94350/141970'],
 '2.03.07':['Scheduling',4,'https://mylearn.oracle.com/ou/course/primavera-cloud-schedule-management/94350/141969'],
 '2.03.08':['How Activity Type Affects Schedule Dates',3,'https://mylearn.oracle.com/ou/course/primavera-cloud-schedule-management/94350/141968'],
 '2.03.09':['Advanced Scheduling',6,'https://mylearn.oracle.com/ou/course/primavera-cloud-schedule-management/94350/171552'],
 '2.03.10':['Managing Calendars',3,'https://mylearn.oracle.com/ou/course/primavera-cloud-schedule-management/94350/141967'],
 '2.05.03':['Checking Schedule Health',2,'https://mylearn.oracle.com/ou/course/primavera-cloud-schedule-management/94350/141956'],
 '2.05.04':['Using Schedule Scenarios',4,'https://mylearn.oracle.com/ou/course/primavera-cloud-schedule-management/94350/141954'],
 '2.05.05':['Setting the Original Baseline',3,'https://mylearn.oracle.com/ou/course/primavera-cloud-schedule-management/94350/141953'],
 '2.05.06':['Setting Baseline with Past Data',1,'https://mylearn.oracle.com/ou/course/primavera-cloud-schedule-management/94350/140455'],
 '2.08.01':['Executing the Project',4,'https://mylearn.oracle.com/ou/course/primavera-cloud-schedule-management/94350/141949'],
 '2.08.03':['Comparing and Merging Schedules',2,'https://mylearn.oracle.com/ou/course/primavera-cloud-schedule-management/94350/141948'],
 '2.08.04':['Tracking Progress with Additional Baselines',3,'https://mylearn.oracle.com/ou/course/primavera-cloud-schedule-management/94350/141944'],
 '2.08.06':['Using Scenarios to Suspend and Resume Activities',4,'https://mylearn.oracle.com/ou/course/primavera-cloud-schedule-management/94350/167673'],
 '2.11.01':['Monitoring the Project',2,'https://mylearn.oracle.com/ou/course/primavera-cloud-schedule-management/94350/141945']
},
checklist:{step1:[
 'Confirm last week\'s update baseline was saved',
 'Open UP01w and check the progress spotlight covers last week',
 'Collect the update from the field',
 'Enter the actuals',
 'Move the data date and schedule',
 'Audit: scheduling log and health check',
 'Analyze: critical path, variances, comparison',
 'Enter resource actuals and adjust the forecast',
 'Check resource demand and over-allocation',
 'Print the look-ahead and get buy-off',
 'Any changes? Scenario for Step 2. None? Save the baseline'
]},
mods:{},refs:{},refOrder:[]
};

Object.assign(window.COURSE.mods,{
'0.1':{t:'Welcome and how this course works',les:'Lessons 1 and 2',min:10,
 goals:['Explain what this course is for and who it\'s for','Move through a module and unlock the next one','Find the update checklist, reference pages and search any time','Send your manager a progress report','Get the free Oracle account the videos need'],
 ideas:[['A Goodwin process, not just software','The goal is one standard Goodwin way to build, update and report schedules. OPC is the tool that carries it.'],['Three levels, in Roger\'s order','Overview and Navigation, then Baseline Development, then Schedule Updating. Each builds on the last.'],['Five parts per module','Overview, why it matters with a short video, the steps, hands-on practice in the garage project, and a quiz.'],['Modules unlock in order','Finish the practice and pass the quiz (80%) to open the next module.']],
 why:['Goodwin moved from P6 to Oracle Primavera Cloud and trained the team over 22 lessons with Roger Gullo of PTG. This course packs the useful parts of those lessons into short, hands-on modules you can do at your own pace.','The schedule is a forecasting, coordination and performance measurement tool owned by project management. It isn\'t a deliverable you hand off to someone else. Everyone who touches a project should be able to read it, and project teams should be able to build and update it.','Questions go to the enablement team: Josh, John and Will. They set the Goodwin standards you\'ll see throughout the course.'],
 vids:[],clip:null,
 steps:[['Pick your starting point','Everyone starts at 1.1. If you already know OPC, you still take the quizzes, but the practice will go fast.','Course menu with Level 1 open'],['Work through the five parts','Use the numbered tabs at the top of each module, or Back and Next at the bottom. You can jump around within a module.','Five part tabs on a module'],['Do the practice in OPC','Practice happens in your own garage training project in the Training workspace, never on a live job. You\'ll make it in module 1.2. Check off each item here when you\'ve done it in OPC.','Garage project in the training workspace'],['Pass the quiz','80% unlocks the next module. Missed it? Use Retake quiz.','Quiz with pass mark'],['Keep the checklist handy','The Update checklist button at the top opens the weekly update steps from anywhere. The Reference section has naming standards, health check fixes and a glossary, and the search box at the top of the menu finds any term in the course.','Checklist button and Reference section'],['Report your progress','Open My progress at the top, enter your name, and use Copy progress report to send your manager where you are. Finish every module and the same page shows your certificate.','My progress page with the certificate']],
 tips:[['Train in the sandbox','Your practice project lives in the Training workspace. Nothing you do there touches a real job.',''],['Use the exact names','Title bar, object selector, main menu, user menu. When everyone uses the same words, helping each other on a screen share is fast.',''],['Progress stays in this browser','Your progress is saved in the browser you use. Moving to another computer? Copy your progress code from My progress and paste it there. Clearing your browser data erases it.','warn']],
 slide:'course outline and three series',
 prac:{intro:'Get set up before Module 1.1.',items:['Bookmark this course','Create a free Oracle University account at mylearn.oracle.com so the videos play','Confirm you can sign in to Oracle Primavera Cloud. If you can\'t, ask the enablement team','Open the Update checklist from the top bar, then close it']},
 quiz:[
  ['What unlocks the next module?',['Opening it from the menu','Finishing the practice and scoring 80% on the quiz','Watching the video','Asking the enablement team'],1,'Each module opens when the one before it is complete: practice checked off and the quiz passed.'],
  ['Where do you do the practice work?',['On your live job schedule','In your garage training project in the training workspace','In P6','On paper'],1,'Practice stays in the Training workspace so nothing touches a live project.'],
  ['Who owns the project schedule at Goodwin?',['The scheduler alone','Project management','The owner','Accounting'],1,'The schedule is project management\'s tool for forecasting, coordinating and measuring performance.'],
  ['Who sets Goodwin\'s OPC standards?',['Each project manager','The enablement team','Oracle','Subcontractors'],1,'Josh, John and Will on the enablement team own the standards, templates and views.'],
  ['You want to keep going on a different computer. What do you do?',['Nothing, progress follows you automatically','Copy your progress code from My progress and paste it in the other browser','Start the course over','Ask Oracle support'],1,'Progress is stored in the browser you use. The progress code on My progress carries it to another computer.']
 ]},

'1.1':{t:'What OPC is and why Goodwin switched',les:'Lessons 1 and 2',min:20,
 goals:['Describe what Oracle Primavera Cloud does for a Goodwin project','Explain how OPC differs from P6','Name the apps you\'ll use most','Find help and Oracle\'s training center'],
 ideas:[['One cloud system','OPC runs in your web browser. Nothing to install, everyone sees the same live schedule, and Oracle adds features every month.'],['One project, many versions','A project holds its current schedule plus unlimited baselines and scenarios. You don\'t copy projects to save versions like in P6.'],['Schedule and resources together','Activities, calendars, relationships and resource loading live in the same place, so time and labor are planned together.'],['Built for the whole lifecycle','Baselines, weekly updates, delay analysis and change management all happen in the same project.']],
 why:['Goodwin is moving from P6 to OPC with a parallel cutover on real projects. The enablement team sets standards, and project teams test and refine them on live work.','The point isn\'t to learn software buttons. It\'s to run every Goodwin job the same way: build a sound baseline, update it every week, and know early when time or money is slipping.'],
 vids:['1.01.01'],clip:'tour of the Get Started page and title bar',
 tips:[['Edge or Chrome','Other browsers may work, but stick with the two Oracle tests.',''],['New features arrive monthly','If a screen looks slightly different from this course, an update probably moved something. Ask the enablement team.',''],['Don\'t copy projects to save versions','That\'s the P6 habit. In OPC, baselines and scenarios live inside the one project.','warn']],
 slide:'P6 to OPC transition and what OPC covers',
 prac:{intro:'Do these in OPC.',items:['Sign in to OPC and bookmark the page','Open and close the help panel','Open Oracle University from the help panel (••• menu)','Watch the Primavera Cloud Overview video']},
 quiz:[
  ['Where does OPC run?',['On a server you install','In your web browser','Only on Oracle\'s desktop app','In Excel'],1,'OPC is cloud software. You use it in a browser.'],
  ['In OPC, how do you keep an earlier version of a schedule?',['Copy the whole project','Save a baseline or scenario inside the same project','Export to P6','Print it'],1,'One project holds the current schedule plus its baselines and scenarios.'],
  ['Which browsers does Oracle test OPC on?',['Safari and Firefox','Edge and Chrome','Any browser equally','Internet Explorer'],1,'Use Edge or Chrome.'],
  ['What\'s the main goal of Goodwin\'s OPC rollout?',['Learning every menu','A standard Goodwin way to schedule and manage resources','Replacing daily reports','Cutting the number of activities'],1,'The software carries a standard process. That\'s the real goal.'],
  ['Where do you find Oracle\'s free training videos?',['User menu, Preferences','Help panel, then ••• and Oracle University','Object selector','Projects list'],1,'The help panel\'s ••• menu opens Oracle University. The Get Started page has a Visit the Training Center button too.']
 ]},

'1.2':{t:'Logging in and getting around',les:'Lessons 1 and 2',min:35,
 goals:['Sign in and make your own practice project','Name each part of the title bar','Open a project, app and page in the right order','Switch views without changing the standard','Use favorites to get back to your projects fast'],
 ideas:[['The title bar','Main menu on the far left, then the object selector. On the right: help, notifications and the user menu.'],['Object, then app, then page','Open the project with the object selector, then the main menu to pick an app (Schedule) and page (Activities).'],['Views change how a page looks','A view is a saved set of columns, filters, grouping and Gantt settings. Goodwin\'s standard views are workspace views ending in W.'],['Say it precisely','"Go to the object selector, open the projects list." Exact names make screen-share help fast.']],
 why:['Navigation is where new users lose the most time. If you know the names of things, you can follow any instruction, help a coworker, and walk a client through a schedule on a big screen.','OPC opens to whatever you last used. Favorites, the recent list and a consistent routine get you to the right project and view in seconds.'],
 vids:['1.01.02','1.01.05'],clip:'opening the garage project to the Activities page',
 tips:[['Use a second tab','Roger keeps a second browser tab open on another page or project so he doesn\'t lose his place.',''],['Two-thirds grid, one-third Gantt','Drag the split bar so the grid takes about two-thirds of the screen. It\'s easier to read and enter data.',''],['Leave standard views alone','Workspace views belong to the enablement team. If you change one, choose Reset View instead of saving.','warn']],
 slide:'title bar, main menu and object selector',
 prac:{intro:'Do these in the garage project you just made. Steps 3 to 5 show how if you don\'t have one yet.',items:['Make your garage project if you don\'t have one, then open it with the object selector and star it','Open Schedule, Activities from the main menu','Switch to view BL01w Baseline Dev','Collapse to WBS Level 2 from the header gear, then use Calendar Timescale, Zoom to fit','Change a column width, then use Reset View to put the view back']},
 quiz:[
  ['What do you use to open a project?',['Main menu','Object selector','User menu','Help panel'],1,'The object selector opens projects, programs and workspaces.'],
  ['Where is the main menu?',['Far right of the title bar','Far left of the title bar','Bottom of the page','Inside the Gantt'],1,'The main menu is in the upper left. Apps and pages are there.'],
  ['What does a view control?',['Which project is open','How the page looks: columns, filters, grouping and Gantt settings','Your password','The data date'],1,'Views change the display, not the data.'],
  ['You sorted a standard workspace view by accident. What do you do?',['Save it','Use Reset View','Delete the view','Log out'],1,'Reset View puts the standard view back without saving your change.'],
  ['What does the W at the end of BL01w mean?',['Weekly','Workspace view','Windows','Work package'],1,'W is a workspace view, P a project view, and your initials mark a personal view.']
 ]},

'1.3':{t:'User preferences and help',les:'Lessons 1 and 2',min:15,
 goals:['Set your user preferences to the Goodwin standard','Read dates, durations and units the way the team does','Update your profile so coworkers can reach you','Know when a preference change needs a refresh'],
 ideas:[['Everyone sets the same preferences','Preferences are personal, so the team sets them the same way. Then everyone reads dates and hours identically.'],['Dates: day-month-year','Day, month name and year with leading zeros, like 07-Sep-26, plus A and C markers for actuals and constraints.'],['Labor in hours','Units are hours, and units per time are hours per day. A crew rate of 40 hours a day means 5 people on 8-hour days.'],['Durations in days','Durations show in days with subunits turned on, so a half day shows up instead of rounding away.']],
 why:['If one person reads durations in hours and another in days, they\'ll argue about a schedule that\'s actually the same. Matching preferences remove that confusion before it starts.','Your profile (name, title, phone) is what other people see when you @mention them or share a schedule, so keep it correct.'],
 vids:['1.02.01'],clip:'setting preferences from the user menu',
 tips:[['Avoid dashes in names and IDs','OPC shows ID-name with a dash between them. A dash inside a name or ID makes lists confusing.',''],['Hours per day reads as crew size','40 hours a day on an 8-hour calendar is a crew of 5. On a 10-hour calendar it\'s 4.',''],['Refresh after saving','If the Activities page still shows the old format, refresh the browser page.','warn']],
 slide:'Goodwin user preference standards',
 prac:{intro:'Set these in your own OPC account.',items:['Update your profile name, title and phone','Set density to compact, codes to path and other objects to ID-name','Set the date format to day-month-year with the month name and leading zeros','Set time units to hours and durations to days with subunits','Save and refresh, then check a date on the Activities page']},
 quiz:[
  ['Where are user preferences?',['Main menu','User menu','Object selector','Activities page toolbar'],1,'The user menu at the far right of the title bar has Preferences.'],
  ['What density does Goodwin use?',['Cozy','Comfortable','Compact','Large'],2,'Compact shows the most rows on screen.'],
  ['A resource shows 40 hours a day on an 8-hour calendar. What\'s the crew size?',['4','5','8','40'],1,'40 hours divided by 8 hours each is 5 people.'],
  ['How should durations display?',['Hours','Days with subunits on','Weeks','Percent'],1,'Durations show in days, with subunits so partial days don\'t round away.'],
  ['You saved preferences, but the Activities page didn\'t change. Why?',['Preferences are broken','The page needs a refresh','You need admin rights','Only weekends update'],1,'Some pages pick up new preferences only after you refresh.']
 ]},

'1.4':{t:'Lobby, inbox and notifications',les:'Lesson 3',min:15,
 goals:['Get into OPC from the Construction and Engineering lobby','Use notifications and the inbox','@mention someone in a discussion','Check background jobs in Manage Services'],
 ideas:[['Two ways in','You may land on the Construction and Engineering lobby or the Get Started page. Both lead to the same OPC.'],['Notifications bell','The bell in the title bar lists messages, shared items and mentions. Open one to jump straight to it.'],['@mentions','Typing @ and a name in a discussion notifies that person and links them to the activity.'],['Manage Services','Long jobs like saving a baseline run in the background. Manage Services shows whether they\'re done.']],
 why:['OPC is shared by the whole team. Notifications and @mentions keep questions attached to the activity they\'re about, instead of lost in email.','When something like a baseline save seems stuck, knowing where background jobs show up saves a support call.'],
 vids:['1.01.03','1.02.02','1.02.06'],clip:'notifications bell and inbox',
 tips:[['Discussions stay inside OPC','Discussions don\'t print and aren\'t included in exported schedule files. They\'re internal notes.',''],['Shared links land on the exact view','When someone shares a page with you, the link opens the same project and view they were looking at.',''],['Don\'t wait on a stuck screen','If a save seems slow, check Manage Services before trying again.','warn']],
 slide:'lobby, notifications and collaboration',
 prac:{intro:'Do these in the garage project you made in 1.2.',items:['Open OPC from the lobby once, then from your bookmark','Open the notifications bell and the full inbox','Post a discussion on any activity that @mentions a classmate or yourself','Open Manage Services and find a recent job']},
 quiz:[
  ['What happens when you @mention someone in a discussion?',['Nothing','They get a notification with a link to the activity','They get edit rights','The activity locks'],1,'Mentions notify the person and link them straight to the activity.'],
  ['Can you dismiss all notifications at once?',['Yes, Dismiss All','No, one at a time for now','Only admins can','Only on Mondays'],1,'There\'s no Dismiss All yet. Dismiss them individually.'],
  ['Do discussions print with the schedule?',['Yes, always','No, they stay inside OPC','Only for owners','Only in PDF'],1,'Discussions are internal. They don\'t print or export.'],
  ['Where do you check whether a baseline save finished?',['Manage Services','User preferences','The Gantt chart','Projects list'],0,'Manage Services shows background jobs and their status.'],
  ['You landed on the Construction and Engineering lobby. Is that a problem?',['Yes, call support','No, it\'s another way into OPC','Yes, you\'re in the wrong company','Only for admins'],1,'The lobby is a normal gateway into OPC.']
 ]},

'1.5':{t:'Workspaces, projects and permissions',les:'Lesson 3',min:25,
 goals:['Explain workspaces, programs and projects','Find your way through Goodwin\'s workspace hierarchy','Know what a Level 2 user can and can\'t do','Tell workspace, project and personal items apart'],
 ideas:[['Workspaces hold projects','A workspace is a folder with its own standards: calendars, codes, views and resources. Projects live inside workspaces.'],['Projects and Training','You\'ll see two workspaces. Projects holds live jobs. Training holds practice work. Admins see the full Goodwin tree above them.'],['Programs group projects','A program pulls projects together for a combined view, like all Kansas City or all St. Louis jobs. Admins create programs and workspaces.'],['Level 2 is the trained user','Level 2 users create and run projects. Level 3 is earned with trust. Admins (the enablement team) own the standards.']],
 why:['Where a project lives decides which standards it inherits: calendars, codes, views and resource lists. Put it in the wrong place and it misses Goodwin\'s setup.','Permissions protect the standards everyone relies on. Knowing your limits saves you from hunting for buttons you\'re not supposed to have.'],
 vids:[],clip:'browsing the workspace tree in the object selector',
 tips:[['What Level 2 can do','Create projects, build and update schedules, save baselines, make project and personal views and filters, and assign resources.',''],['What Level 2 can\'t do','Create workspaces or programs, change workspace views, calendars or codes, change resource rates, import or export P6 files, or delete projects, resources or baselines.',''],['Practice stays in Training','Never build practice work in the Projects workspace. It shows up in company reports.','warn']],
 slide:'Goodwin workspace hierarchy and permission levels',
 prac:{intro:'Do these in OPC.',items:['Open the workspace list and find Projects and Training','Open the Training workspace','Find your permission set under Project Team, Security','Open the view list and find the Workspace heading and the Goodwin views under it']},
 quiz:[
  ['Where do training projects belong?',['The Projects workspace','The Training workspace','Any workspace','Restricted'],1,'Practice work stays in the Training workspace. Projects is for live jobs.'],
  ['Who creates workspaces and programs?',['Any Level 2 user','Admins on the enablement team','Subcontractors','The owner'],1,'Level 2 users can create projects, but admins create workspaces and programs.'],
  ['What does a program do?',['Stores calendars','Groups projects for a combined view','Replaces a workspace','Runs the scheduler'],1,'Programs pull projects together, for example by office.'],
  ['Which of these can a Level 2 user do?',['Export a P6 file','Save a workspace view','Create a project','Delete a resource'],2,'Level 2 users create and run projects. The rest are admin tasks.'],
  ['Why does a project\'s workspace matter?',['It sets the project color','The project inherits that workspace\'s standards','It sets the data date','It doesn\'t matter'],1,'Calendars, codes, views and resources come from the workspace.']
 ]}
});
