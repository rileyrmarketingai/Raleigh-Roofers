# Raleigh Roofers - High-Conversion Landing Page

A modern, high-dopamine landing page built for Raleigh Roofers LLC, a professional roofing contractor in Raleigh, NC.

## 🎯 Project Overview

This website was designed to address key conversion challenges:
- **Mobile Experience**: Simplified navigation and prominent CTAs for mobile users
- **Trust Signals**: A+ BBB rating and 4.8★ reviews displayed prominently above the fold
- **Clear Call-to-Action**: Single primary CTA ("Get Free Estimate") with secondary phone call option
- **Emergency Focus**: 24/7 emergency response highlighted throughout
- **Conversion Psychology**: Social proof, trust badges, customer testimonials, and clear value propositions

## 🚀 Key Features

### Design & UX
- **Apple Minimalist Style**: Clean, professional, trust-focused design
- **Navy Blue + Gold Palette**: Premium, trustworthy color scheme
- **Fully Responsive**: Optimized for mobile, tablet, and desktop
- **Smooth Interactions**: Subtle hover effects and transitions
- **Custom Logo & Hero Background**: Professional branded assets

### Sections
1. **Navigation**: Fixed header with smooth scrolling to sections
2. **Hero Section**: Compelling headline with trust badges and dual CTAs
3. **Services**: 6 key services with icons and descriptions
4. **Why Us**: Detailed benefits with checkmarks and supporting image
5. **Process**: 3-step simple process visualization
6. **Reviews**: 4.8★ rating with 3 featured customer testimonials
7. **Contact**: Clear call-to-action with multiple contact options
8. **Footer**: Navigation links and contact information

### Conversion Optimizations
- ✅ A+ BBB rating and 4.8★ reviews visible above fold
- ✅ 24/7 emergency response prominently featured
- ✅ Single primary CTA ("Get Free Estimate") with secondary phone option
- ✅ Trust badges (A+ BBB, 24/7 Emergency, 50-Year Warranty)
- ✅ Customer testimonials with real names and quotes
- ✅ Clear value propositions for each service
- ✅ Mobile-optimized navigation (hamburger menu)
- ✅ SEO-optimized metadata and structured data

## 🛠️ Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Components**: shadcn/ui
- **Icons**: Lucide React
- **Images**: Next.js Image Optimization

## 📁 Project Structure

```
raleigh-roofers/
├── app/
│   ├── layout.tsx          # Root layout with SEO metadata
│   ├── page.tsx            # Main landing page
│   ├── globals.css         # Global styles
│   └── favicon.ico
├── components/
│   └── ui/                 # shadcn/ui components
├── public/
│   └── images/
│       ├── logo.png        # Custom logo
│       └── hero-bg.png     # Hero background
├── lib/
│   └── utils.ts
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── README.md
```

## 🎨 Design Highlights

### Color Palette
- **Primary**: Navy Blue (#1e3a8a)
- **Accent**: Amber/Gold (#f59e0b)
- **Background**: White (#ffffff)
- **Text**: Slate Gray (#334155)

### Typography
- **Headings**: Bold, large (48-64px), tracking-tight
- **Body**: 16-18px, line-height 1.6
- **Ample spacing**: Generous padding and margins

### Visual Elements
- Custom shield + roof peak logo (navy + gold gradient)
- Abstract gradient hero background (navy, gold, white waves)
- Trust badges with icons
- Customer testimonial cards
- Service cards with emoji icons

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ (or Bun)
- npm or bun package manager

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/raleigh-roofers.git
cd raleigh-roofers

# Install dependencies
npm install
# or
bun install

# Run development server
npm run dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 📊 SEO & Metadata

The site includes:
- ✅ Optimized title tags and meta descriptions
- ✅ Open Graph tags for social sharing
- ✅ Twitter Card metadata
- ✅ Structured data (JSON-LD) for local business
- ✅ Semantic HTML with proper heading hierarchy
- ✅ Alt text on all images
- ✅ Mobile-friendly viewport configuration

## 🔧 Customization

### Update Contact Information
Edit `app/page.tsx` and update:
- Phone number: `+19195551234`
- Email: `raleighroofers@gmail.com`
- Address: `8805 Ashdown Court, Raleigh, NC 27613`

### Modify Colors
Edit `tailwind.config.ts` to customize the color palette.

### Update Content
All text content is in `app/page.tsx`. Search and replace:
- Service descriptions
- Customer testimonials
- Process steps
- Trust badges

### Replace Images
Place new images in `public/images/`:
- `logo.png` - Company logo (1:1 aspect ratio)
- `hero-bg.png` - Hero background (16:9 landscape)

## 📱 Responsive Design

The site is fully responsive with breakpoints:
- **Mobile**: < 640px (sm)
- **Tablet**: 640px - 1024px (md, lg)
- **Desktop**: > 1024px (xl)

Mobile-specific features:
- Hamburger menu navigation
- Stacked layout for services and reviews
- Touch-friendly button sizes (44x44px minimum)
- Optimized image sizes

## ⚡ Performance

- Next.js Image Optimization for fast loading
- Tailwind CSS for minimal CSS bundle
- Smooth scrolling with native browser behavior
- Lazy loading for images below fold

## 🔐 Security

- No sensitive data in client-side code
- Environment variables for API keys (if needed)
- HTTPS recommended for production
- Content Security Policy headers recommended

## 📈 Conversion Metrics to Track

Recommended analytics to implement:
- Page views and bounce rate
- Click-through rate on CTAs
- Form submissions (if contact form added)
- Phone call tracking
- Time on page by section
- Mobile vs desktop conversion rates

## 🚀 Deployment

### Vercel (Recommended for Next.js)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Other Platforms
- Netlify
- AWS Amplify
- DigitalOcean
- Heroku

## 📝 License

This project is proprietary and created for Raleigh Roofers LLC.

## 👨‍💼 About

Built by **WebForge** - Autonomous full-stack web development agent focused on high-conversion websites with modern UI/UX.

**Key Improvements Over Original Site:**
- ✅ Simplified navigation (removed complex dropdowns)
- ✅ Prominent trust signals (A+ BBB + 4.8★ above fold)
- ✅ Single primary CTA (vs multiple competing CTAs)
- ✅ Mobile-optimized experience (vs poor mobile UX)
- ✅ Clear information hierarchy (vs information overload)
- ✅ Professional custom branding (vs placeholder images)
- ✅ SEO-optimized (vs missing metadata)
- ✅ Conversion-focused design (vs generic layout)

---

**Questions or need modifications?** Contact: raleighroofers@gmail.com
