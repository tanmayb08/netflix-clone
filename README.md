# Netflix Clone

A modern Netflix clone built with Next.js, Tailwind CSS, shadcn/ui, and Supabase for authentication.

## Features

- 🎬 **Modern UI/UX**: Beautiful, responsive design with liquid glass effects
- 🔐 **User Authentication**: Complete signup/login system with Supabase
- 📱 **Responsive Design**: Works perfectly on all devices
- 🎯 **Personalized Content**: Continue watching section for logged-in users
- 🎨 **Liquid Glass Icons**: Modern, glassmorphic design elements
- 📺 **Video Integration**: YouTube video embedding for trailers
- 🎭 **Movie Categories**: Multiple content categories (Trending, Continue Watching, Top Rated, etc.)
- 🔄 **Interactive Elements**: Hover effects, smooth transitions, and animations

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: JavaScript (.jsx)
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Authentication**: Supabase
- **Icons**: Lucide React
- **Images**: TMDB API placeholders

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Supabase account and project

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd netflix-clone
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Supabase Setup

1. Create a new project in [Supabase](https://supabase.com)
2. Go to Settings > API and copy your Project URL and anon key
3. Add them to your `.env.local` file
4. Enable Email/Password authentication in Authentication > Settings

## Project Structure

```
src/
├── app/
│   ├── auth/
│   │   ├── login/
│   │   └── signup/
│   ├── movie/
│   │   └── [id]/
│   ├── globals.css
│   ├── layout.jsx
│   └── page.jsx
├── components/
│   ├── ui/
│   │   ├── button.jsx
│   │   ├── card.jsx
│   │   └── input.jsx
│   ├── Hero.jsx
│   ├── MovieCard.jsx
│   ├── MovieRow.jsx
│   └── Navbar.jsx
└── lib/
    ├── supabase.js
    └── utils.js
```

## Features Overview

### Authentication
- User signup with email verification
- Secure login with password
- Persistent sessions
- Protected routes for personalized content

### Homepage
- Hero section with featured content
- Multiple content rows with horizontal scrolling
- Continue watching section (only for logged-in users)
- Interactive movie cards with hover effects
- Smooth animations and transitions

### Movie Details
- Full movie information display
- Embedded YouTube trailers
- Cast and crew information
- Related content recommendations
- Add to list, like, and share functionality

### Design Features
- Liquid glass effects with backdrop blur
- Dark theme matching Netflix aesthetic
- Responsive design for all screen sizes
- Custom scrollbar styling
- Smooth hover animations

## Customization

### Adding Movies
Edit the movies array in `src/app/page.jsx` and `src/app/movie/[id]/page.jsx` to add your own content.

### Styling
The project uses Tailwind CSS with custom CSS variables for theming. You can customize colors and styles in:
- `tailwind.config.js` for Tailwind configuration
- `src/app/globals.css` for custom styles and animations

### Components
All UI components are built with shadcn/ui and can be customized in the `src/components/ui/` directory.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Commit and push the changes
5. Open a pull request

## License

This project is for educational purposes only. All content and trademarks belong to their respective owners.

## Future Enhancements

- [ ] Real TMDB API integration
- [ ] User profiles and preferences
- [ ] Watch history tracking
- [ ] Search functionality
- [ ] Video streaming integration
- [ ] Mobile app version
- [ ] Admin dashboard for content management
