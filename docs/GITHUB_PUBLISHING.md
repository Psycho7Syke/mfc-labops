# Publishing MFC LabOps to GitHub

The prepared project archive intentionally excludes the local `.git` directory. This lets you create a clean GitHub repository without accidentally publishing local Git metadata.

## 1. Create the GitHub repository

1. Sign in to GitHub and choose **New repository**.
2. Name it `mfc-labops`.
3. Add a short description: `A React dashboard for managing and visualizing microbial fuel cell experiments.`
4. Choose Public if you want recruiters to view it.
5. Do not initialize it with a README, `.gitignore`, or license because these files are already included in this project.

## 2. Push the project

Open a terminal in the extracted `mfc-labops` project folder and run:

```bash
git init
git add .
git status
git commit -m "Initial commit: MFC LabOps dashboard"
git branch -M main
git remote add origin https://github.com/<your-username>/mfc-labops.git
git push -u origin main
```

Replace `<your-username>` with your GitHub username. Review `git status` before committing and confirm that `.env`, `node_modules`, `dist`, and personal files are not staged.

## 3. Verify the repository

After pushing:

- Open the repository page and confirm that `README.md` renders correctly.
- Check that `src/`, `docs/`, `package.json`, and `package-lock.json` are present.
- Wait for the GitHub Actions workflow under **Actions** to finish.
- Add genuine screenshots to `docs/screenshots/` and update the Screenshots section in `README.md`.

## 4. Keep it up to date

For later changes:

```bash
git add .
git commit -m "Describe the change"
git push
```
