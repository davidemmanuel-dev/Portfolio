---
title: Why my AI assistant has to ask before it touches my data
date: 2026-12-14
summary: In Vero, my self-hosted assistant, reading is automatic but anything that changes data pauses for my approval. Here's how that works and why.
project: vero
draft: false
---
Vero is my personal AI assistant. It runs on my own server, keeps my notes and to-dos, searches my documents and can use the web. Giving an AI tools is what makes it useful. It's also what makes it risky: a model that misunderstands you, or reads a web page with hidden instructions in it, can do real damage.

So Vero follows one simple rule: **it can look, but it has to ask before it changes anything.**

## Reads run, writes wait

Every tool in Vero is labelled by what it can do. Safe tools, like the calculator, run straight away. Tools that change my saved data, like creating a note, pause the reply and show an approval card:

- what Vero wants to do, in plain words ("Create a note: Budget for December")
- why it's risky ("Changes your saved data")
- the exact input, if I want to see the details

Then I choose **Allow once**, **Deny** or **Always allow**. If I deny it, the model is told "The user denied this tool call." and has to carry on without it.

## "Always allow" is a rule I can see and remove

Clicking Always allow saves a rule, so I'm not asked about that tool again. Rules are listed in settings and I can delete them at any time. That keeps the convenience without making the decision invisible.

## Everything goes in the log

Every tool call is written to an audit log, whether it was allowed, denied or failed. If Vero ever does something odd, I can see exactly what it tried and when.

## The same idea everywhere

The approval step is one layer. The rest of Vero follows the same "don't trust, check" thinking:

- Web fetching is checked so the assistant can't be tricked into reaching private addresses on my own network.
- The shell tool runs in a sandbox and is off unless I switch it on.
- Accounts use argon2id password hashing, two-factor codes and CSRF protection.
- Long-term memory is only saved when I approve it.

## Does it get annoying?

A little, at first. Then the Always allow rules settle in for the tools I trust, and the cards only show up for things I actually want to think about.

It also works with any model. Vero runs Claude or local models through the same tool system, so the safety rules don't depend on which model is answering. And it's all covered by tests: more than 590 on the backend and 32 browser test suites that click through flows like approve, deny and remove a rule.
