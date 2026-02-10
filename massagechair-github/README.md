# MassageChair.com

A premium massage chair review and recommendation website built with React, TypeScript, and Tailwind CSS.

![MassageChair.com](https://massagechair.com/preview.jpg)

## Features

- **Massage Chair Matchmaker Quiz** - Personalized recommendations based on user preferences
- **Expert Reviews** - Detailed analysis of top massage chairs
- **Comparison Tools** - Side-by-side feature and price comparisons
- **Educational Content** - Learn about massage therapy benefits
- **Responsive Design** - Optimized for all devices

## Tech Stack

- **Framework:** React 18 + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui
- **Icons:** Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/massagechair-com.git
cd massagechair-com
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

The build output will be in the `dist/` directory.

## Deployment

### Deploy to Vercel

#### Option 1: Vercel CLI

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy:
```bash
vercel --prod
```

#### Option 2: GitHub Integration (Recommended)

1. Push this repository to GitHub
2. Go to [vercel.com](https://vercel.com) and sign in
3. Click "Add New Project"
4. Import your GitHub repository
5. Configure settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
6. Click "Deploy"

### Connect Custom Domain (MassageChair.com)

1. In your Vercel project dashboard, go to **Settings > Domains**
2. Add your domain: `massagechair.com`
3. Vercel will provide DNS records to add:
   - **A Record:** `@` → `76.76.21.21`
   - **CNAME Record:** `www` → `cname.vercel-dns.com`
4. Add these records in your domain registrar's DNS settings
5. Wait for DNS propagation (usually 5-60 minutes)
6. SSL certificate will be auto-provisioned by Vercel

### Domain DNS Configuration Example

If using Namecheap, GoDaddy, or Cloudflare:

| Type | Host | Value | TTL |
|------|------|-------|-----|
| A | @ | 76.76.21.21 | Automatic |
| CNAME | www | cname.vercel-dns.com | Automatic |

## Project Structure

```
massagechair-com/
├── src/
│   ├── components/      # Reusable UI components
│   ├── sections/        # Page sections
│   ├── hooks/           # Custom React hooks
│   ├── types/           # TypeScript types
│   ├── lib/             # Utility functions
│   ├── App.tsx          # Main app component
│   ├── index.css        # Global styles
│   └── main.tsx         # Entry point
├── index.html           # HTML template
├── package.json         # Dependencies
├── tailwind.config.js   # Tailwind configuration
├── tsconfig.json        # TypeScript configuration
├── vite.config.ts       # Vite configuration
└── vercel.json          # Vercel deployment config
```

## Environment Variables

Create a `.env` file for local development:

```env
VITE_API_URL=your_api_url_here
VITE_ANALYTICS_ID=your_analytics_id_here
```

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## License

This project is private and proprietary.

## Contact

For questions or support, contact: support@massagechair.com

---

Built with ❤️ by the MassageChair.com team
