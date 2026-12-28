window.COURSE.refs={
'R1':{t:'Weekly update checklist',lead:'The three steps of every Goodwin weekly update, in order. Open this from the Update checklist button any time.',blocks:[
 {h:'Step 1 · Status what happened',list:window.COURSE.checklist.step1},
 {h:'Step 2 · Elective revisions',list:['Create a scenario named UMW##.1 before any change','Make recovery, logic or duration changes in the scenario','Compare the scenario to the current schedule','Agree the change, then make it in the current schedule','Note every change in a discussion or the narrative']},
 {h:'Step 3 · Close out',list:['Schedule and run the health check one more time','Save the weekly baseline (job number, data date, week number), category 80 - Internal Weekly Updates, type Current','Print RP01w for the owner and RP02w for subs','Send the narrative with the printout']},
 {h:'Decision questions',terms:[['Did it start?','Yes: actual start. No: leave blank and note why.'],['Did it finish?','Yes: actual finish. No: remaining duration or expected finish.'],['Is there a committed date more than a week out?','Use expected finish.'],['Does the plan need to change?','Yes: Step 2 in a scenario. No: Step 3.']]}
]},
'R2':{t:'Health check warnings and fixes',lead:'What the schedule health check and scheduling log flag, and how to fix each one.',blocks:[
 {cols:['Warning','What it means','Fix'],rows:[
  ['Open ends','Activity missing a predecessor or successor','Link it. Only the start and finish milestones stay open.'],
  ['Dangling start or finish','Only SS successor or only FF predecessor','Add a finish-to-start or a tie on the open end.'],
  ['Hard constraints','Mandatory dates override logic','Replace with logic or a soft constraint.'],
  ['Soft constraints','On or before / on or after dates','Keep only real limits and document them.'],
  ['Negative lags','Work planned out of sequence','Use FF or SS with a positive lag.'],
  ['Long durations','Activities too long to track','Break into activities or add tasks.'],
  ['Loops','Logic that circles back on itself','Remove one relationship in the loop.'],
  ['Relationship types','Share of finish-to-start links','Aim for 90% or more finish-to-start.'],
  ['Out-of-sequence progress','Work started before its predecessor finished','Check actuals, then adjust logic with an FF.'],
  ['Invalid progress','Actuals after the data date or remaining before it','Correct the actual dates.'],
  ['No resources','Construction activity with no crew','Assign resources in BL03w.']]}
]},
'R3':{t:'Goodwin naming standards',lead:'How Goodwin names things in OPC.',blocks:[
 {cols:['Item','Standard','Example'],rows:[
  ['Project ID','Job number, no decimals','Job number as issued'],
  ['Milestone IDs','Uppercase M prefix, at the top of the WBS','M…'],
  ['Permit IDs','P prefix','P…'],
  ['Activity IDs','Prefix plus numbers in increments, auto-numbered','Next ID filled by Insert'],
  ['Practice activity IDs','M, PC, SU and EX, matching the WBS element','SU110, EX100'],
  ['Resource IDs','Specific to general, with dots','LABF.STL.TRADE.LAB.GBC'],
  ['Activity names','Start with a verb','Install roof'],
  ['Workspace views','Ends in W','BL01w, UP01w, RP01w'],
  ['Project views','Ends in P','BL01P'],
  ['Personal views','Includes your initials','Your copy of a W view'],
  ['Weekly baseline','Job number-YYMMDD-W#, category 80, Current','400-261204-W5'],
  ['Scenarios','UMW##.#','UMW03.1'],
  ['Change management WBS','CM element; each change from the CMAR template','CM, then CM01'],
  ['Permission sets','GBC PS-PJ level release','GBC PS-PJ L2 R26.02']]},
 {h:'Standard views',terms:[['BL01w','Baseline development'],['BL02w','Early and late dates'],['BL03w','Baseline development with resourcing'],['UP01w','Schedule input'],['UP02w','Resource input'],['RP01w','Owner printout'],['RP02w','Subcontractor printout, float hidden'],['CM01w','Comparison to original baseline'],['CM02w','Comparison to current baseline']]}
]},
'R4':{t:'Glossary',lead:'Terms used in this course.',blocks:[
 {terms:[
  ['Activity','A unit of work with a duration, dates and logic.'],
  ['Actual start / finish','The dates work really started or finished. Always before the data date.'],
  ['Baseline','A saved snapshot of the schedule for comparison.'],
  ['Calendar','Defines working time. Durations are stored in hours.'],
  ['Constraint','A date that limits when an activity can start or finish.'],
  ['Critical path','The longest path of logic driving the finish date.'],
  ['Data date','The point between what has happened and what is planned.'],
  ['Duration type','Which of duration, units and units per time holds when another changes.'],
  ['Free float','Time an activity can slip before its next activity moves.'],
  ['Health check','OPC\'s scored audit of schedule quality.'],
  ['Lag','Waiting time on a relationship.'],
  ['Level of effort','An activity whose dates follow its relationships, like PM and admin.'],
  ['Look-ahead','The near-term window of work printed for the field.'],
  ['Remaining duration','Working time left after the data date.'],
  ['Resource','A person, crew or machine assigned to work.'],
  ['Scenario','A copy of the schedule for trying changes.'],
  ['Total float','Time an activity can slip before the project finish moves.'],
  ['WBS','Work breakdown structure, the outline every activity sits in.'],
  ['Workspace','The level above projects that holds shared standards.']]}
]}
};
window.COURSE.refOrder=['R1','R2','R3','R4'];
