# E-Excuses Platform - Vercel Deployment Guide

## Prerequisites
- A Vercel account (sign up at https://vercel.com)
- Git installed on your computer
- Your E-Excuses project code

## Deployment Options

### Option 1: Deploy via Vercel CLI (Recommended)

1. **Install Vercel CLI globally**
   ```bash
   npm install -g vercel
   ```

2. **Navigate to your project directory**
   ```bash
   cd /workspace/app/frontend
   ```

3. **Login to Vercel**
   ```bash
   vercel login
   ```
   Follow the prompts to authenticate with your Vercel account.

4. **Deploy your application**
   ```bash
   vercel
   ```
   
   The CLI will ask you several questions:
   - Set up and deploy? → Yes
   - Which scope? → Select your account
   - Link to existing project? → No
   - What's your project's name? → e-excuses (or your preferred name)
   - In which directory is your code located? → ./
   - Want to override settings? → No

5. **Deploy to production**
   ```bash
   vercel --prod
   ```

### Option 2: Deploy via Vercel Dashboard (GitHub Integration)

1. **Push your code to GitHub**
   - Create a new repository on GitHub
   - Initialize git in your project:
     ```bash
     git init
     git add .
     git commit -m "Initial commit - E-Excuses MVP"
     git branch -M main
     git remote add origin YOUR_GITHUB_REPO_URL
     git push -u origin main
     ```

2. **Connect to Vercel**
   - Go to https://vercel.com/dashboard
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will auto-detect the Vite framework

3. **Configure Build Settings** (should be auto-detected)
   - Framework Preset: Vite
   - Build Command: `pnpm run build`
   - Output Directory: `dist`
   - Install Command: `pnpm install`

4. **Deploy**
   - Click "Deploy"
   - Wait for the build to complete
   - Your site will be live at a Vercel URL (e.g., `e-excuses.vercel.app`)

### Option 3: Deploy via Vercel Dashboard (Direct Upload)

1. **Build your project locally**
   ```bash
   pnpm run build
   ```

2. **Go to Vercel Dashboard**
   - Visit https://vercel.com/dashboard
   - Click "Add New Project"
   - Select "Deploy from a folder"

3. **Upload the dist folder**
   - Drag and drop your `dist` folder
   - Or click to browse and select the `dist` folder

4. **Configure and Deploy**
   - Set project name
   - Click "Deploy"

## Post-Deployment

### Custom Domain (Optional)
1. Go to your project settings in Vercel
2. Navigate to "Domains"
3. Add your custom domain
4. Follow DNS configuration instructions

### Environment Variables (If Needed in Future)
1. Go to project settings
2. Navigate to "Environment Variables"
3. Add any required variables

## Vercel Configuration

The project includes a `vercel.json` file with the following configuration:
- **Framework**: Vite
- **Build Command**: `pnpm run build`
- **Output Directory**: `dist`
- **Install Command**: `pnpm install`
- **Rewrites**: Configured for SPA routing (all routes redirect to index.html)

## Continuous Deployment

If you connected via GitHub:
- Every push to the `main` branch will trigger a new deployment
- Pull requests will create preview deployments
- You can view deployment logs in the Vercel dashboard

## Troubleshooting

### Build Fails
- Check that all dependencies are in `package.json`
- Ensure `pnpm-lock.yaml` is committed
- Review build logs in Vercel dashboard

### 404 Errors on Routes
- The `vercel.json` configuration handles SPA routing
- Ensure the rewrite rules are properly configured

### Slow Build Times
- Vercel caches dependencies automatically
- First build may take longer

## Support Resources
- Vercel Documentation: https://vercel.com/docs
- Vercel Support: https://vercel.com/support
- Community: https://github.com/vercel/vercel/discussions

## Your E-Excuses Platform Features
✅ HIPAA-compliant (no diagnosis fields)
✅ School selection workflow
✅ Student profile viewing
✅ Optional notes section
✅ View/Print functionality
✅ Return to home navigation
✅ Secure digital signatures
✅ Audit trail tracking

## Production Checklist
- [ ] Test all portal functionalities
- [ ] Verify school selection workflow
- [ ] Test student search and profile viewing
- [ ] Check excuse creation and submission
- [ ] Test print functionality
- [ ] Verify responsive design on mobile
- [ ] Check all navigation links
- [ ] Review security indicators
- [ ] Test audit trail display

---

**Need Help?** Contact Vercel support or refer to their comprehensive documentation.

**Project Status**: Ready for production deployment! 🚀