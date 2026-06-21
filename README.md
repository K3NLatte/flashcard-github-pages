# Study Flashcards

This is a small static flashcard web app for GitHub Pages.

Current subject buttons:

- BASICK ALGORITHM
- ADVANCED ALGORITHM
- BASIC PROGRAM

`ADVANCED ALGORITHM` currently includes Dynamic Programming, Graph, Minimum Spanning Tree, and Shortest Paths cards.

`BASIC PROGRAM` currently includes programming language rules, execution, expressions, types, memory model, subprograms, and exceptions. These cards include Japanese explanations, examples, and English short answers for oral review.

## Review mode

- Click `Review later` on a card to save it for another review.
- Click `Review only` to study only saved review cards in the current subject.
- Review selections are saved in the browser with `localStorage`.

## How to add cards

Add card objects to the `cards` array in `script.js`.

Use one of these `subject` values:

- `BASICK ALGORITHM`
- `ADVANCED ALGORITHM`
- `BASIC PROGRAM`

## How to publish

1. Put `index.html`, `styles.css`, and `script.js` in the root of a GitHub repository, or put them in a `docs/` folder.
2. Open the repository settings.
3. Enable GitHub Pages and choose the branch/folder that contains these files.

No build step is required.
