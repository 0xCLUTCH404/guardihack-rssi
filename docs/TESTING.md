# Manual regression checklist

Run against a local static server (`python -m http.server 8000`) and the deployed Pages site. Record browser, date, and commit SHA. These are test instructions, not verified results.

- [ ] Start each of the three scenarios and verify four decisions are presented.
- [ ] Check the timer against the documented 90, 60 and 40 second limits.
- [ ] Verify choices update indicators and show explanations.
- [ ] Finish a scenario and check the summary and export.
- [ ] Reload and verify local progress behavior.
- [ ] Test keyboard navigation and a narrow mobile viewport.
- [ ] Check browser console for unexpected errors.
- [ ] Verify no real credentials or personal data are needed.

Report failures with reproduction steps, expected and actual behavior, and sanitized screenshots. Do not include real incident data.
