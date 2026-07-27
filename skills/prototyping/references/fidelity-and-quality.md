# Prototype Fidelity and Quality

## Source authority

Record the authority order in `docs/PROTOTYPE.md`. Prefer, in order:

1. The exact frame or screenshot named by the user.
2. Reusable components, tokens, and assets from the same design source.
3. Other supplied brand or product references.
4. Explicitly labelled inference.

Do not blend conflicting sources silently. Ask which one wins when the conflict
would materially change the result.

## Wireframe quality bar

- Make hierarchy, content grouping, navigation, and primary actions clear.
- Show the happy path and obvious empty, error, or disabled states needed to test
  the journey.
- Use restrained neutral tokens and simple components.
- Avoid invented branding, decorative animation, and high-fidelity polishing.
- Judge the result by comprehension and interaction, not visual finish.

## Design-matched quality bar

- Capture the reference at its matching viewport before comparing it with the
  implementation.
- Extract colour, type, spacing, radius, elevation, layout, and responsive rules
  into tokens and shared components.
- Use supplied assets rather than approximating them with emoji, text, or generic
  icons.
- Verify visible states, not only the first screen.
- Compare screenshots at the same dimensions and iterate on consequential visual
  differences before handoff.
- Report missing fonts, assets, responsive frames, hidden states, or inaccessible
  Figma context. These are fidelity limits, not details to invent silently.

Pixel accuracy is a target when the inputs permit it, not an unconditional claim.

## Exploratory high-fidelity quality bar

- Derive a deliberate visual direction from the brief and brand inputs.
- Include that direction in the approved rundown.
- Define tokens before styling components.
- Use a consistent type scale, spacing scale, palette, radius, and interaction
  language.
- Avoid generic AI defaults such as decorative gradients, glow, glass panels,
  arbitrary purple accents, oversized heroes, card grids for every content type,
  and motion without a state purpose.

## Accessibility boundary

Check labels, keyboard access, focus visibility, semantics, headings, alternative
text, and basic contrast. If a supplied design creates an accessibility conflict,
flag it. Do not silently change the visual authority or reproduce a serious issue
without warning.
