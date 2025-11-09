# Deployment Guide - Raleigh Roofers

This guide explains how to deploy the Raleigh Roofers website to production.

## Option 1: Deploy to Vercel (Recommended)

Vercel is the official Next.js hosting platform and provides the best experience for Next.js applications.

### Prerequisites
- GitHub account
- Vercel account (free tier available)

### Steps

1. **Push to GitHub**
   ```bash
   # Initialize git (if not already done)
   git init
   git add .
   git commit -m "Initial commit"
   
   # Create a new repository on GitHub
   # Then push:
   git remote add origin https://github.com/yourusername/raleigh-roofers.git
   git branch -M main
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings
   - Click "Deploy"

3. **Configure Custom Domain**
   - In Vercel dashboard, go to Settings → Domains
   - Add your custom domain (e.g., raleigh-roofers.com)
   - Follow DNS configuration instructions

### Environment Variables (if needed)
In Vercel dashboard:
- Settings → Environment Variables
- Add any required variables (currently none needed)

## Option 2: Deploy to Netlify

### Steps

1. **Push to GitHub** (same as above)

2. **Connect to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Click "New site from Git"
   - Select GitHub and authorize
   - Choose your repository
   - Build settings:
     - Build command: `npm run build`
     - Publish directory: `.next`
   - Click "Deploy site"

3. **Configure Custom Domain**
   - Domain settings → Add custom domain
   - Update DNS records as instructed

## Option 3: Deploy to AWS Amplify

### Steps

1. **Push to GitHub** (same as above)

2. **Connect to AWS Amplify**
   - Go to [AWS Amplify Console](https://console.aws.amazon.com/amplify)
   - Click "New app" → "Host web app"
   - Select GitHub and authorize
   - Choose repository and branch
   - Accept build settings (auto-detected for Next.js)
   - Click "Save and deploy"

## Option 4: Self-Hosted (DigitalOcean, Heroku, etc.)

### DigitalOcean App Platform

1. **Push to GitHub**

2. **Create App on DigitalOcean**
   - Go to DigitalOcean App Platform
   - Click "Create App"
   - Select GitHub and authorize
   - Choose repository
   - Configure:
     - Build command: `npm run build`
     - Run command: `npm start`
   - Click "Create Resources"

### Heroku

1. **Install Heroku CLI**
   ```bash
   npm install -g heroku
   heroku login
   ```

2. **Create Heroku App**
   ```bash
   heroku create raleigh-roofers
   git push heroku main
   ```

## Post-Deployment Checklist

After deploying, verify:

- [ ] Site loads without errors
- [ ] All images display correctly
- [ ] Navigation links work
- [ ] CTAs are clickable
- [ ] Mobile responsive design works
- [ ] Contact links (phone, email) function
- [ ] SEO metadata is present (check page source)
- [ ] No console errors (F12 → Console)
- [ ] Page loads quickly (Lighthouse score > 80)

## Custom Domain Setup

### Update DNS Records

For your domain registrar (GoDaddy, Namecheap, etc.):

1. **For Vercel:**
   - Add CNAME record pointing to Vercel's domain
   - Follow Vercel's DNS instructions

2. **For Netlify:**
   - Add CNAME record pointing to Netlify's domain
   - Follow Netlify's DNS instructions

3. **For AWS Amplify:**
   - Add CNAME or A record as instructed
   - Follow AWS instructions

## SSL/HTTPS

All major hosting platforms provide free SSL certificates:
- **Vercel**: Automatic
- **Netlify**: Automatic
- **AWS Amplify**: Automatic
- **DigitalOcean**: Automatic
- **Heroku**: Automatic (with custom domain)

## Monitoring & Analytics

### Add Google Analytics

1. Create Google Analytics account
2. Get your Measurement ID (G-XXXXXXXXXX)
3. Add to `app/layout.tsx`:

```tsx
<script async src={`https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX`} />
<script
  dangerouslySetInnerHTML={{
    __html: `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-XXXXXXXXXX');
    `,
  }}
/>
```

### Add Vercel Analytics (if using Vercel)

```bash
npm install @vercel/analytics @vercel/web-vitals
```

Then in `app/layout.tsx`:

```tsx
import { Analytics } from '@vercel/analytics/react'

export default function RootLayout() {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
```

## Maintenance

### Regular Updates

```bash
# Check for updates
npm outdated

# Update dependencies
npm update

# Update to latest versions (be careful)
npm install next@latest react@latest
```

### Backup

- Keep your GitHub repository as backup
- Regularly commit changes
- Use GitHub's branch protection rules

## Troubleshooting

### Build Fails
- Check build logs in hosting platform
- Verify all dependencies are installed: `npm install`
- Check for TypeScript errors: `npm run build`

### Site Not Loading
- Check hosting platform status
- Verify DNS records are correct
- Clear browser cache (Ctrl+Shift+Delete)
- Check browser console for errors (F12)

### Images Not Loading
- Verify images are in `/public/images/`
- Check image paths in code
- Ensure images are optimized (< 5MB)

### Slow Performance
- Run Lighthouse audit (F12 → Lighthouse)
- Optimize images further
- Enable caching headers
- Consider CDN for static assets

## Support

For deployment issues:
- Vercel: [vercel.com/support](https://vercel.com/support)
- Netlify: [netlify.com/support](https://netlify.com/support)
- AWS: [aws.amazon.com/support](https://aws.amazon.com/support)

---

**Questions?** Contact: raleighroofers@gmail.com
