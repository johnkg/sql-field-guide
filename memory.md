# SQL Server Field Guide — Change Memory

Running log of changes, grouped by area. Personal project: entries carry the published
artifact version instead of a Jira ticket.

---

## Core lessons
- Foundations, speed playbook, patterns, sargability, triage, sniffing, spills, indexing, join strategies, page splits, temp tables, data types, transactions, deploys, dynamic SQL, batching, subtotals, tricks, features, five habits. (v1–v4)

## Locking and security
- Added locking and isolation, then security and permissions lessons. (v5)

## Backup and HA
- Added backup and recovery, then high availability lessons. (v6)

## Query Store and partitioning
- Added Query Store deep dive, then partitioning and archiving. (v7)

## Columnstore
- Added columnstore deep dive. (v8)

## Execution plans
- Added reading execution plans lesson. (v9)

## Statistics
- Added statistics deep dive. (v10)

## Indexing strategy
- Added indexing strategy deep dive (9 demos). (v11)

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

## Team practice
- Added testing T-SQL, SQL Agent jobs and code review checklist lessons. (v16)
- Added reading a new database, debugging a wrong result and T-SQL style guide lessons. (v19)
- Added schema changes without downtime (expand/contract, Sch-M lock queue) lesson. (v20)

## Performance and concurrency
- Added performance case studies and lost updates lessons. (v19)

## Case studies, challenges and glossary
- Added 3 case studies, 12 "Fix this query" challenges and a searchable glossary. (v18)
- Glossary now 149 terms; added table value constructor and derived table. (v19)
- Glossary now 157 terms; added 8 app-side and schema-change terms. (v20)

## App side
- Added SQL from app code, ORM traps (Entity Framework) and API and database contracts lessons. (v20)
