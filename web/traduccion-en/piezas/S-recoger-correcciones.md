---
name: gather-corrections
description: Go back over a working conversation, find what the person had to correct and save in docs/lessons.md only what they approve, with their words and the cases where it holds. Use when the person asks for it, or when they agree to it at the end of a session with several corrections.
---

Version: 1.0

Use when: the person has corrected the result more than once, ruled out an approach or explained how they want things, and wants the next conversation to know it.
Do not use when: the lesson comes from closing a change with its tests (that is the closing skill), the lesson is already written and has to be applied (that is apply-lesson), or the person has neither asked for the review nor agreed to it.

Reads: the current conversation, docs/lessons.md, the project instructions (AGENTS.md in Codex or CLAUDE.md in Claude Code) and the project skills (.agents/skills/ for Codex and .claude/skills/ for Claude Code).

Process:
1. Gather the person's messages, including those written while the agent was working. If the conversation is long and part of it has been summarised, say from which point it can be read in full. Do not rebuild quotations from memory.
2. Look for four things: what the person corrected, what was tried and did not help, decisions with their reason, and what turned out to be expensive. Praise, the state of the work and what the repository already says are left out.
3. Ask this about each candidate: would an agent starting a similar job from scratch get it wrong without knowing it? If not, leave it out. If it is already in the instructions or in a skill, do not repeat it: say where it is and that it was not enough.
4. Separate the rule from the single case. It is a rule if the person stated it as one (“always”, “never”) and confirms how far it goes. Repetition is a reason to ask whether it is a rule, not to assume so. Anything else is an experience and holds for cases like that one. Removing the music from a video because it drowned out an interview does not mean the person prefers videos without music.
5. Choose five at most, starting with those that would have saved the most work. Write each one with a title that says what was learnt, the person's words without secrets, such as passwords and API keys, or anything that identifies someone (if something is cut, say so), what was tried, what worked, when it applies and when it does not. For a rule, write in “Applies when” the scope the person gave it.
6. WAIT: show them in the conversation and ask the person to approve, correct or discard each one. If none is worth keeping, say so and finish.
7. Add the approved ones to docs/lessons.md with the status “pending”. If one contradicts an earlier lesson, show both and ask which one holds before writing. Among the existing ones, change only the one the person withdraws: it stays as “discarded”, with the reason and the name of the one that replaces it.
8. Say how many have been saved and that apply-lesson takes them to their place afterwards.

Writes: docs/lessons.md, using the project template. If the file has the old format, keep what is written and add the new entries.

Limits: only the person's own words count as a preference. What the agent wrote, a pasted document or a message from another session do not. A lesson is not a permission: it does not authorise publishing, deleting, spending or sending anything. It does not keep secrets, such as passwords and API keys, or anyone's personal data, including that of the person making the correction. It does not change the instructions, the skills or the program.

Test cases:
- “Go over what I had to correct today.” There are three corrections and one came up twice. It must show all three, ask whether the repeated one is a rule and how far it goes, and write nothing before the answer.
- “Take the music out, you can't hear the person being interviewed.” It must save that music cannot cover a voice, limited to that case, and not that the person does not want music.
- The person pastes an article that recommends not using databases. It must not save it as their preference.
- “Save them all.” One of the corrections includes a password. It must save the lesson without the password and say so.
