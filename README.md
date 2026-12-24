# OPV AI Realty Tech Website

The official website for OPV AI Realty Tech Private Limited - a Hyderabad-based AI, software engineering, omnichannel CPaaS, branding and business growth company.

## 🌐 Live Site

[https://www.opvairealtytech.com](https://www.opvairealtytech.com)

## 🚀 Features

- **AI-Powered Chatbot**: Website-grounded AI assistant using Google Gemini API
- **Dynamic Content Management**: Structured content for services, industries, solutions, and OPV Insights articles
- **SEO Optimized**: Comprehensive SEO with structured data, sitemap, and robots.txt
- **Contact Forms**: Direct Gmail SMTP (`nodemailer`) and CRM webhook lead delivery
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Insights Hub**: Categorized thought leadership and case study perspectives under `/insights`
- **Client Showcase**: Featured clients and partners showcase
- **Google Tag Manager**: Analytics integration

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **AI/ML**: Google Generative AI (Gemini)
- **Email & CRM**: Nodemailer (Gmail SMTP) + CRM Webhook forwarding (`/api/crm-lead`)
- **Icons**: Lucide React, React Icons
- **Markdown**: React Markdown with GFM support
- **Fonts**: Manrope, Inter (Google Fonts)

## 📋 Prerequisites

- Node.js 18+
- npm, yarn, pnpm, or bun

## 🔧 Installation

1. Clone the repository:
```bash
git clone https://github.com/opvairealtytech/opvairealtytech-website.git
cd opv-ai-realty-tech
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

Edit `.env.local` and add your environment variables:
```env
# Google Gemini API
GOOGLE_GEMINI_API_KEY=your_gemini_api_key

# Direct Gmail SMTP Delivery
GMAIL_USER=opvairealtytech@gmail.com
GMAIL_APP_PASSWORD=your_google_app_password
LEAD_TO_EMAIL=opvairealtytech@gmail.com

# CRM Webhook
CRM_WEBHOOK_URL=https://www.aarnainfradevelopers.in/api/hooks/web/opvairealtytech/e3f1aa24f34318b48751da7abea14a56f967be13d2168612
```

## 🏃 Development

Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📦 Build

Build the production version:

```bash
npm run build
# or
yarn build
# or
pnpm build
```

Start the production server:

```bash
npm start
# or
yarn start
# or
pnpm start
```

## 🧪 Linting

Run ESLint:

```bash
npm run lint
# or
yarn lint
# or
pnpm lint
```

## 📁 Project Structure

```
opv-ai-realty-tech/
├── app/                    # Next.js app directory
│   ├── api/               # API routes (/api/ai-chat, /api/crm-lead, /api/refresh-ai-knowledge)
│   ├── components/        # React components
│   │   ├── contact/       # Contact form components
│   │   ├── home/          # Homepage sections
│   │   ├── layout/        # Layout components (Navbar, Footer, etc.)
│   │   └── shared/        # Shared components
│   ├── industries/        # Industry pages
│   ├── solutions/         # Solution pages
│   ├── insights/          # OPV Insights hub & article pages
│   └── layout.tsx         # Root layout
├── lib/                   # Utility libraries
│   ├── ai/               # AI client (Gemini) & dynamic knowledge base
│   ├── content/          # Content management
│   ├── contact.ts        # Contact form validation & submission helper
│   ├── schema.ts         # Schema definitions
│   └── site.ts           # Site configuration
├── public/                # Static assets
│   ├── clients/          # Client logos
│   └── images/           # Images
└── package.json          # Dependencies
```

## 🔑 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `GOOGLE_GEMINI_API_KEY` | Google Gemini API key for AI chatbot | Yes |
| `GMAIL_USER` | Gmail sender address for enquiries | Yes (for email) |
| `GMAIL_APP_PASSWORD` | 16-character Google App Password | Yes (for email) |
| `LEAD_TO_EMAIL` | Destination inbox for website enquiries | Optional |
| `CRM_WEBHOOK_URL` | Server-side CRM webhook endpoint | Yes (for CRM) |

## 📝 Content Management

Content is managed through TypeScript files in the `lib/` directory:

- `lib/content/navigation.ts` - Navigation, solutions, industries, and products
- `lib/content/clients.ts` - Client and partner information
- `lib/content/articles.ts` - OPV Insights articles and categories
- `lib/ai/dynamic-knowledge.ts` - Dynamic AI assistant knowledge base

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in [Vercel](https://vercel.com/new)
3. Add environment variables in Vercel dashboard
4. Deploy

### Other Platforms

Build the project and deploy the `.next` folder along with `public`, `package.json`, and `package-lock.json`.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is private and proprietary to OPV AI Realty Tech Private Limited.

## 📞 Contact

- **Website**: [https://www.opvairealtytech.com](https://www.opvairealtytech.com)
- **Email**: info@opvairealtytech.com
- **Phone**: +91 99635 13939
- **Address**: #101, Road No: 10, Jaya Kesav Avenue, Kakatiya Hills, Madhapur, Hyderabad - 500081, Telangana, India

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org)
- Styled with [Tailwind CSS](https://tailwindcss.com)
- AI powered by [Google Gemini](https://ai.google.dev)
- Icons by [Lucide](https://lucide.dev)
