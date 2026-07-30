# Fix a Prototype Issue

Use when the prototype misbehaves: a control does nothing, a screen looks wrong,
the build fails, or the user reports that something is broken.

Users describe symptoms, not causes. "Nothing happens when I click that" is a
starting point, not a diagnosis.

## 1. Reproduce before changing anything

- Ask which screen, which control, and what they expected instead.
- Open the prototype and trigger the problem yourself. If the report is visual,
  look at it at the viewport they used.
- If you cannot reproduce it, say so and ask for the missing detail. Do not fix
  a problem you have not seen.

Confirming a report costs less than rewriting the wrong thing.

## 2. Read the actual error

- Read the browser console, the terminal output, and any failing test in full,
  including the file and line.
- Read the whole message, not the first line. Prototype errors usually name the
  file and the value involved.
- Note what changed most recently. In a prototype, the cause is nearly always in
  the last batch.

## 3. Find where it actually breaks

Trace backwards from the symptom to the origin:

- Where does the wrong value or missing behaviour first appear?
- Is the handler attached, is the state updating, or is the render reading a
  different value than the one being set?
- Compare against a working example in the same prototype. A control that works
  three lines away is the fastest reference you have.

Fix the source. Patching the symptom in the screen when the state helper is
wrong will resurface in the next journey.

## 4. Stop rule

After two failed fix attempts, stop. Tell the user what you have ruled out, what
you still suspect, and what you need from them.

Silent churn is worse than a paused fix. A non-technical user cannot see that you
are guessing, and cannot judge when to stop you.

## 5. Confirm the fix

Re-run the exact journey the user reported, not just the tests. Confirm the
console is clean. Say what was actually wrong in plain language, so they know
whether it affects anything else they have seen.

Add a focused test when the cause was state or data logic. Skip it when the cause
was purely visual.

## Scope

A fix is a tweak when it restores intended behaviour. It becomes a batch when the
real cause is a missing screen, an unbuilt journey, an architectural gap, or a
design decision the user has not made yet. Say so and give a rundown rather than
quietly expanding the work.
