# 🎓 EduQuest - Modern Educational Platform

A full-stack educational platform built with React, Vite, Tailwind CSS, and JSON-Server. Features a modern Editorial Academic Minimalism design with comprehensive course management, blog, testimonials, team showcase, and pricing pages.

![EduQuest](https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1200&h=400&fit=crop)

## ✨ Features

### Frontend
- ⚡ **React + Vite** - Lightning-fast development experience
- 🎨 **Tailwind CSS** - Custom design system with Editorial Academic Minimalism theme
- 🧭 **React Router** - Client-side routing for all pages
- 📡 **Axios** - HTTP client for API communication
- 🎭 **Framer Motion** - Smooth animations and transitions
- 📱 **Fully Responsive** - Mobile-first design approach

### Backend
- 🗄️ **JSON-Server** - Full REST API from JSON file
- 📊 **Sample Data** - Pre-populated with realistic course, blog, and user data
- 🔄 **Full CRUD** - Complete Create, Read, Update, Delete operations
- 🌐 **CORS Enabled** - Cross-origin resource sharing configured

### Pages
1. **Home** - Hero, features, courses, statistics, testimonials, CTA
2. **About** - Mission, values, company story
3. **Courses** - Browse all courses with search functionality
4. **Course Detail** - Individual course information
5. **Team** - Meet the instructors and staff
6. **Testimonials** - Student reviews with submission form
7. **Pricing** - Three-tier pricing plans
8. **Blog** - Educational articles and tips
9. **Contact** - Contact form with info section

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm installed
- Git (optional)

### Installation

1. **Clone or download the project**
   ```bash
   cd education2
   ```

2. **Install root dependencies (JSON-Server)**
   ```bash
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd eduquest-frontend
   npm install
   cd ..
   ```

4. **Start the application**
   ```bash
   npm start
   ```

   This will start:
   - 🔙 Backend (JSON-Server) on `http://localhost:5000`
   - 🎨 Frontend (Vite) on `http://localhost:5173`

5. **Open your browser**
   Navigate to `http://localhost:5173`

## 📁 Project Structure

```
education2/
├── eduquest-frontend/          # React frontend application
│   ├── src/
│   │   ├── components/         # Reusable UI components
│   │   │   ├── common/         # Button, Input, Card, etc.
│   │   │   ├── cards/          # Specialized card components
│   │   │   ├── forms/          # Form components
│   │   │   └── sections/       # Page section components
│   │   ├── layout/             # Layout components (Navbar, Footer)
│   │   ├── pages/              # Page components
│   │   ├── router/             # React Router configuration
│   │   ├── services/           # API service layer
│   │   ├── context/            # React Context providers
│   │   ├── hooks/              # Custom React hooks
│   │   ├── utils/              # Utility functions
│   │   └── styles/             # Global styles and design tokens
│   ├── public/                 # Static assets
│   └── package.json
├── db.json                     # JSON-Server database
├── package.json                # Root package.json with scripts
└── README.md
```

## 🎨 Design System

### Color Palette
- **Primary**: HSL(220, 70%, 15%) - Deep Navy
- **Accent Orange**: HSL(25, 95%, 53%)
- **Accent Green**: HSL(150, 60%, 45%)
- **Accent Purple**: HSL(270, 70%, 60%)

### Typography
- **Headings**: Playfair Display (Serif)
- **Body**: Plus Jakarta Sans (Sans-serif)
- **Code**: JetBrains Mono (Monospace)

### Design Theme
**Editorial Academic Minimalism** - Professional, content-focused aesthetic with bold serif headlines and elegant sans-serif body text.

## 🔌 API Endpoints

All endpoints are available at `http://localhost:5000`

### Courses
- `GET /courses` - Get all courses
- `GET /courses/:id` - Get single course
- `POST /courses` - Create new course
- `PUT /courses/:id` - Update course
- `DELETE /courses/:id` - Delete course

### Blog
- `GET /blog` - Get all blog posts
- `GET /blog/:id` - Get single post
- `POST /blog` - Create new post
- `PUT /blog/:id` - Update post
- `DELETE /blog/:id` - Delete post

### Testimonials
- `GET /testimonials` - Get all testimonials
- `POST /testimonials` - Submit new testimonial

### Team
- `GET /team` - Get all team members
- `GET /team/:id` - Get single team member

### Pricing
- `GET /pricing` - Get all pricing plans
- `GET /pricing/:id` - Get single plan

