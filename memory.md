# SQL Server Field Guide — Change Memory

Running log of changes, grouped by area. Personal project: entries carry the published
artifact version instead of a Jira ticket.

---

## Core lessons
- Foundations, speed playbook, patterns, sargability, triage, sniffing, spills, indexing, join strategies, page splits, temp tables, data types, transactions, deploys, dynamic SQL, batching, subtotals, tricks, features, five habits. (v1–v4)

## Locking and security
- Added locking and isolation, then security and permissions lessons. (v5)
- Fixed TDE sample: CREATE MASTER KEY in master before CREATE CERTIFICATE. (v27)

## Backup and HA
- Added backup and recovery, then high availability lessons. (v6)

## Query Store and partitioning
- Added Query Store deep dive, then partitioning and archiving. (v7)
- Added upgrading SQL Server safely lesson (upgrade rehearsal, engine vs compat sorter). (v29)

## Columnstore
- Added columnstore deep dive. (v8)

## Execution plans
- Added reading execution plans lesson. (v9)
- Added plan control toolbox lesson (escalation ladder, forced plan ageing demo). (v30)

## Statistics
- Added statistics deep dive. (v10)

## Indexing strategy
- Added indexing strategy deep dive (9 demos). (v11)
- Fixed key limit: 32 key columns on 2016+ (16 before). (v27)

## Why-lines
- Added 97 "Why?" lines to tips across all sections; fixed 26 inaccurate statements. (v12)

## Project layout
- Split the single artifact page into index.html, style.css and script.js; removed build parts and version backups. (v12)

## Intermediate lessons
- Added NULL traps, constraints, window functions, CTEs/views/functions, dates and times, safe data fixes lessons. (v13)
- Added EXISTS/IN/JOIN, triggers, stored procedures, strings and collations, XML, JSON lessons. (v14)
- Added error handling, deadlocks, Extended Events and waits deep dives. (v15)
- Added set operators, data modelling and keys, change history, soft delete and retention lessons. (v18)
- Added VALUES as a table (table value constructor) lesson. (v19)

## Quizzes and cheat sheet
- Added a quiz to every topic plus a searchable, printable cheat sheet with score and TOC ticks. (v14)

## JOINs
- Broker table in the JOINs demo now shows the Active column used by the WHERE vs ON trap. (v15)

## NULL traps
- Added NULLIF section to NULL traps. (v17)
- Fixed IS [NOT] DISTINCT FROM: needs SQL Server 2022+ only, no compat level. (v22)
- Fixed leftover "compat level 160" comment in IS DISTINCT FROM sample. (v27)

## Team practice
- Added testing T-SQL, SQL Agent jobs and code review checklist lessons. (v16)
- Added reading a new database, debugging a wrong result and T-SQL style guide lessons. (v19)
- Added schema changes without downtime (expand/contract, Sch-M lock queue) lesson. (v20)

## Performance and concurrency
- Added performance case studies and lost updates lessons. (v19)
- Added cardinality estimation lesson (legacy vs new CE, estimate gauge). (v22)
- Added row goals and TOP lesson (car park search, row goal on/off plan demo). (v31)

## Case studies, challenges and glossary
- Added 3 case studies, 12 "Fix this query" challenges and a searchable glossary. (v18)
- Glossary now 149 terms; added table value constructor and derived table. (v19)
- Glossary now 157 terms; added 8 app-side and schema-change terms. (v20)
- Added Whodunit slow-database mysteries: 5 cases with clue cards, suspects and star scoring. (v21)
- Glossary now 163 terms; added outbox and cardinality terms. (v22)
- Whodunit now 8 cases; added month-end deadlock, tempdb contention and CE regression after upgrade. (v23)
- "Fix this query" now 24 challenges; added 12 from newer lessons (set operators to deploys). (v25)

## App side
- Added SQL from app code, ORM traps (Entity Framework) and API and database contracts lessons. (v20)
- Added outbox pattern lesson (crash simulator, two-worker READPAST race). (v22)

## Reference
- Added SQL Server timeline (2005–2025) with a "Can I use it?" version and compat checker. (v22)
- Fact-check sweep of 39 base sections + 11 early lessons; STRING_SPLIT tagged 2016+, STRING_AGG 2017+. (v27)

## Page-wide polish
- Added Mark as done progress, TOC progress bar, role learning paths and Print per lesson. (v23)
- Accessibility pass: skip link, focus rings, live regions, table scopes, contrast and heading fixes. (v23)
- Added "Where next:" cross-links at the end of 29 older lessons. (v23)
- Added whole-guide search in the TOC and export/import of all saved progress as JSON. (v26)

## Practise
- Added capstone project (8 milestones to build a small loan system end to end). (v24)
- Added flashcards with spaced review (496 cards from glossary and cheat sheet, Leitner boxes). (v24)
- Added interview practice (30 questions, timer, self-grades, weak-only mode). (v24)
- Interview practice now 50 questions; added 5-question mock interview with a scorecard. (v25)
- Added Speed lab: 10 slow-query scenarios, stackable fixes, animated gauges and stars. (v28)
