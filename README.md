# Resume Builder Pro

A modern resume builder application built with React, TypeScript, and Supabase.

## Features

- 🎨 Multiple professional templates (Minimal, Modern, Professional)
- 🤖 AI-powered resume assistant
- 📱 Responsive design
- 🔒 Secure authentication
- 💳 Subscription management
- 📄 PDF export
- 💾 Cloud storage with Supabase
- 🎯 Real-time preview
- 🎨 Custom theme options

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Supabase
- HTML2Canvas + jsPDF
- Lucide Icons

## Getting Started

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env` file with:
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. Run the development server:
```bash
npm run dev
```

5. Build for production:
```bash
npm run build
```

## Deployment

This project is configured for deployment on Vercel. Simply connect your repository to Vercel and it will automatically deploy your application.

Make sure to set up the following environment variables in your Vercel project:
- VITE_SUPABASE_URL
- VITE_SUPABASE_ANON_KEY

## Project Structure

```
src/
	components/       # React components
	contexts/        # React context providers
	hooks/           # Custom React hooks
	lib/            # External service configurations
	types/          # TypeScript type definitions
	utils/          # Utility functions
```

## License

MIT License