### Contact
- `GET /contact` - Get all contact messages
- `POST /contact` - Submit contact message

## 🛠️ Available Scripts

### Root Directory
```bash
npm start          # Start both frontend and backend
npm run dev        # Same as npm start
npm run backend    # Start only JSON-Server backend
npm run frontend   # Start only Vite frontend
```

### Frontend Directory (`eduquest-frontend/`)
```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run preview    # Preview production build
npm run lint       # Run ESLint
```

## 📦 Technologies Used

### Frontend
| Technology | Purpose |
|------------|---------|
| React 18 | UI library |
| Vite | Build tool and dev server |
| Tailwind CSS | Utility-first CSS framework |
| React Router DOM | Client-side routing |
| Axios | HTTP client |
| Framer Motion | Animation library |
| React Icons | Icon library |

### Backend
| Technology | Purpose |
|------------|---------|
| JSON-Server | REST API mock server |
| Concurrently | Run multiple npm scripts |

## 🌐 Environment Variables

### Frontend (`.env`)
```env
VITE_API_URL=http://localhost:5000
```

## 📝 Sample Data

The `db.json` file includes:
- ✅ 6 Sample Courses (Web Dev, Python, UI/UX, Marketing, React Native, AWS)
- ✅ 3 Blog Posts (Learning tips, Web development trends, UX design)
- ✅ 6 Testimonials (Student success stories)
- ✅ 6 Team Members (Instructors and staff)
- ✅ 3 Pricing Plans (Free, Pro, Enterprise)
- ✅ Contact Messages (Empty array, ready for submissions)

## 🚀 Deployment

### Frontend (Vercel)
1. Push code to GitHub
2. Import repository in Vercel
3. Set environment variable: `VITE_API_URL` to your backend URL
4. Deploy

### Backend (Render / Railway)
1. Deploy `db.json` with JSON-Server
2. Use build command: `npm install -g json-server`
3. Use start command: `json-server --watch db.json --port 5000`
4. Update frontend `VITE_API_URL` to deployed backend URL

## 🎯 Key Features Implemented

✅ **Full CRUD Operations**
- Courses: Create, Read, Update, Delete
- Blog: Create, Read, Update, Delete
- Testimonials: Create, Read (with approval system)
- Contact: Create only

✅ **Modern UI Components**
- Button (5 variants)
- Input with validation
- Card with hover effects
- Badge (semantic colors)
- Modal with backdrop
- Alert (auto-dismiss)
- Spinner for loading states

✅ **Pages**
- Home (Hero, Features, Stats, Testimonials, CTA)
- About (Mission, Values)
- Courses (Grid with search)
- Team (Instructor profiles)
- Testimonials (Display + submission form)
- Pricing (3-tier plans)
- Blog (Articles)
- Contact (Form + info)

✅ **Design Excellence**
- Custom color palette
- Fluid typography scale
- Smooth animations
- Responsive design
- Accessible components
- SEO-friendly markup

## 🔧 Customization

### Adding New Courses
Edit `db.json` and add course object to the `courses` array:
```json
{
  "id": "7",
  "title": "Your Course Title",
  "slug": "your-course-slug",
  "description": "Full description...",
  ...
}
```

### Modifying Colors
Edit `eduquest-frontend/tailwind.config.js`:
```javascript
colors: {
  primary: {
    500: 'hsl(YOUR, COLOR, HERE)',
    ...
  }
}
```

### Adding New Pages
1. Create component in `src/pages/YourPage.jsx`
2. Add route in `src/router/AppRouter.jsx`
3. Add navigation link in `src/layout/Navbar.jsx`

## 📖 Learning Resources

This project demonstrates:
- React component architecture
- State management with hooks
- API integration with Axios
- Responsive design with Tailwind
- Form handling and validation
- RESTful API design
- Design system implementation

## 🤝 Contributing

This is an educational project. Feel free to fork and customize for your own learning!

## 📄 License

ISC License - Feel free to use for learning and personal projects

## 👨‍💻 Author

Built as a demonstration of modern full-stack development practices.

---

## 🎉 Next Steps

Want to enhance the project? Consider adding:
- User authentication (JWT)
- Search and filtering
- Course enrollment system
- Progress tracking
- Payment integration (Stripe)
- Email notifications
- Dark mode
- i18n (multi-language)
- Progressive Web App (PWA)
- Analytics dashboard

---

**Happy Learning! 🚀**
