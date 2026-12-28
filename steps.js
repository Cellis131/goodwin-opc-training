/* Step by step content for every module, written against the real OPC screens (checked 28 Dec 2026).
   One entry: t = title, do = clicks in order (**bold** = words on the screen), see = what you should see,
   (the next two are unused: each step's picture is img/s-<module>-<step>.jpg, sized in COURSE.pics), chk = note for reviewers only: not yet confirmed on screen */
window.COURSE.pics={"1.1.1":[731,136],"1.1.2":[714,600],"1.1.3":[507,561],"1.1.4":[507,527],"1.1.5":[1169,527],"1.2.2":[782,226],"1.2.3":[731,576],"1.2.4":[876,652],"1.2.5":[876,797],"1.2.6":[731,298],"1.2.7":[714,751],"1.2.8":[663,680],"1.2.9":[1145,320],"1.2.10":[745,280],"1.2.11":[1200,304],"1.3.1":[388,425],"1.3.2":[986,255],"1.3.3":[493,216],"1.3.4":[722,381],"1.3.5":[1012,476],"1.3.6":[706,153],"1.4.2":[626,731],"1.4.3":[456,153],"1.4.4":[1067,360],"1.4.5":[388,536],"1.5.1":[731,400],"1.5.2":[731,248],"1.5.3":[1224,534],"1.5.4":[663,680],"2.1.1":[731,576],"2.1.2":[595,107],"2.1.3":[876,652],"2.1.4":[876,797],"2.1.6":[1088,465],"2.1.7":[1156,546],"2.2.1":[1240,459],"2.2.2":[1556,314],"2.2.3":[816,441],"2.2.4":[510,382],"2.2.5":[2006,473],"2.2.6":[1340,278],"2.3.1":[1138,515],"2.3.2":[985,366],"2.3.3":[714,345],"2.3.4":[1062,442],"2.3.5":[629,366],"2.3.6":[1343,441],"2.4.1":[1019,680],"2.4.2":[629,173],"2.4.3":[1343,842],"2.4.4":[680,87],"2.4.5":[1054,44],"2.4.6":[561,609],"2.5.1":[850,245],"2.5.2":[1271,591],"2.5.3":[1054,97],"2.5.4":[663,209],"2.5.5":[1037,378],"2.5.6":[1057,879],"2.5.7":[1020,204],"2.6.1":[1300,408],"2.6.2":[1054,145],"2.6.3":[799,813],"2.6.4":[728,170],"2.6.5":[1326,411],"2.6.6":[1057,497],"2.7.1":[510,774],"2.7.2":[1122,382],"2.7.3":[952,492],"2.7.4":[1097,731],"2.7.5":[1192,250],"2.7.6":[816,620],"2.7.7":[926,299],"2.8.1":[815,680],"2.8.2":[1190,164],"2.8.3":[588,731],"2.8.4":[1292,156],"2.8.5":[1250,400],"2.8.6":[1802,463],"2.8.7":[629,468],"2.9.1":[1309,810],"2.9.2":[867,122],"2.9.3":[536,122],"2.9.4":[1309,199],"2.9.5":[816,326],"2.9.6":[2040,292],"2.10.1":[836,956],"2.10.2":[1343,1266],"2.10.3":[731,294],"2.10.4":[651,85],"2.10.5":[918,173],"2.10.6":[988,832],"2.11.1":[1054,400],"2.11.2":[1067,263],"2.11.3":[836,884],"2.11.5":[832,408],"2.11.6":[940,357],"2.12.1":[1057,556],"2.12.2":[1326,411],"2.12.3":[1309,199],"2.12.4":[1231,583],"2.12.5":[1190,204],"2.12.6":[988,832],"3.1.1":[1087,609],"3.1.2":[1165,789],"3.1.3":[1221,928],"3.1.4":[952,684],"3.1.5":[1291,789],"3.2.1":[493,680],"3.2.2":[493,209],"3.2.3":[1220,1138],"3.2.4":[1074,226],"3.2.5":[473,68],"3.2.6":[1714,548],"3.3.1":[1260,1067],"3.3.2":[1479,371],"3.3.3":[1260,371],"3.3.4":[1260,371],"3.3.5":[1260,371],"3.3.6":[952,433],"3.3.7":[836,971],"3.4.1":[836,884],"3.4.2":[836,884],"3.4.3":[832,221],"3.4.4":[1309,586],"3.4.5":[1057,480],"3.4.6":[934,532],"3.5.1":[493,680],"3.5.2":[1530,238],"3.5.4":[646,156],"3.5.5":[988,832],"3.5.6":[654,87],"3.6.1":[1057,658],"3.6.2":[1260,1067],"3.6.3":[561,609],"3.6.5":[561,609],"3.6.6":[1194,1305],"3.7.1":[1165,609],"3.7.2":[629,252],"3.7.4":[1291,789],"3.7.5":[1070,246],"3.7.6":[1260,371],"3.7.7":[1135,216],"3.8.1":[985,259],"3.8.2":[629,187],"3.8.3":[588,581],"3.8.4":[588,314],"3.8.6":[1206,609],"3.8.7":[1291,789]};
{
const st=(id,a)=>{window.COURSE.mods[id].steps=a.map(([t,d,see,,,chk],i)=>({t,do:d,see,chk,pic:window.COURSE.pics[id+'.'+(i+1)]?'s-'+id.replace('.','-')+'-'+(i+1):null,size:window.COURSE.pics[id+'.'+(i+1)]}))};
const ACT='Open your project, then the main menu (three lines, top left) → **Schedule** → **Activities**.';
const VIEW=v=>`Click the box that starts with **View:** above the grid and pick **${v}** under Workspace.`;

st('1.1',[
['Open OPC in your browser',['Open Microsoft Edge or Google Chrome.','Go to **primavera-us2.oraclecloud.com**. You can also use **Open OPC** at the top of any module here.','Sign in with your Goodwin account, then bookmark the page.'],'A dark blue bar across the top that says **Primavera Cloud**.'],
['Look around the Get Started page',['Click the red Oracle logo at the top left any time you want to come back to this page.','Find **Additional Resources** on the right. It has **View Help**, **Visit the Training Center** and **What\'s New**.'],'"Welcome to Primavera Cloud" with your name.'],
['Open the help panel',['Click the **?** in the blue bar.','Type a word in the panel\'s **Search** box to look something up.','Click the **?** again to close it.'],'A **Help** panel slides in on the right, already showing help for the page you\'re on.'],
['Open the Oracle videos',['With the help panel open, click the **•••** at its top right.','Click **Oracle University**. It opens in a new tab.','Sign in with your free Oracle account so the videos play.'],'Oracle\'s training site. The **Visit the Training Center** button on Get Started goes to the training site too.'],
['Check what\'s new',['Click **What\'s New** on Get Started, or in the help panel\'s **•••** menu.'],'A list of the features Oracle added this month.']
]);

st('1.2',[
['Sign in',['In Edge or Chrome, go to [primavera-us2.oraclecloud.com](https://primavera-us2.oraclecloud.com).','Type your Goodwin email and password. Forgot it, or never got one? Use the link on the sign-in page, or ask the enablement team.','Landed on a page titled **Construction and Engineering Lobby** instead? You\'re in the right place. Click **•••** on a project\'s row, then **Open in Application**. No projects there yet? Go back to the address above.'],'The dark blue bar that says **Primavera Cloud**. OPC reopens whatever you used last.',null,null,'The sign-in page itself was not opened, because that means signing out. Check its wording once.'],
['Learn the blue bar',['**Main menu** (three lines). It holds the apps and pages.','**Object selector**. It shows the open project\'s name, or **Select an item…** if nothing is open.','**?** opens help.','The bell opens notifications.','Your picture or initials open the user menu.'],'The same bar on every page.'],
['Start your practice project',['Click the object selector, then **Project**. Already have a garage project in the list? Skip to step 6.','Click **View Projects List** at the bottom.','Click **Training** on the left. Practice always goes here, never in Projects.','Click **Add**, then **Project…** No **Add** button? Ask the enablement team to make your garage project.'],'A form that starts with **Project Details**. Module 2.1 explains every choice on it. For now, just get it made.'],
['Name it and set it up',['Name it Garage plus your initials, and give it an ID like GAR and your initials.','Under **Do you want to copy from an existing project or template?** choose **Yes**.','Check that the workspace says **TRNG - Training**.','Scroll down and change the status from **Active** to **Planned**.'],'A new box asks which project or template to copy from.'],
['Copy Template 0 and finish',['Click the **•••** in that box.','Next to **Filter By**, choose **Templates**.','Click **Template 0**, then **Select**.','Click **Next** through each page, leave the settings alone, then click **Finish**.'],'Your garage project in the Training list. This is your sandbox for the whole course.',null,null,'The pages after Project Details were not opened, because finishing the form makes a real project.'],
['Open and star your project',['Click the object selector.','Click **Project** on the left side of the list.','Point at your project and click the star so it stays at the top.','Click the project\'s name to open it. Not listed? Use the magnifying glass at the top of the list.'],'The **Project Home** page, with your project\'s name in the blue bar and **Training** under it.'],
['Go to the Activities page',['Click the main menu (three lines). It turns into an **X** while the menu is open.','If its pages aren\'t showing, click **Schedule**.','Click **Activities**.'],'A grid of rows on the left, bars on the right, and **Data Date** beside the page title.'],
['Pick a Goodwin view',['Click the box that starts with **View:** above the grid.','Under **Workspace**, click **BL01w Baseline Dev**.'],'The box now reads **View: BL01w Baseline Dev**.'],
['Collapse the rows',['Point at the left end of the column header row, just left of the **#**, until a gear appears. Click it.','Point at **Collapse To** and choose **WBS Level 2**.'],'Only the top two levels of the outline, with a **+** beside each row you can open.'],
['Fit the bars on screen',['Right-click the months above the bars.','Point at **Calendar Timescale**.','Click **Zoom to fit** at the bottom of the list.'],'The whole job\'s bars in one window.'],
['Put a view back',['After you sort, resize or collapse, the box reads **View (Edited)**. Click it.','Choose **Reset View**. It\'s gray when there\'s nothing to reset.','A box asks if you\'re sure. Click **Yes**.'],'**(Edited)** is gone and the standard view is untouched. If you switch views without resetting, OPC asks whether to ignore your changes. Click **Yes** there too.']
]);

st('1.3',[
['Open Preferences',['Click your picture or initials at the far right of the blue bar.','Click **Preferences…**'],'A **Preferences** page with a **Settings** tab.'],
['Fix your details',['Under **User Details**, check **First Name**, **Last Name**, **Title** and **Phone**.','Set **Display Density** to **Compact**.'],'Density reads Compact.'],
['Set the display format',['Under **Display Format**, click **Codes** and choose **Path**.','Click **Other Objects** beside it and choose **ID - Name**.'],'Each button keeps its own choice, so set both.'],
['Set the date format',['On the right, set **Date Format** to **Day, Month, Year**.','Leave **Four digit year** off. Turn on **Month name** and **Leading zeros**.','Under **Activity Date Indicators**, turn on **Show Actuals** and **Show Constraints**.'],'Dates like 07-Sep-26, with an A for actuals and a C for constraints.'],
['Set units and durations',['Under **Time Units**, set **Display Units in** to **Hour**. Turn on **Units label** only.','Set **Units/Time Format** to **Show as Units/Duration**.','Set **Display Durations in** to **Day**. Turn on **Sub units** and **Units label**.'],'Your page matches the picture.'],
['Keep views from saving themselves',['Scroll down to **Save Views**.','Choose **Save views manually**.'],'This stops your sorting and resizing from being saved by accident.'],
['Save and refresh',['Click Save at the top right. It only shows up after you change something.','Refresh the browser page (F5).'],'New dates and durations on the Activities page.',null,null,'The Save button was not seen, because nothing was changed during the check.']
]);

st('1.4',[
['Use the lobby if you land there',['The page is titled **Construction and Engineering Lobby** and lists your projects.','On your project\'s row, click the **•••** under **Actions**, then **Open in Application**.'],'Primavera Cloud opens.'],
['Open notifications',['Click the bell in the blue bar.','Click a notification to jump to what it\'s about.'],'A dark panel on the right. With nothing waiting, it says "You have no notifications."'],
['Open the full inbox',['In the same panel, click **View Inbox** at the top right.','Dismiss items one at a time.'],'Every message you\'ve been sent, on one page.'],
['Mention a coworker',['On the Activities page, click the small speech bubble to the right of an activity\'s name.','In the **Post a comment** box at the bottom right, type @ and start typing a name. Pick the person.','Finish the note and click **Post**.'],'A panel titled **Discuss** and the activity\'s name. No activities in your project yet? Click any WBS row and press Insert to add one. You can delete it later.'],
['Check background jobs',['Click your picture or initials.','Click **Manage Services**.'],'A list of jobs and whether each one is finished.']
]);

st('1.5',[
['Open the workspace list',['Click the object selector.','Click **Workspace** on the left side of the list.'],'Two workspaces: **Training** (TRNG) and **Projects** (PROJ). Admins see more above them, so yours says <Restricted Workspace> underneath.'],
['Open the Training workspace',['Click **Training**.','Practice projects belong here. **Projects** holds the live jobs, so don\'t practice in it.'],'**Training** in the blue bar.'],
['Check your permission set',['Open your own project.','Main menu → **Project Team** → **Security**. Scroll the menu down if you don\'t see it.','Read the **Project Permission Sets** column on your row.'],'A name like **GBC PS-PJ L2 R26.02**: project level, Level 2, then the revision.'],
['Spot workspace and project items',['On the Activities page, click the **View:** box.','Read the headings: **Standard** is Oracle\'s, **Workspace** is Goodwin\'s. **Project** and **Personal** appear once someone saves one.'],'Nine Goodwin views under Workspace, each with a w after its number.'],
['Ask for what you can\'t do',['Need a program, a workspace, a P6 export, a changed workspace view, or a teammate added to a project? Ask the enablement team.'],'A gray or missing button usually means your permission set doesn\'t include it.']
]);

st('2.1',[
['Open the Training projects list',['Click the object selector → **Project**.','Click **View Projects List** at the bottom.','If the blue bar doesn\'t say **Training**, click **Training** in the list on the left. Your garage project from 1.2 is already here, so read steps 2 to 5 to learn what each choice does, then do steps 6 and 7 on it.'],'A page titled **Projects** showing the Training projects.'],
['Start a new project',['Click **Add** above the list.','Click **Project…**'],'A form with numbered steps across the top, starting with **Project Details**.'],
['Fill in the project details',['Type a name and a unique ID. Practice: Garage plus your initials. Real job: the job number, no decimal.','Under **Do you want to copy from an existing project or template?** choose **Yes**.','Check that the workspace says **TRNG - Training**.','Scroll down. Change the initial status from **Active** to **Planned**.'],'Choosing Yes adds a **What\'s Included** step and a box for the template.'],
['Choose Template 0',['Click the **•••** in **Which project or template did you want to copy from?**','Next to **Filter By**, choose **Templates**.','Click **Template 0**, then **Select**.'],'Template 0 in the box, and **Next** turns on.'],
['Finish the form',['Click **Next**. On **What\'s Included**, bring everything over.','Go through **User and Group Access** and **Permission Sets**. This is your chance to add teammates: Level 2, or view-only for people who just look.','Click through **Companies** to **Summary**, check it, and click **Finish**.'],'Your project in the Training list.',null,null,'Steps 2 to 6 of the form were not opened, because that needs a real project. Walk through them once and add pictures.'],
['Fill in the project codes',['Back on the Projects list, click the **View:** box and pick **02w Project Codes Assignment**.','On your row, fill in **GBC Current Project Phase**, **GBC Market**, **GBC Delivery Method**, **GBC Project Size Estimate** and **Construction Value**.'],'No blanks in the GBC columns on your row.'],
['Add the location',['Open the project, then main menu → **Summary & Settings**.','On **Details**, scroll to **Location**, type the address and click **Locate**.'],'A pin on the map.']
]);

st('2.2',[
['Open Summary & Settings',['Open your project.','Main menu → **Summary & Settings**. It\'s below the apps, so scroll the menu if you need to.'],'A page titled **Summary & Settings: Details**, with a list on the left.'],
['Add a description',['On **Details**, type one or two sentences in **Description**.','Check **Status**, **Calendar** and **Data Date** on the same page.'],'The calendar here is the one new activities will use.'],
['Look over the settings',['Click **Settings** in the list on the left.','Read the **Activity Defaults** tab, then **Calculations** and **Schedule Health Check**.','Look, don\'t change. These came from Template 0.'],'Duration Type reads **Fixed Duration & Units/Time**.'],
['Open the risk register',['Main menu → **Risk** → **Risk Register**. Risk is its own app, above Schedule.'],'A list of risks with a details panel below it.'],
['Add a risk',['Click **Add**, or type in the blank row at the bottom of the list.','Give it a **Name**.','In the **General** tab below, set **Type** (Threat, Opportunity, Weather or Risk Factor), **Status** and **Identified Date**.','In the list, fill in **GBC Risk PESTLE Code**.'],'A complete row, like SOC for social or ENV for environmental in the PESTLE column.'],
['Set the owner and the review',['Fill in **Manager** with the one person responsible.','Open the **Risk Details** tab and set how often the risk gets reviewed.'],'A name in the Manager column.',null,null,'The review frequency field on the Risk Details tab was not confirmed.']
]);

st('2.3',[
['Pick where to build it',['On the Activities page, in view **BL01w**. This is where Roger usually works.','Or on its own page: main menu → **Schedule** → **WBS**.'],'WBS rows are the colored rows with a stacked-squares icon.'],
['Add a child or a sibling',['On the Activities page, right-click a WBS row.','**Add Child WBS** makes one a level down. **Add Sibling WBS** makes one at the same level.','Type its name and its code in the **General** tab below.'],'A new colored row. Codes are short, like CN for Construction.'],
['Put milestones on top',['Right-click the project\'s own row, the first one, and choose **Add Child WBS**.','Name it Milestones, code M.'],'WBS - M - Milestones right under the project row.'],
['Move an element',['Look for a sort arrow in a column header, often **ID**. Click the small arrow on that header, then **Sort**, and clear it.','Click the WBS row and press Alt+Up or Alt+Down.','Or click the gear at the left end of the row for the move commands. Alt+Right moves it a level down.'],'The row and everything in it moves together.',null,null,'With the ID sort on, the gear showed only Move Right, as the course says. Move Up and Move Down were not seen with the sort off.'],
['Copy an area with its activities',['Right-click the WBS row and choose **Copy Row** (Ctrl+C).','Right-click the row it should go under and paste (Ctrl+V).','Choose to bring relationships along and to renumber.'],'A second copy with new IDs.',null,null,'The paste window was not opened, so its exact wording is not confirmed.'],
['Fix orphans',['Expand everything: header gear → **Expand All**.','Look for an activity sitting right under a parent instead of in the element where it belongs.','Click it, and in the **General** tab change **WBS** with the **•••**.'],'Every activity inside the right element.']
]);

st('2.4',[
['Open BL01w',[ACT,VIEW('BL01w Baseline Dev')],'Columns for Type, Calendar, Plan Dur, Predecessor Details and Successor Details.'],
['Add an activity',['Click the WBS row it belongs to, or the activity it should follow.','Press Insert. Or right-click and choose **Add Activity Below** (on a WBS row) or **Add Below** (on an activity).'],'A new row with the next ID already filled in.'],
['Fill in the required fields',['In the details panel below the grid, click **General**.','Type the **Name**, starting with a verb.','Pick the **Type** and the **Calendar**.','Type the duration in the grid\'s **Plan Dur** column.'],'Red stars mark the fields you can\'t skip.'],
['Pick the right type',['Click the **Type** list on the **General** tab.','Start or Finish Milestone for an event, Activity Dependent for normal work, WBS Summary for work like PM and admin that spans an element.'],'Milestones turn into diamonds in the grid.'],
['Get to know the details tabs',['Click any activity, then click through the tabs below the grid: **General**, **Status**, **Relationships**, **Trace Logic**, **Codes**, **Tasks**, **Files** and **Risks**.','No **Resource Assignments** tab? That\'s normal in BL01w. It shows up in BL03w.','Only seeing General and Files? You\'ve clicked a WBS row, not an activity.'],'Eight tabs for an activity in BL01w.'],
['Import from Excel when it helps',['Click **Actions** above the grid, then **Download Import Template**.','Fill in the rows in Excel and save the file.','Click **Actions** → **Import…** and choose the file. If it\'s gray, send the file to the enablement team.'],'The new activities in the grid.',null,null,'The recorded lesson lists Excel import as Level 3. Ask Josh whether Level 2 users should have it.']
]);

st('2.5',[
['Search the page',['Click the **Search** box at the right end of the bar above the grid. The big box in the blue bar searches all of OPC instead.','Type a word. A space finds either word. Quotes find the exact phrase.','Click the **X** in the box to clear it.'],'Only the matching rows, with the word highlighted.'],
['Create a project code',['Main menu → **Summary & Settings**.','Click the **+** beside **Dictionaries**, then **Codes**.','Click **Add Code** and name it. Use the arrow beside Add Code to add values under it.','On the right, make sure **Activities** is ticked under **Applies to**.'],'Your code in the list with its values under it.',null,null,'The arrow beside Add Code was not opened.'],
['Assign the values',['Go back to the Activities page and click an activity.','Open the **Codes** tab below the grid and add your code\'s value.'],'The value listed on the Codes tab.'],
['Save your own copy of the view first',['Click the **View:** box, then **Save View As…**','Save it as a project view with a name ending in P, or a personal view with your initials.'],'Your copy in the **View:** box. **Save View** stays gray on Goodwin\'s views, because Level 2 can\'t change them.'],
['Group by the code',['In your copy, click the wrench above the grid.','Open the **Grouping** tab and choose your code.','Save.'],'The grid sorted into bands, one for each value.'],
['Build a filter',['Click the funnel above the grid, then **Manage Filters…**','Click **Add** and choose a project filter.','Set the field, condition and value.','Set **Match** to **All applied** or **Any applied**, tick your filter and click **Save**.'],'A mark on the funnel, which means a filter is on.'],
['Add tasks to an activity',['Click the activity, then the **Tasks** tab below the grid.','Click **Add** and type each step.'],'A number in the grid\'s **Task Count** column.']
]);

st('2.6',[
['Check the default calendar first',['Main menu → **Summary & Settings** → **Details**.','Read **Calendar**. To change it, click the **•••**.'],'The calendar every new activity will start with.'],
['Give an activity its calendar',['On the Activities page, click the activity and open the **General** tab.','Click the **•••** in **Calendar** and pick one.','5x8 for normal work, a 7-day calendar for owner reviews and completion milestones.'],'The name in the grid\'s **Calendar** column. A **(p)** at the end means a project calendar, **(rw)** a workspace one.'],
['Create a project calendar',['Main menu → **Summary & Settings** → the **+** beside **Dictionaries** → **Calendars**.','Click **Add…** and name it for the restriction.','Click **Manage Exceptions** at the top right and block out the dates, such as the cold months.'],'The blocked dates listed under **Exceptions** as Unavailable.'],
['Show it on the Gantt',['On the Activities page, click **Gantt Settings** at the bottom right of the bars.','Add a curtain and set its dates.'],'A shaded band across the bars.',null,null,'The curtain option inside Gantt Settings was not opened.'],
['Enter durations',['Click the **Plan Dur** cell and type a number with a letter: 5d, 2w or 40h.','OPC turns it into days.'],'2w on a 5-day calendar shows as 10d.'],
['Find zero-duration activities',['Click the funnel → **Manage Filters…** → **Add**.','Set planned duration equal to 0 and type equal to Activity Dependent, with **All applied**.'],'Only the activities that still need a duration.']
]);

st('2.7',[
['Open the resource list',['Main menu → **Resources** → **Resource List**.'],'The resources already used on this project. It\'s empty until you assign some.'],
['Read the IDs',['IDs run from specific to general, with dots between.','LAB.STL.TRADE.LAB.GBC is a St. Louis laborer. LABF is a laborer foreman, CARPF a carpenter foreman, OP an operator.','Equipment has EQ near the end, like 330LR.EXC.EQ.GBC for the CAT 330 excavator.'],'STL or KC in the ID tells you the office.'],
['Check a resource\'s details',['Click a resource and read the **General** tab below: **Status**, **Default Units/Time** and **Calendar**.','Open **Availability & Rates** to see its limit.'],'8h/d is one person on an 8-hour day.'],
['See everything available',['Go to the Activities page and switch to view **BL03w**.','Click any activity, then the **Resource Assignments** tab → **Assign…**','Beside **Filter By**, choose **Workspace** and search a word like foreman. Click **Cancel** when you\'re done looking.'],'Every matching Goodwin resource, St. Louis and Kansas City.'],
['Choose equipment by class or model',['In the same window, click the **+** beside a class to see the machines in it.','Assign the class while planning. Swap in the exact machine once it\'s committed.'],'Classes have a **+**. Single machines don\'t.'],
['Check the default duration type',['Main menu → **Summary & Settings** → **Settings** → **Activity Defaults**.','**Duration Type** should read **Fixed Duration & Units/Time**.'],'New activities now start with this type.'],
['Fix imported duration types',['On the Activities page in **BL03w**, look down the **Duration Type** column.','Click any that differ and change them on the **General** tab.'],'The same type on every activity you\'re loading.']
]);

st('2.8',[
['Open BL03w in grid layout',[ACT,VIEW('BL03w Baseline Dev w/ Resource'),'Click **Layout** and choose **Grid**.'],'The bars disappear and you get the full width for columns.'],
['Open the Assign Resources window',['Click the activity.','Click the **Resource Assignments** tab below the grid, then **Assign…**','Shortcut: Ctrl+Alt+R. Or right-click the activity → **Assign** → **Resources…**'],'A window titled **Assign Resources**.'],
['Pick and assign',['Beside **Filter By**, choose **Workspace** for everything, or **Project** for what this job already uses.','Search by name, such as laborer or excavator.','Click the resource, then **Assign**. Do it again for the next one.'],'Each resource on its own row in the tab.'],
['Set the crew size',['In the **Resource Assignments** tab, find **Planned Units/Time**.','8h/d is one person. For two laborers, type 16h/d or assign Laborer twice.'],'**Planned Units** goes up to match.'],
['Load staff on PM and admin',['Click the PM and admin activity and assign the placeholder PM and superintendent.','If someone splits their time, lower **Planned Units/Time**. Half time is 4h/d.'],'Staff IDs have STAFF in the middle, like SUP.STAFF.LAB.GBC.'],
['Load many activities at once',['Main menu → **Schedule** → **Assignment List**.','Click **Assign…** at the top left.','Choose the activities, then the resource.'],'A list grouped by resource, with hours for each activity.',null,null,'The Assign window on this page was not opened.'],
['Replace a placeholder',['On the Activities page, right-click the activity and choose **Replace Resource**.','Pick the placeholder, then the named person.'],'The new name with the same hours.']
]);

st('2.9',[
['Use the Relationships tab',['Click the activity, then the **Relationships** tab.','Click **Assign…** beside **Predecessors** (what comes before) or **Successors** (what comes after).','In the panel on the right, click the activity you want.','Click the black **+**. The **–** beside it takes a link off.'],'The link listed in the tab with type **FS** and lag **0d**.'],
['Draw a link on the bars',['Point at the end of a bar until a small circle appears.','Drag from it to the start of the next bar for finish-to-start.','Drop on the end instead for finish-to-finish.'],'A line with an arrow between the two bars.'],
['Link several at once',['Hold Ctrl and click the activities in the order the work happens.','Right-click one of them and choose the link command.'],'They\'re linked in the order you clicked.',null,null,'The link command shows only when several activities are selected, and that was not tried.'],
['Change the type or lag',['Click the activity and open the **Relationships** tab.','Click the **Relationship Type** or **Lag** cell on the link and change it.'],'FS, SS, FF or SF in the type column.'],
['Tie the PM and admin activity',['Give it the start milestone as a predecessor, type SS.','Give it the finish milestone as a successor, type FF.'],'Its bar runs from the first milestone to the last.'],
['Check with Trace Logic',['Click an activity, then the **Trace Logic** tab.','Set **Predecessor Levels** and **Successor Levels** with the small arrows. Start with 1.'],'Boxes joined by arrows, with your activity in green. Red boxes are critical.']
]);

st('2.10',[
['Open the Schedule window',['On the Activities page, press F9, or click **Schedule…** above the grid.','Check the **Data Date**.','Leave the **Settings** tab alone. It should show **Retained Logic** and **Longest Path**.'],'A window titled **Schedule**.'],
['Run it and read the results',['Click **Schedule Now**, or press Enter.','Read **Start**, **Finish** and **TF** (total float) in the grid. Scroll right in BL01w to reach them.'],'Red bars are the critical path. A negative TF means the date is already missed.'],
['Build one element at a time',['Add the activities for one WBS element (2.4).','Link them (2.9).','Press F9, then Enter, before starting the next element.'],'Bars that step down to the right as the work moves along.'],
['Add a submittal pair',['Add "Prepare and submit" on the normal calendar.','Add "Review and approve" on the 7-day calendar, for the owner\'s review.','Link them finish-to-start.'],'Two bars in a row under Submittals.'],
['Write down the why',['For a conversation, click the speech bubble beside the activity.','For a note everyone sees, scroll right in **BL01w** to the **Activity Note** column and type in it.','For a longer write-up, use the **Notebook Topics** column beside it.'],'Your note in the Activity Note column.'],
['Check for over-allocation',['Main menu → **Resources** → **Analysis**.','Scroll along the weeks and look at the **Under/Over** rows.'],'A red triangle with hours marks a week with more work than that resource has time for.']
]);

st('2.11',[
['Add the completion constraint',['Click the completion milestone, then the **Status** tab below the grid.','Under **Constraints** on the right, open **Primary Constraint** and choose Finish On or Before.','Set **Primary Constraint Date** to the contract date.'],'A dark **C** beside the milestone\'s date.'],
['Say why it\'s there',['Click the speech bubble beside the milestone and post a short note.','Or add the reason to the milestone\'s name.'],'Anyone who sees the C can find the reason.'],
['Schedule with the log on',['Press F9.','Tick **Display scheduling log upon completion**.','Click **Schedule Now**.'],'The log opens when it finishes. Go straight to the warnings.'],
['Read the warnings',['Look for constraints, activities with no predecessor or successor, actual dates later than the data date, and out-of-sequence activities.','Compare the number of relationships to the number of activities.'],'Two open ends: the first and last milestones.',null,null,'The warning names come from the recorded lesson. The log itself was not opened, because that means running the scheduler.'],
['Run the health check',['Click the heart icon at the top right of the Activities page.','Read the numbers on the right of each line, not just the percent.','Click a line\'s arrow to see its activities.'],'A panel titled **Schedule Health Score**. A red edge marks a line that needs work.'],
['Fix and check again',['Fix **No Predecessors**, **No Successors**, **Dangling Start** and **Dangling Finish** first, then **Large Duration**.','Press F9 and Enter.','Click the round arrow at the top of the panel to refresh the score.'],'The counts drop and red edges turn green.']
]);

st('2.12',[
['Filter to the critical path',['Click the funnel → **Manage Filters…**','Under **Standard**, tick **Critical**, then click **Save**.'],'Only the red bars. Untick it the same way when you\'re done.'],
['Re-estimate first',['Look for long numbers in **Plan Dur**, such as submittal reviews.','Type a realistic shorter duration, then press F9 and Enter.'],'An earlier finish, or no change if something else is driving it.'],
['Overlap with a positive lag',['Click the later activity and open **Relationships**.','Change **Relationship Type** from FS to FF.','Type a positive **Lag**, like 3d.'],'The bars overlap, and the lag has no minus sign.'],
['Add crew the right way',['Click the activity, open **General** and set **Duration Type** to **Fixed Duration & Units**.','Shorten **Plan Dur**.','In BL03w, look at the **Resource Assignments** tab.'],'**Planned Units** stays the same and **Planned Units/Time** goes up.'],
['Reschedule after every change',['Press F9, then Enter.','Read **TF** on the completion milestone.'],'0d or more means you\'ve met the date.'],
['Check the resource load',['Main menu → **Resources** → **Analysis**.','Look for red triangles in the **Under/Over** rows.','Move the activity, add crew, or talk to the superintendent.'],'Fewer red weeks than before.',null,null,'Resource leveling is not in the Actions menu for a Level 2 user. Ask Josh whether trainees should have it. The quiz still asks about it.']
]);

st('3.1',[
['Open the baselines',['Main menu → **Schedule** → **Baselines**.','Or on the Activities page: **Actions** → **Manage Baselines…**'],'A new project says "There are no baselines to display."'],
['Save the original first',['On the Activities page, click **Actions** → **Add Baseline…**','Type the **Name**. Leave **Source** on **Current Schedule**.','Leave **Type** on **Original** and pick the **Category** that fits.','Click **Add**.'],'OPC only offers Original until one is saved, so this one has to come first.'],
['Save the weekly baseline',['**Actions** → **Add Baseline…** again.','Name it YYMMDD-W#, from the data date and week number.','Set **Type** to **Current**.','Set **Category** to **80 - Internal Weekly Updates**. The list shows a longer pattern beside it. Keep the YYMMDD-W# name from this course.','Click **Add**.'],'Two baselines on the Baselines page. If the save seems slow, check your user menu → **Manage Services**.',null,null,'Naming conflict: OPC shows ###-yymmdd-W### beside this category, the recorded lesson shows the prefix UW#, and the course teaches YYMMDD-W#. Ask Josh which one is right.'],
['Compare in the CM views',['Click the **View:** box.','**CM01w Orig BL vs Current** compares to the original. **CM02w Curr BL vs Current** compares to last week.'],'Columns starting with **Cur BL** in CM02w. They\'re blank until a Current baseline exists.'],
['Use Schedule Comparison',['Main menu → **Schedule** → **Schedule Comparison**.','Under **Select Source Schedule**, leave **Current Schedule**.','Under **Select Comparison Schedule**, choose **Baseline or Scenario** and pick one.','Click **Compare**.'],'A **Change Type** column showing what was added, deleted or changed. If Baseline or Scenario is gray, nothing\'s been saved yet.'],
['Follow the three steps',['Status in Step 1, revise in Step 2, close out in Step 3.','Click **Update checklist** at the top of this course for the full list.'],'The same order every week.']
]);

st('3.2',[
['Pick the view',[ACT,'Click the **View:** box and pick **RP01w Owner Schedule Printout** or **RP02w Subcontractor Printout**.'],'Short, clean columns made for paper.'],
['Make your own copy if you need changes',['Click the **View:** box → **Reset View**, if it isn\'t gray.','Click it again → **Save View As…** and use your initials.'],'Your copy under **Personal** in the list.'],
['Open Print Options and check it',['Click the printer icon above the grid.','RP01w already has the Goodwin settings: **Tabloid**, **Landscape**, 0.25in margins and **Fit to 1 pages wide**.','Scroll down to check **Repeat Column Headers** and **Show Row Numbers**.'],'A preview of the pages, with the Goodwin logo in the footer.'],
['Check the header and footer',['Look for the data date, project name, print date and your name at the top.','To change one, click **Edit Header** or **Edit Footer** on the preview.'],'The view\'s name in the footer, like RP01w Owner Schedule Printout.'],
['Save as PDF',['Click **Print** at the top right.','In your browser\'s print window, choose **Save as PDF** as the destination.','Open **More settings** and turn on **Background graphics**.','Click **Save**.'],'A PDF with colored bars.'],
['Share or export',['To send a link, click the share icon at the top right of the page. Pick the person in **To** and click **Share**.','For Excel, click **Download** below the grid.'],'The other person gets a notification that opens your exact page.']
]);

st('3.3',[
['Open UP01w',[ACT,VIEW('UP01w Update - Schedule Input')],'Four dark yellow columns: **Actual Start**, **Rem Dur**, **Expected Finish** and **Actual Finish**. Those are the ones you type in.'],
['Check the spotlight',['Look for the light yellow rows and the yellow band behind the bars.','Work down the light yellow rows from top to bottom.'],'Every light yellow row should have moved since last week.'],
['Finished activities',['Click **Actual Start** and enter the date.','Click **Actual Finish** and enter the date.'],'**Activity Status** changes to Completed and **Rem Dur** drops to 0d.'],
['In-progress activities',['Enter the **Actual Start**.','Type what\'s left in **Rem Dur**, like 3d.'],'**Activity Status** changes to In Progress.'],
['Committed dates',['For a fixed date more than a week out, enter **Actual Start**.','Put the date in **Expected Finish** and leave **Rem Dur** alone.'],'OPC works out the remaining duration when you schedule.'],
['Didn\'t start',['Leave all four yellow columns as they are.','Click the speech bubble beside the name and note why.'],'It moves to the data date when you schedule.'],
['Move the data date and schedule',['Press F9.','Set the new **Data Date**.','Click **Schedule Now**.'],'The new date beside the page title, in **Data Date**.']
]);

st('3.4',[
['Set the data date',['On the Activities page, press F9.','Set **Data Date** to the update day. It counts from midnight at the start of that day.'],'The new date in the box.'],
['Schedule with the log',['Tick **Display scheduling log upon completion**.','Click **Schedule Now** and read the warnings.'],'The log opens by itself.'],
['Run the health check',['Click the heart icon at the top right.','Read **Out of Sequence** and **Invalid Progress Date**.'],'Zero on both. If not, click the line\'s arrow to see which activities.'],
['Fix out-of-sequence work',['Check the actual dates in **UP01w** first.','If they\'re right, open **Relationships** on the later activity and change FS to FF.'],'Out of Sequence goes back to 0 after you reschedule.'],
['Filter to the critical path',['Click the funnel → **Manage Filters…** → tick **Critical** → **Save**.'],'What\'s driving the finish now.'],
['Check the variance',['Switch to view **CM02w Curr BL vs Current**.','Scroll right to the finish variance column. Click the small arrow on its header → **Sort**.','To keep only the slips, make a personal copy of the view and filter for less than 0.'],'Negative numbers are activities that slipped since last week.',null,null,'The variance columns were blank, because the project checked has no Current baseline.']
]);

st('3.5',[
['Open UP02w',[ACT,VIEW('UP02w Update - Resource Input')],'Only activities with resources. The mark on the funnel means the view filters out the rest.'],
['Enter actual hours',['Click an activity, then the **Resource Assignments** tab.','Scroll that tab to the right to reach the actual units.','Type each resource\'s hours from the daily reports.'],'One row per resource.',null,null,'The actual, remaining and at-completion units columns are off to the right in UP02w and were not seen. Add a picture.'],
['Adjust what\'s left',['In the same row, update the remaining units or remaining units/time from the field\'s forecast.'],'At completion changes with it.'],
['Check at completion',['Compare at completion to **Planned Units**.'],'At completion equals actual plus remaining.'],
['Look for over-allocation',['Main menu → **Resources** → **Analysis**.','Read the **Under/Over** rows by week.','**Layout** → **Project Usage** shows a chart instead, but it stays empty until costs have been recalculated with usage spreads. If you see that message, use Analysis.'],'Red triangles where a resource has too much work.'],
['Check the duration type',['In UP02w, scroll the grid right to the duration type column.','Change in-progress activities to **Fixed Duration & Units** on the **General** tab.'],'The hours you entered stay put when the remaining duration changes.']
]);

st('3.6',[
['Turn on the look-ahead filter',['Click the funnel → **Manage Filters…**','At the top, set **Match** to **Any applied**.','Under **Workspace**, tick **LA Finish DD -1w / +3w** and **LA Start DD -1w / +3w**.','Under **Standard**, tick **In Progress**. Click **Save**.'],'Goodwin already built these. You get one week back, three weeks ahead and anything underway.'],
['Print the turnaround form',['Switch to **UP01w**, with the look-ahead filter on.','Click the printer icon and save a PDF.'],'A sheet with yellow columns for the field to fill in, and **UP01w** in the footer.'],
['Collect the update',['Sit down with the foreman, get the marked-up PDF back, or import the Excel file with **Actions** → **Import…**','Enter it the same way as 3.3.'],'Every light yellow row has an answer.'],
['Get buy-off',['Walk the foremen through the next three weeks.','Ask of each activity: should it, can it, will it? Last week: did it?'],'The people doing the work agree to the dates.'],
['Decide on Step 2',['Changes needed? **Actions** → **Add Scenario…** and go to 3.7.','No changes? Close out.'],'One decision before you save anything.'],
['Save and send',['**Actions** → **Add Baseline…**, type **Current**, as in 3.1.','Turn off the look-ahead filters: funnel → **Manage Filters…**, untick them, **Save**.','Switch to **RP01w** and print it for the owner.'],'This week\'s baseline on the Baselines page.']
]);

st('3.7',[
['Create a scenario',['On the Activities page, click **Actions** → **Add Scenario…**','Type a **Name** like UMW03.1. Leave **Source** on **Current Schedule**.','Click **Add**.'],'A short window titled **Add Scenario**.'],
['Open it',['Click the box beside **Open:** above the grid.','Pick your scenario under **Scenarios**. If it isn\'t there, click **View All**.'],'Your scenario\'s name beside **Open:**. Check this box before you change anything.'],
['Make the change',['Add activities, or change logic or durations, just like in the live schedule.','Press F9, then Enter.'],'Only the scenario changes.'],
['Compare',['Main menu → **Schedule** → **Schedule Comparison**.','Compare **Current Schedule** to your scenario.'],'What the change does to each start and finish.'],
['Copy work, then rename it',['Right-click the WBS row → **Copy Row**, then paste it where it goes.','Click the small arrow on the **Name** column header → **Find and Replace**.','Replace one at a time. Never Replace All.'],'New names on the copies only.'],
['Clear old progress',['Look at the copies in **UP01w**.','If any have actual dates, clear them.'],'**Activity Status** reads Not Started on every copy.',null,null,'A Remove Progress command was not found in the menus checked. Clearing the actual dates is the fallback.'],
['Apply the agreed change',['Set the **Open:** box back to **Current Schedule**.','Make the agreed change there and post a note on the activity.'],'**Open:** reads Current Schedule.']
]);

st('3.8',[
['Create the CM element',['On the Activities page, check that **Open:** says **Current Schedule**.','Right-click the **Milestones** row → **Add Sibling WBS**.','Name it Change Management, code CM.'],'CM right below Milestones.'],
['Open the template picker',['Right-click the new **CM** row.','Click **Add WBS from Project**.'],'A window titled **Add WBS from Projects**.'],
['Choose the CMAR template',['Leave **Filter By** on **Templates**.','Click the **+** beside **TMPCM - CM Templates rg**, then the **+** under it.','Click the CMAR element.'],'**Next** and **Add WBS** turn on.',null,null,'The template was opened one level only, so the CMAR element\'s exact name is not confirmed.'],
['Keep the template\'s IDs',['Scroll down inside the window to **Activity ID Handling**.','Choose **Retain Source Activity IDs**. It starts on Generate New.','Click **Add WBS**.'],'The change\'s phases under CM.'],
['Fill in durations and the point of impact',['Give each phase a realistic **Plan Dur**.','Add a milestone for the point where the change hits the work.'],'A diamond for the point of impact.'],
['Tie it in within a scenario',['**Actions** → **Add Scenario…**, then open it from the **Open:** box.','Link the change to the work it affects.','Press F9, then Enter.'],'The finish moves if the change drives it.'],
['Measure, then price',['Compare the scenario to **Current Schedule** in **Schedule Comparison**.','Read the finish variance. Include extended general conditions for those days in the price.'],'The number of days the change costs.']
]);
}
