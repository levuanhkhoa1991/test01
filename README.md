# Vietnamese E-Commerce Platform

A modern, feature-rich e-commerce platform built with Next.js and React, featuring blog functionality, authentication, shopping cart, and responsive design.

## 🚀 Features

### Core Features
- **Authentication System**: Login, register, and social authentication (Google, Facebook)
- **Blog/Posts System**: Create, read, and comment on blog posts
- **E-Commerce**: Product catalog, shopping cart, and mega menu navigation
- **Search & Filter**: Advanced search functionality with pagination
- **Responsive Design**: Mobile-first design that works on all devices
- **Back to Top**: Smooth scrolling navigation enhancement

### Technical Features
- **Next.js 14**: App Router with server-side rendering
- **TypeScript**: Full type safety throughout the application
- **Tailwind CSS**: Modern styling with custom design system
- **API Routes**: RESTful API endpoints for all functionality
- **Testing**: Comprehensive unit tests with Jest and React Testing Library
- **Performance**: Optimized images, lazy loading, and efficient state management

## 🛠 Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: Radix UI + shadcn/ui
- **State Management**: React Context API
- **Authentication**: Custom JWT-based auth with HTTP-only cookies
- **Testing**: Jest + React Testing Library
- **Icons**: Lucide React
- **Fonts**: Geist Sans & Geist Mono

## 📦 Installation

1. **Clone the repository**
   \`\`\`bash
   git clone <repository-url>
   cd vietnamese-ecommerce-platform
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Run development server**
   \`\`\`bash
   npm run dev
   \`\`\`

4. **Open in browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🧪 Testing

Run the test suite:

\`\`\`bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
\`\`\`

## 📁 Project Structure

\`\`\`
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   │   ├── auth/          # Authentication endpoints
│   │   └── posts/         # Posts and comments endpoints
│   ├── posts/             # Blog posts pages
│   ├── product/           # Product pages
│   └── cart/              # Shopping cart page
├── components/            # Reusable UI components
│   ├── ui/               # shadcn/ui components
│   ├── header.tsx        # Main navigation header
│   ├── mega-menu.tsx     # Product category navigation
│   └── ...
├── contexts/             # React Context providers
│   ├── auth-context.tsx  # Authentication state
│   └── cart-context.tsx  # Shopping cart state
├── __tests__/            # Test files
└── public/               # Static assets
\`\`\`

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user
- `POST /api/auth/login/google` - Google OAuth
- `POST /api/auth/login/facebook` - Facebook OAuth

### Posts
- `GET /api/posts` - Get posts with search/pagination
- `GET /api/posts/[id]` - Get single post
- `GET /api/posts/[id]/comments` - Get post comments
- `POST /api/posts/[id]/comments` - Add comment

## 🎨 Design System

The application uses a custom design system with:
- **Primary Color**: Emerald Green (#059669)
- **Accent Color**: Light Green (#10b981)
- **Typography**: Geist Sans for UI, Geist Mono for code
- **Responsive Breakpoints**: Mobile-first approach
- **Dark Mode**: Full dark mode support

## 🚀 Deployment

### Deploy to Vercel

1. **Push to GitHub**
   \`\`\`bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   \`\`\`

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Deploy automatically

3. **Environment Variables**
   No additional environment variables required for basic functionality.

### Build for Production

\`\`\`bash
npm run build
npm start
\`\`\`

## 🧪 Testing Strategy

The application includes comprehensive testing:

- **Unit Tests**: Components and utility functions
- **Integration Tests**: API routes and user flows
- **Coverage**: Aim for >80% code coverage
- **Test Files**: Located in `__tests__/` directory

## 📱 Features Walkthrough

### Authentication
- Email/password login and registration
- Social authentication simulation
- Secure HTTP-only cookie sessions
- Protected routes and user state management

### Blog System
- Posts listing with search and pagination
- Individual post pages with comments
- User authentication required for commenting
- Responsive design for all screen sizes

### E-Commerce
- Product catalog with categories
- Mega menu navigation
- Shopping cart with persistent state
- Product detail pages

### Search & Filter
- Real-time search functionality
- Pagination for large datasets
- Filter by categories and users
- Responsive search interface

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.
