### 1. Daily Sync & Inspection

- **`git status`** – Shows modified, staged, deleted, and untracked files in your working folder.
- **`git pull origin main`** – Fetches and merges the latest changes from the remote `main` branch into your local branch (always run this before starting work).
- **`git diff`** – Displays line-by-line unstaged changes you made to test files before committing.
- **`git log --oneline -n 5`** – Lists the last 5 commits cleanly so you can check recent history.

### 2. Saving & Pushing Tests

- **`git add <file>`** – Stages a specific file (e.g., `git add tests/homepagetest.spec.ts`) for the next commit.
- **`git add .`** – Stages all modified, new, and deleted files in the repository.
- **`git commit -m "message"`** – Saves your staged changes locally with a clear summary message.
- **`git push origin main`** – Uploads your local commits to the remote GitHub repository.

### 3. Branching (Working on New Test Suites)

- **`git branch`** – Lists all local branches and highlights the one you are currently on.
- **`git checkout -b <branch-name>`** _(or `git switch -c <branch-name>`)_ – Creates a new branch and switches to it (e.g., `feature/login-tests`).
- **`git checkout <branch-name>`** _(or `git switch <branch-name>`)_ – Switches to an existing branch.
- **`git merge <branch-name>`** – Merges another branch's commits into your currently active branch.

### 4. Undoing & Stashing

- **`git stash`** – Temporarily saves uncommitted changes so you can switch branches or pull updates on a clean working tree.
- **`git stash pop`** – Restores your most recently stashed changes and removes them from the stash list.
- **`git restore <file>`** – Discards unstaged changes in a file and reverts it to the last committed version.
- **`git restore --staged <file>`** – Unstages a file you accidentally added with `git add`, without deleting your edits.

### 5. Initial Setup

- **`git clone <repo-url>`** – Downloads a complete remote repository to your local machine.
- **`git remote -v`** – Displays the URLs of the remote repositories linked to your local project.
