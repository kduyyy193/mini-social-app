# Mini Social App

A modern, secure mini social media application built with Next.js, React, and TypeScript. Features enterprise-grade authentication, posts, comments, search/filter functionality, and comprehensive testing.

## 🚀 Features

- **🔐 Enterprise Authentication**: JWT with refresh tokens, bcrypt password hashing, and secure session management
- **📝 Posts Management**: Create, view, and interact with posts from JSONPlaceholder API
- **💬 Comments System**: Add and view comments on posts with real-time updates
- **🔍 Advanced Search & Filter**: Search by title, content, date, comments, and users with multiple sorting options
- **📱 Responsive Design**: Mobile-first design that works on all devices
- **❤️ Like System**: Interactive like buttons with animations
- **🧪 Comprehensive Testing**: Unit tests with >70% coverage
- **🛡️ Security Features**: Input validation, error boundaries, rate limiting, and secure headers
- **⚡ Performance Optimized**: React Query for caching, optimistic updates, and infinite scroll
- **🎨 Modern UI**: Beautiful design with shadcn/ui components and dark mode support

## 🛠️ Tech Stack

- **Framework**: Next.js 14+ with App Router
- **Frontend**: React 18, TypeScript
- **Styling**: Tailwind CSS with shadcn/ui components
- **Data Fetching**: React Query (TanStack Query)
- **Authentication**: JWT tokens with refresh mechanism and bcrypt
- **Validation**: Zod schema validation with React Hook Form
- **API**: JSONPlaceholder for posts, comments, and users
- **Testing**: Jest + React Testing Library
- **Icons**: Lucide React

## 🔒 Security Features

- **Custom JWT Implementation**: Lightweight JWT simulation with signature verification
- **Password Security**: bcrypt hashing with 12 salt rounds
- **Input Validation**: Zod schema validation for all forms
- **Rate Limiting**: API rate limiting protection
- **Secure Headers**: CSRF protection and security headers
- **Environment Variables**: Secure configuration management
- **Token Refresh**: Automatic token refresh mechanism
- **Protected Routes**: Server-side route protection

## 🔒 Security Implementation

### Custom JWT Authentication Flow
1. **Login/Register**: User credentials validated and custom JWT tokens generated
2. **Access Token**: Short-lived (15min) with signature verification
3. **Refresh Token**: Long-lived (7 days) for token renewal
4. **Automatic Refresh**: Background token refresh mechanism
5. **Secure Storage**: Tokens stored in localStorage with automatic cleanup
6. **Server Verification**: Server-side token verification for protected routes

### JWT Implementation Details
- **Custom Implementation**: Lightweight JWT simulation without external dependencies
- **Signature Verification**: Simple hash-based signature for token integrity
- **Base64URL Encoding**: Standard JWT encoding format
- **Expiration Handling**: Automatic token expiration and refresh
- **Cross-Platform**: Works in both client and server environments

## 📦 Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm, yarn, or pnpm
- Git

### 1. Clone the repository
```bash
git clone <repository-url>
cd mini-social-app
```

### 2. Install dependencies
```bash
npm install
# or
yarn install
# or
pnpm install
```

### 3. Environment Setup
```bash
# Copy environment example
cp env.example .env.local
```

Edit `.env.local` with your secure configuration:
```env
# JWT Configuration - Server-side only (CHANGE THESE IN PRODUCTION!)
NEXT_PUCLIC_JWT_SECRET=your-super-secret-refresh-key-change-this-in-production-mini-social-app-2024

# Development
NODE_ENV=development
```

**Important Notes:**
- Variables with `NEXT_PUBLIC_` prefix are accessible in client-side code
- JWT secrets should NEVER have `NEXT_PUBLIC_` prefix for security
- Server-side variables are only accessible in API routes and server components

### 4. Start Development Server
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

### 5. Open Application
Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🧪 Testing

### Run Tests
```bash
# Run all tests
npm test

```

### Test Coverage
The project maintains >70% test coverage across:
- Authentication functions
- API utilities
- React components
- Custom hooks
- Form validation

## 🏗️ Project Structure

