# Deploying to GitHub Pages

This guide will help you deploy your Brain's Light website to GitHub Pages for free hosting.

## Prerequisites

- A GitHub account (free)
- Git installed on your computer
- Your project files ready

## Step-by-Step Deployment

### 1. Create a GitHub Repository

1. Go to [GitHub.com](https://github.com) and sign in
2. Click the **+** icon in the top right corner
3. Select **New repository**
4. Name your repository (e.g., `brains-light` or `mental-health-app`)
5. Choose **Public** (required for free GitHub Pages)
6. **DO NOT** initialize with README, .gitignore, or license (since you already have files)
7. Click **Create repository**

### 2. Initialize Git and Push Your Code

Open your terminal/command prompt and navigate to your project directory, then run:

```bash
# Initialize git repository
git init

# Add all files
git add .

# Create your first commit
git commit -m "Initial commit: Brain's Light website"

# Add your GitHub repository as remote (replace YOUR_USERNAME and REPO_NAME)
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**Important:** Replace `YOUR_USERNAME` with your GitHub username and `REPO_NAME` with your repository name.

### 3. Enable GitHub Pages

1. Go to your repository on GitHub
2. Click on **Settings** (top menu)
3. Scroll down to **Pages** in the left sidebar
4. Under **Source**, select:
   - **Branch:** `main`
   - **Folder:** `/ (root)`
5. Click **Save**
6. GitHub will provide you with a URL like: `https://YOUR_USERNAME.github.io/REPO_NAME/`

### 4. Wait for Deployment

- GitHub Pages typically takes 1-2 minutes to deploy
- You'll see a green checkmark when it's ready
- Refresh the Pages settings page to see your live URL

### 5. Access Your Website

Your website will be live at:
```
https://YOUR_USERNAME.github.io/REPO_NAME/
```

For example:
```
https://johndoe.github.io/brains-light/
```

## Important Notes

### File Paths
Your current HTML files use relative paths (like `./assets/css/styles.css`), which work perfectly with GitHub Pages as long as your file structure remains the same.

### Custom Domain (Optional)
If you have a custom domain, you can add it in the GitHub Pages settings under "Custom domain".

### Updating Your Site
Whenever you make changes:

```bash
git add .
git commit -m "Description of changes"
git push
```

GitHub Pages will automatically rebuild your site (usually within 1-2 minutes).

## Troubleshooting

### 404 Error
- Make sure `index.html` is in the root directory
- Check that all file paths are relative (start with `./` or just the filename)
- Wait a few minutes after pushing - deployment takes time

### Styles/JavaScript Not Loading
- Verify file paths in your HTML files
- Check browser console for 404 errors
- Ensure all files were committed and pushed

### Site Not Updating
- Clear your browser cache
- Wait 2-3 minutes after pushing changes
- Check the GitHub Actions tab for deployment status

## Alternative: Deploy from a Branch

If you prefer to keep your main branch for development:

1. Create a `gh-pages` branch
2. Push your files to that branch
3. In Pages settings, select `gh-pages` as the source

## Quick Reference Commands

```bash
# Check git status
git status

# See what branch you're on
git branch

# View your remote repository
git remote -v

# Pull latest changes (if working from multiple locations)
git pull

# View commit history
git log --oneline
```

## Need Help?

- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [Git Basics](https://git-scm.com/book/en/v2/Getting-Started-Git-Basics)

---

**Your site is now live and shareable! 🎉**

