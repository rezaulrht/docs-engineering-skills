---
owner: Dev One
status: active
last_reviewed: 2026-12-08
lang: bn
translation_of: architecture.md
---

# আর্কিটেকচার

leave-app একটা Express API, পেছনে PostgreSQL। ছুটির সব নিয়ম আর হিসাব এখানেই থাকে। আবেদন জমা পড়লে অনুমোদনকারী ইমেইল পান, আর মঞ্জুর বা নামঞ্জুর হলে ইমেইল যায় কর্মীর কাছে।

```mermaid
flowchart LR
  client(["API client<br/>(frontend এই repo-তে নেই)"])
  subgraph app [leave-app]
    api["HTTP API<br/>Express"]
    svc["LeaveService<br/>নিয়ম আর ছুটির হিসাব"]
  end
  db[("PostgreSQL<br/>Prisma দিয়ে")]
  mail["SMTP server"]

  client -->|"bearer JWT"| api --> svc
  svc --> db
  svc -->|"SMTP, commit-এর পরে"| mail
```

ছবি: container view। ইমেইল যায় ডেটাবেজের transaction শেষ হওয়ার পরে, তবে একই অনুরোধের ভেতরেই। তাই SMTP server ধীর হলে প্রতিটা আবেদন আর সিদ্ধান্তও ধীর হয়ে যায়।

## কোন অংশ কী করে

| অংশ | টেক | দায়িত্ব | কোড |
|---|---|---|---|
| HTTP API | Express 4 | রাউটিং, auth, role যাচাই | `src/app.js`, `src/routes/`, `src/middleware/auth.js` |
| LeaveService | Node | সব ব্যবসায়িক নিয়ম (BR-LV-…), ছুটির হিসাবে যেকোনো বদল | `src/services/leaveService.js` |
| কর্মদিবস গোনা | Node | কোন কোন দিন ছুটি হিসেবে ধরা হবে | `src/lib/workingDays.js` |
| ইমেইল পাঠানো | Nodemailer | ইমেইল পাঠায়; `SMTP_HOST` না থাকলে শুধু log-এ লিখে রাখে | `src/services/notify.js` |
| ডেটাবেজ | PostgreSQL, Prisma 5 | কর্মী, ছুটির ধরন, ছুটির হিসাব, আবেদন | `prisma/schema.prisma` |

## ডেটা

ERD, আর schema নিজে যা বলতে পারে না, সেসব আছে [data.md](data.md)-তে।

## সিদ্ধান্ত

- [ADR-0001](adr/0001-reserve-days-on-submit.md): আবেদন জমার মুহূর্তেই ছুটির দিন আটকে রাখা
- [ADR-0002](adr/0002-status-guarded-decisions.md): সিদ্ধান্ত খাটে শুধু Pending আবেদনে, আর সেটা যাচাই হয় update-এর ভেতরেই