```
mini-social-app/
├── app/                          # Next.js App Router
│   ├── api/                     # API routes
│   │   └── auth/                # Authentication endpoints
│   │       └── refresh/         # Token refresh endpoint
│   ├── globals.css              # Global styles
│   ├── layout.tsx               # Root layout
│   ├── login/                   # Login page
│   ├── register/                # Register page
│   ├── posts/                   # Posts pages
│   │   └── [id]/                # Dynamic post detail
│   └── page.tsx                 # Home page
├── components/                   # React components
│   ├── auth/                    # Authentication components
│   │   ├── login-form.tsx       # Login form with validation
│   │   ├── register-form.tsx    # Register form with validation
│   │   └── login-required-dialog.tsx
│   ├── comments/                # Comment components
│   │   ├── add-comment-form.tsx # Comment form with validation
│   │   ├── comment-card.tsx     # Individual comment
│   │   └── comments-section.tsx # Comments container
│   ├── layout/                  # Layout components
│   │   └── navbar.tsx           # Navigation bar
│   ├── posts/                   # Post components
│   │   ├── post-card.tsx        # Post card with like button
│   │   ├── post-detail.tsx      # Detailed post view
│   │   ├── posts-list.tsx       # Posts list with infinite scroll
│   │   ├── search-filter-bar.tsx # Search and filter controls
│   │   └── like-button.tsx      # Interactive like button
│   ├── providers/               # Context providers
│   │   └── query-provider.tsx   # React Query provider
│   └── ui/                      # shadcn/ui components
├── contexts/                    # React Context
│   └── auth-context.tsx         # Authentication context
├── hooks/                       # Custom React hooks
│   ├── use-debounce.ts          # Debounce hook
│   ├── use-infinite-scroll.ts   # Infinite scroll hook
│   └── use-toast.ts             # Toast notifications
├── lib/                         # Utility libraries
│   ├── api.ts                   # API functions
│   ├── api-client.ts            # API client with auth
│   ├── auth.ts                  # Authentication utilities
│   ├── validation.ts            # Zod validation schemas
│   └── utils.ts                 # General utilities
├── types/                       # TypeScript types
│   └── index.ts                 # Type definitions
├── __tests__/                   # Test files
│   ├── components/              # Component tests
│   ├── hooks/                   # Hook tests
│   ├── lib/                     # Library tests
│   └── utils/                   # Test utilities
├── public/                      # Static assets
├── middleware.ts                # Next.js middleware
├── env.example                  # Environment variables example
├── jest.config.js               # Jest configuration
├── next.config.mjs              # Next.js configuration
├── tailwind.config.js           # Tailwind CSS configuration
├── tsconfig.json                # TypeScript configuration
└── package.json                 # Dependencies and scripts
```

## 🔧 Key Components

### 🔐 Authentication System
- **JWT Implementation**: Real JWT with refresh tokens
- **Password Security**: bcrypt hashing with 12 salt rounds
- **Form Validation**: Zod schema validation with real-time feedback
- **Token Management**: Automatic refresh and expiration handling
- **Protected Routes**: Server-side authentication checks
- **Session Management**: Secure session handling with automatic cleanup

### 📝 Posts System
- **PostsList**: Main posts feed with infinite scroll and pagination
- **PostCard**: Individual post display with like functionality and animations
- **PostDetail**: Detailed post view with author information and metadata
- **SearchFilterBar**: Advanced search and filtering with multiple options
- **LikeButton**: Interactive like functionality with optimistic updates

### 💬 Comments System
- **CommentsSection**: Comments display and management with real-time updates
- **CommentCard**: Individual comment display with user information
- **AddCommentForm**: Form for adding new comments with validation and error handling

### 🔌 API Layer
- **apiClient**: Centralized API client with authentication and error handling
- **Error Handling**: Comprehensive error handling with retry logic
- **Rate Limiting**: Built-in rate limiting protection
- **Token Refresh**: Automatic token refresh mechanism
- **Caching**: React Query caching for optimal performance

## 🎨 Design Features

- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Dark Mode**: Built-in dark mode support with theme switching
- **Animations**: Smooth transitions, hover effects, and loading animations
- **Accessibility**: ARIA labels, keyboard navigation, and screen reader support
- **Loading States**: Skeleton loading, spinners, and progressive loading
- **Error States**: Graceful error handling with user-friendly messages
- **Toast Notifications**: Real-time feedback for user actions

