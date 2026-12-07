# Apple Device Support Training Academy

Open [the Academy](https://thenewpru.github.io/apple-training-academy/) in Safari. Version 2 follows Apple's English OS 27 Device Support course. The Curriculum tab maps Apple's technical objectives to lessons, original practice and official sources. The References tab includes guided reading paths, source-to-source navigation, link verification status and a downloadable link audit.

The website runs directly on GitHub Pages. It uses plain HTML, CSS and JavaScript and does not need an account or a build service. To run it locally, start a static server in the repository root with `python3 -m http.server` and open its local address.

## Course maintenance

- `v2/curriculum.js` contains modules, objectives, worked examples and guide notes.
- `v2/practice.js` contains activities, grading keys and feedback. A staged support ticket records each decision before revealing the next piece of evidence.
- `v2/readings.js` contains the source graph. Apple course readings, supporting topics and more advanced references can be studied separately.
- `v2/source-audit.json.gz` records source identities and dispositions for links found in the scoped article bodies, including unresolved sources.
- `v2/academy.js` and `v2/academy.css` render the interface and handle local study records.

The 13 original activity IDs are the strings 0 through 12. Keep all existing activity and reading IDs stable as the course evolves. The app reads the original `academy-v1` storage record and saves Version 2 study data separately under `academy-v2`. Both backup formats can be imported from Progress. A Safari profile and a standalone Home Screen web app may use separate storage. Export and import a backup when moving between them.

This is independent practice material. Apple publishes the course objectives and maintains the source documentation.
