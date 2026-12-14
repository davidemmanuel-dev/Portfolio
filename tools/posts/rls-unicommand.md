---
title: Making it impossible for one student to see another's grades
date: 2026-12-14
summary: How UniCommand uses PostgreSQL row-level security and a signed, per-transaction student ID so even a bug in my code can't leak someone else's records.
project: unicommand
draft: false
---
UniCommand stores things students care about: grades, CGPA targets, study notes, deadlines. A leak wouldn't just be embarrassing. It would break the one promise a study tool has to keep.

The usual way to keep data private is to remember to filter every query by the signed-in user. That works until the day you forget once. I didn't want privacy to depend on me never making a mistake, so I moved the rule into the database itself.

## The database decides who sees what

PostgreSQL has a feature called **row-level security**. You attach a policy to a table, and the database applies it to every query, whatever the app asks for. Each student table in UniCommand has a policy like this:

```sql
CREATE POLICY student_owner ON academics_studymaterial
  FOR ALL TO PUBLIC
  USING (owner_id = (SELECT ucc_security.current_student()))
  WITH CHECK (owner_id = (SELECT ucc_security.current_student()));
```

`USING` controls what a query can read; `WITH CHECK` controls what it can write. So a student can't read another student's notes, and can't save a note into someone else's account either.

I also turn on `FORCE ROW LEVEL SECURITY`. Without it, the table's owner skips the policy. With it, the rule applies to everyone, including the account the app runs as.

## Who is "the current student"?

The policy needs to know which student is asking. At the start of each database transaction, the app tells PostgreSQL:

```sql
SELECT set_config('ucc.student_id', '<student id>', true),
       set_config('ucc.student_signature', '<proof>', true);
```

The `true` at the end means the setting only lasts for this one transaction.

The interesting part is the signature. A student ID on its own could be faked by any code that can run SQL. So the app signs a message containing the student's ID, the current transaction ID and the database connection's process ID. The database function `current_student()` checks that signature before it trusts the ID.

That means a signature only works in the transaction it was made for. If one ever leaked, it couldn't be reused in a later transaction or on another connection. There are tests that try exactly that, and they have to fail.

## A login that can't switch the rules off

Row-level security only helps if the app can't simply turn it off. So the live site connects with a restricted database login, not an admin account. It can read and write student data through the policies, and that's it. The app also checks which role it's running as before it does any work.

## What it costs

This isn't free:

- Every new student table needs its policy, written and tested.
- Every query has to run inside a transaction that knows which student is asking.
- Some admin jobs need their own carefully limited path.

I think it's worth it. The privacy rule now lives in one place, and a missing filter in a view is a bug, not a data leak. It's also why I'm comfortable shipping often: every release runs more than 1,000 automated tests, including the ones that try to break these rules.