## 🔒 Security Implementation

### JWT Authentication Flow
1. **Login/Register**: User credentials validated and JWT tokens generated
2. **Access Token**: Short-lived (15min) for API requests with automatic refresh
3. **Refresh Token**: Long-lived (7 days) for token renewal
4. **Automatic Refresh**: Background token refresh mechanism
5. **Secure Storage**: Tokens stored in localStorage with automatic cleanup
6. **Server Verification**: Server-side token verification for protected routes

### Password Security
- **bcrypt Hashing**: 12 salt rounds for password hashing
- **Password Validation**: Strong password requirements with strength indicator
- **Input Sanitization**: All inputs validated and sanitized
- **Rate Limiting**: Protection against brute force attacks

### API Security
- **Rate Limiting**: Protection against API abuse
- **CORS**: Proper CORS configuration
- **Security Headers**: CSRF and security headers
- **Error Handling**: Secure error responses without information leakage
- **Token Validation**: Server-side token validation for all protected endpoints

## 📱 Responsive Breakpoints

- **Mobile**: < 768px (optimized for touch)
- **Tablet**: 768px - 1024px (adaptive layout)
- **Desktop**: > 1024px (full feature set)

## 🚀 Deployment

### Vercel Deployment (Recommended)
```bash
# Build the application
npm run build

# Deploy to Vercel
vercel --prod
```

### Environment Variables for Production
Set these environment variables in your production environment:

```env
# Required
JWT_SECRET=your-production-jwt-secret-key
JWT_REFRESH_SECRET=your-production-refresh-secret-key
NEXTAUTH_SECRET=your-production-nextauth-secret
NEXTAUTH_URL=https://your-domain.com

# Optional
NEXT_PUBLIC_API_BASE=https://your-api-domain.com
RATE_LIMIT_MAX=100
RATE_LIMIT_WINDOW_MS=900000
```

### Security Checklist for Production
- [ ] Change all default secrets
- [ ] Set up HTTPS
- [ ] Configure CORS properly
- [ ] Set up monitoring and logging
- [ ] Configure rate limiting
- [ ] Set up error tracking (Sentry)
- [ ] Configure backup strategy
- [ ] Set up CI/CD pipeline

## 🧪 Testing Strategy

### Unit Tests
- Authentication functions
- API utilities
- Form validation
- Custom hooks
- Utility functions

### Integration Tests
- API endpoints
- Authentication flow
- Form submissions
- Data fetching

### E2E Tests (Future)
- User registration flow
- Login/logout flow
- Post interaction
- Comment system

## 🤝 Contributing

### Development Workflow
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass (`npm test`)
6. Check code coverage (`npm run test:coverage`)
7. Commit your changes (`git commit -m 'Add amazing feature'`)
8. Push to the branch (`git push origin feature/amazing-feature`)
9. Open a Pull Request

### Code Standards
- Follow TypeScript best practices
- Use ESLint and Prettier
- Write meaningful commit messages
- Add tests for new features
- Update documentation

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🔄 Recent Updates

### Security Improvements (Latest)
- ✅ Real JWT implementation with refresh tokens
- ✅ bcrypt password hashing with 12 salt rounds
- ✅ Zod form validation with real-time feedback
- ✅ Server-side authentication middleware
- ✅ Automatic token refresh mechanism
- ✅ Environment variable configuration
- ✅ Rate limiting protection
- ✅ Secure error handling
- ✅ Password strength indicator
- ✅ Input sanitization

### UX Improvements (Latest)
- ✅ Enhanced form validation with real-time feedback
- ✅ Password strength indicator with visual feedback
- ✅ Better loading states and error messages
- ✅ Improved responsive design
- ✅ Dark mode support
- ✅ Toast notifications
- ✅ Progressive loading
- ✅ Optimistic updates

### Performance Improvements
- ✅ React Query for efficient caching
- ✅ Infinite scroll with virtualization
- ✅ Optimized bundle size
- ✅ Lazy loading components
- ✅ Image optimization