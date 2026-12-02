# Ready for AI: Project Gantt Chart

An interactive project schedule for the YAAACE Ready for AI program. It is a static page with no build step and no dependencies.

## Files

| File | Contents |
|---|---|
| `index.html` | Page markup |
| `styles.css` | Styles, including light and dark themes |
| `app.js` | Schedule data and all behavior |

## Viewing it

Open `index.html` in a browser. The page loads its fonts from Google Fonts and falls back to a system font when offline.

## Features

- Filter tasks by owner (Project Director, AI Educator, YAAACE).
- Collapse and expand phases.
- Switch between a full-year view and a detailed view.
- Hover over a bar for its owner, dates and length.
- Drag a bar to move it, or drag either end to change its length. Arrow keys move a focused bar by one day, and Shift with an arrow key moves it by one week.
- A line marks the current date.

Date changes made by dragging are saved in the browser's local storage on that device only. "Reset dates" restores the schedule in `app.js`.

## Changing the schedule

Edit the `BASE` list at the top of `app.js`. Each phase is a name followed by its tasks, and each task has a name, its owners, a start date and an end date:

```js
["Kickoff, workplan and project calendar", [PD], "2027-01-04", "2027-01-22"],
```

A task with the same start and end date is drawn as a milestone. The chart covers November 30, 2026 to January 1, 2028; to change that range, edit `T0` and `T1` below the list.

## Publishing with GitHub Pages

1. Create a repository on GitHub and upload these files to its root.
2. In the repository, open Settings, then Pages.
3. Under "Build and deployment", choose "Deploy from a branch", select the `main` branch and the `/ (root)` folder, and save.
4. The page is published at `https://<username>.github.io/<repository>/` after a minute or two.

A page published from a public repository is visible to anyone with the link.
