---
name: hub-ui
description: Build or review UI for The Hub following design.md. Use when creating or changing any page, component, form or style in this project.
---

# Hub UI

Read `design.md` in the project root first. It is the source of truth; if this file disagrees with it, follow `design.md`.

## Building
- Colours: deep blue `#263B7F`, periwinkle `#4F6ED4` (focus), blush `#F4B6AB` (3px line under white cards), near-black `#1B1818` (text). Coral is for small accents, never text.
- One deep-blue primary button per view, at least 48px high.
- Base text 18px, nothing under 15px. Sentence case.
- Headings and buttons in Filson Pro bold, body in Lato.
- Cards 10px corners, buttons 8px. No shadows or gradients.
- Every input has a visible label. Every control works by keyboard and shows a focus ring.
- Buttons start with a verb. Use plain, short sentences.

## Before you finish
Check what you changed and report each as pass, fail or not tested:
1. Keyboard only: every control is reachable.
2. 400% zoom at 1280px: no horizontal scrolling.
3. Tap targets are at least 44px.
4. Text contrast is above 7:1.
5. Nothing depends on hover.
6. Clicking a save or submit button 5 times quickly sends only one request.
7. Pointer slip: press a button, drag outside and release; nothing happens.
8. Screen reader and switch access: every interactive element has an explicit accessible label.
