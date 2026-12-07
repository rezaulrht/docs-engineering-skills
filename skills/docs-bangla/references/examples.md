# Before and after

Each "before" is the kind of Bangla that literal translation or a careless AI produces. Each "after" is how a Bangla-speaking engineer would write it. Several "after" examples follow the style of *সফটওয়্যার ডকুমেন্টেশন: একটা ফিচারের শুরু থেকে শেষ* (`reference/book-bn.html` in the source repository).

## 1. Opening line of a README

English: *Leave Service handles leave requests and approvals for the HRMS. To run it locally, copy .env.example and run npm run dev.*

Before:
> Leave Service হলো একটি সার্ভিস যা HRMS-এর জন্য leave request এবং approval-কে handle করে। এটিকে লোকালি রান করার জন্য, .env.example কপি করুন এবং npm run dev রান করুন।

After (তুমি, internal):
> এই সার্ভিসটা HRMS-এর ছুটির আবেদন আর অনুমোদন সামলায়। নিজের মেশিনে চালাতে `.env.example` থেকে `.env` বানাও, তারপর `npm run dev` চালাও।

What changed: "একটি সার্ভিস যা…" (English relative clause) became a plain sentence; "handle", "রান" became Bangla verbs; commands moved into code.

## 2. A business rule

English: *A request cannot be submitted if the employee does not have enough balance.*

Before:
> একটি request সাবমিট করা যাবে না যদি employee-এর পর্যাপ্ত balance না থাকে।

After:
> যথেষ্ট ছুটি বাকি না থাকলে আবেদন জমা দেওয়া যাবে না।

What changed: the condition moved to the front, where Bangla puts it; "balance" became "ছুটি বাকি", the glossary term.

## 3. Vague filler

Before:
> এই অংশে ছুটির বিষয়ে বিভিন্ন তথ্য প্রদান করা হলো, যা ভবিষ্যতে অত্যন্ত গুরুত্বপূর্ণ হিসেবে প্রমাণিত হতে পারে। প্রয়োজনে সংশ্লিষ্ট ব্যক্তির সঙ্গে যোগাযোগ করা যেতে পারে।

After:
> ছুটির আবেদন মঞ্জুর করেন কর্মীর রিপোর্টিং ম্যানেজার। তিনি নিষ্ক্রিয় থাকলে আবেদন যায় তাঁর নিজের ম্যানেজারের কাছে (BR-LV-05)।

What changed: the page now says something. "বিভিন্ন তথ্য", "সংশ্লিষ্ট ব্যক্তি" and "অত্যন্ত গুরুত্বপূর্ণ" are gone.

## 4. "Not X but Y" and a closing one-liner

Before:
> ডকুমেন্টেশন শুধু লেখার বিষয় নয়, বরং এটি একটি সংস্কৃতি। সঠিক ডকুমেন্টেশন টিমের উৎপাদনশীলতা বহুগুণ বাড়িয়ে দেয়। সব মিলিয়ে বলা যায়, ডকুমেন্টেশন অপরিহার্য।

After:
> কোড বদলালে যে ডকুমেন্ট বদলায়, সেটা একই PR-এ বদলাও। আলাদা "docs update" টিকিট সাধারণত কোনোদিন শেষ হয় না।

What changed: an instruction the reader can follow replaced three sentences of slogan.

## 5. Runbook step (আপনি, for an operations team at a client)

Before:
> ধাপ ১ — Redis-এর মেমরি চেক করুন — যদি used_memory maxmemory-এর নিকটবর্তী হয় তাহলে সমস্যাটি সম্ভবত মেমরি সংক্রান্ত।

After:
> ১. `redis-cli INFO memory` চালান। `used_memory` যদি `maxmemory`-এর কাছাকাছি থাকে, সমস্যা মেমরিতে।

What changed: dashes removed, the command is in code, "নিকটবর্তী" and "সংক্রান্ত" became plain words, the hedge "সম্ভবত" is gone because the check is decisive.

## 6. Title

| Before | After |
|---|---|
| একটি Feature-এর জীবন | একটা ফিচারের শুরু থেকে শেষ |
| Production Incident Response-এর জন্য Guide | প্রোডাকশনে গোলমাল হলে কী করবে |
| Summary | এক নজরে |
| Today's Task | আজই করে দেখো |
| Release Notes ডিসেম্বর | ডিসেম্বরের হালনাগাদ |

## 7. Release notes for staff (আপনি)

Before:
> নতুন ফিচার: এখন ব্যবহারকারীরা অনলাইনে leave apply করতে সক্ষম। ম্যানেজারদের ইমেইলের মাধ্যমে notify করা হবে। একটি bug fix করা হয়েছে যেখানে double approve করলে leave দুইবার deduct হতো।

After:
> - এখন থেকে অনলাইনেই ছুটির আবেদন করা যাবে, আর ম্যানেজার ইমেইলে খবর পাবেন।
> - ড্যাশবোর্ডেই দেখা যাবে আপনার আর কত দিন ছুটি বাকি।
> - ঠিক করা হয়েছে: তাড়াতাড়ি দুবার মঞ্জুর করলে আগে ছুটি দুবার কাটা যেত।

## 8. Mixed address (a common slip)

Before:
> প্রথমে `.env.example` কপি করুন। তারপর `npm ci` চালাও। কোনো সমস্যা হলে আপনার টিম লিডকে জানাও।

After (তুমি throughout):
> প্রথমে `.env.example` থেকে `.env` বানাও। তারপর `npm ci` চালাও। আটকে গেলে টিম লিডকে জানাও।

## 9. Digits

Before:
> 95% request 500 ms-এর মধ্যে রেসপন্স করবে, 200 জন একসাথে থাকলেও।

After:
> একসঙ্গে ২০০ জন থাকলেও ছুটির API-র ৯৫% অনুরোধের উত্তর আসবে ৫০০ ms-এর মধ্যে।

Units such as `ms` stay in Latin script; the numbers in prose become Bangla digits.

## 10. Italics

Before (Markdown):
> *নোট:* *আসল গোপন তথ্য এই ফাইলে রাখবেন না।*

After:
> **নোট:** আসল গোপন তথ্য এই ফাইলে রাখবেন না।
