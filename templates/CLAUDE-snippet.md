<!-- ui-motion-skills:start -->
## Design and motion guidelines

This project uses the ui-motion-skills plugin. For any UI, styling, animation or interaction work, including small changes, use the matching skill:

- **`visual-design`:** layout, type, colour, density, and the SaaS directions D1–D5.
- **`motion-design`:** when to animate, plus the duration and easing tokens and the M01–M18 spec.
- **`frontend-effects`:** implementation, dependencies, browser support and accessibility.

The rules that always apply:

- **Respect the existing app.** Extend its tokens, components and animation stack. Don't add a parallel design system or a new animation library without saying why.
- **Restraint.**
  - No animation without a job.
  - No unnecessary gradients, glassmorphism, extra cards or decoration.
  - Never trade usability for an effect.
- **Motion values come from the motion-design skill's tokens.** Every animation has a reduced-motion path. App UI stays within 120–420 ms, and exits are shorter than entrances.
- **Accessibility.**
  - Text contrast is at least 4.5:1.
  - Colour never carries meaning alone.
  - Every hover effect has a keyboard-focus equivalent.
  - Focus moves after route changes.
<!-- ui-motion-skills:end -->
