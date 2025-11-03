# 🎵 The Assassin's Music Platform

![The Assassin's Music](https://imgix.cosmicjs.com/71793e20-b8e8-11f0-a1cb-ada2c18e54b1-photo-1487180144351-b8472da7d491-1762196891716.jpg?w=1200&h=300&fit=crop&auto=format,compress)

A modern music sharing platform built with Next.js 16 and Cosmic CMS. This application empowers artists to share their music, engage with fans, and track earnings from social media engagement.

## ✨ Features

- 🎵 **Audio Track Player** - Stream music tracks with embedded audio players
- 👤 **Artist Profiles** - Rich artist pages with bios, photos, and social media links
- 💬 **Comment System** - Fan engagement through comments on tracks
- 💰 **Earnings Tracking** - Monitor payments from views, likes, and comments
- 📊 **Engagement Metrics** - Display view counts and like counts for each track
- 🔗 **Social Integration** - Direct links to Instagram, TikTok, and YouTube
- 📱 **Responsive Design** - Beautiful experience on all devices
- ⚡ **Server-Side Rendering** - Fast page loads with Next.js 16 App Router

## 🚀 Clone this Project

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6908fb84b786425f45f37f12&clone_repository=6908fef9b786425f45f37f85)

## 📝 Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "I want to create a music logo call the assassin's music and I want to be able for people to post there audio tracks to the music page. The Assassin's Music is a group of people singing and we are a group that sing on social media so it would be nice to have a website that everyone can come to here music and post music and like share and comment on the post and allow the creator to get pay for people watching the videos and extra pay it they like or comment on the post type of website and for people to come and relax and share thought on the music."

### Code Generation Prompt

> "Build a Next.js website that uses my existing objects in this bucket"

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## 🛠️ Technologies Used

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Cosmic CMS** - Headless CMS for content management
- **Cosmic SDK** - Official JavaScript SDK for API integration

## 📋 Prerequisites

- Node.js 18+ or Bun runtime
- A Cosmic account with a configured bucket
- Git for version control

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd assassins-music-platform
```

### 2. Install Dependencies

```bash
bun install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

**Important:** Your Cosmic credentials will be automatically configured when you clone this project.

### 4. Run the Development Server

```bash
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📚 Cosmic SDK Examples

### Fetching Tracks

```typescript
import { cosmic } from '@/lib/cosmic'

export async function getTracks() {
  try {
    const { objects: tracks } = await cosmic.objects
      .find({ type: 'tracks' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    
    return tracks as Track[]
  } catch (error) {
    if (error.status === 404) return []
    throw error
  }
}
```

### Fetching Artist Profile

```typescript
export async function getArtist(slug: string) {
  try {
    const { object: artist } = await cosmic.objects
      .findOne({ type: 'artists', slug })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    
    return artist as Artist
  } catch (error) {
    if (error.status === 404) return null
    throw error
  }
}
```

## 🌐 Cosmic CMS Integration

This application uses four main content types from your Cosmic bucket:

### Content Types

1. **Tracks (🎵)**
   - Audio files and cover images
   - Track metadata (title, description)
   - Connected artist information
   - Engagement metrics (views, likes, earnings)

2. **Artists (👤)**
   - Artist profiles with photos and banners
   - Biography and social media links
   - Total earnings tracking
   - Connected tracks

3. **Comments (💬)**
   - User-generated feedback
   - Connected to specific tracks
   - Commenter information and dates

4. **Earnings (💰)**
   - Payment tracking by type (views, likes, comments)
   - Connected artist and track relationships
   - Amount and date information

### Key Features

- **Deep Object Relationships** - Artists, tracks, and earnings are interconnected
- **Rich Media Support** - Audio files and images with imgix optimization
- **Real-time Content** - All data fetched directly from Cosmic CMS
- **Type-Safe Integration** - Full TypeScript support for all content types

## 🚀 Deployment

### Deploy to Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. Push your code to GitHub
2. Import your repository in Vercel
3. Add environment variables in Vercel dashboard:
   - `COSMIC_BUCKET_SLUG`
   - `COSMIC_READ_KEY`
   - `COSMIC_WRITE_KEY`
4. Deploy!

### Deploy to Netlify

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start)

1. Push your code to GitHub
2. Import your repository in Netlify
3. Configure build settings:
   - Build command: `bun run build`
   - Publish directory: `.next`
4. Add environment variables in Netlify dashboard
5. Deploy!

## 📱 Application Structure

```
assassins-music-platform/
├── app/                    # Next.js 16 App Router
│   ├── page.tsx           # Home page with track listings
│   ├── tracks/            # Track-related pages
│   ├── artists/           # Artist profile pages
│   └── layout.tsx         # Root layout
├── components/            # React components
│   ├── TrackCard.tsx     # Track display card
│   ├── ArtistCard.tsx    # Artist profile card
│   ├── CommentList.tsx   # Comments display
│   └── CosmicBadge.tsx   # Attribution badge
├── lib/                   # Utilities and configurations
│   └── cosmic.ts         # Cosmic SDK setup
├── types.ts              # TypeScript type definitions
└── public/               # Static assets
```

## 🎨 Customization

### Styling

The application uses Tailwind CSS with a custom color scheme. Modify `tailwind.config.js` to customize:

```javascript
theme: {
  extend: {
    colors: {
      primary: '#your-color',
      // Add your custom colors
    }
  }
}
```

### Content Types

All content types are managed in your Cosmic dashboard. You can:
- Add new tracks and artists
- Moderate comments
- Track earnings
- Update social media links

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 🔗 Links

- [Cosmic Documentation](https://www.cosmicjs.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

<!-- README_END -->