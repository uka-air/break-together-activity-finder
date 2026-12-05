# Break Together · Activity finder

A small offline web app for a team to improve together.

## Get started

1. Clone the repository using its real URL from the coach. Do not copy a placeholder URL.
2. Open the cloned folder in your code editor.
3. Double-click `index.html` to open the app in your browser.
4. Open `mission.html` for the team brief and `test-log.html` for the test worksheet.
5. Save edits in your code editor, reload the browser and repeat the same test.

No packages, server, API key or account are needed to run the app. Git must be installed to clone. A private repository also requires access granted by the owner and your own GitHub sign-in.

## Before the lesson

Check that you can clone, open the app, edit a heading, save and see it after reloading. Undo the trial edit before class. Do not implement the mission before the team lesson.

The starter intentionally filters by time and group size but not yet by place. Connecting the place filter is the shared mission, not an accidental defect.

## The files

- `index.html`: page structure, labels and controls.
- `activities.js`: the activity data.
- `logic.js`: validation and matching rules.
- `ui.js`: events and rendering.
- `style.css`: layout and appearance.
- `mission.html`: the English student brief.
- `test-log.html`: predictions, before/after results, contributions and AI notes.

## Git in this lesson

The coach will share the real repository URL. Clone once; use that same folder throughout the lesson. A clone already has Git history, so do not run `git init` again.

```sh
git clone <repository-url-from-coach>
cd <cloned-folder>
git status
git log --oneline
```

Angle-bracket text is a placeholder. Replace it; do not type it literally.

Start a working branch with your own short alias (no spaces):

```sh
git switch -c practice/<your-alias>
```

After a small change that you understand and have tested:

```sh
git diff
git add logic.js
git commit -m "Filter activities by place"
```

Stage only the files you intentionally changed. If you changed a different file, use that filename. Use an accurate commit message for your actual change. Set up Git author information with the coach before class, using repository-local settings if appropriate. Do not use a teammate's sign-in.

Committing saves history on your machine. It does not upload your work. If the coach has granted write access and your sign-in is ready:

```sh
git push -u origin HEAD
```

This uploads your current working branch. Do not push directly to `main`. The coach will guide how the team combines changes. Pull requests and merging are optional follow-up skills, not prerequisites for this lesson.

If you cannot clone in class, use the matching student ZIP provided by the coach. Work in before/after copies, and practise the missing Git steps later.

## Work as one team

Everyone can clone to their own laptop. Work in a pair and a group of three, rotate the keyboard and explanation roles, and keep one clearly identified combined team version. Agree who edits each file before integrating. Do not overwrite each other's work or assume changes on one machine automatically appear on another.

The coach reference answer is deliberately not included.
