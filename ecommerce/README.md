Demo E-commerce Website (Portfolio-Ready)
=========================================

Overview
--------
This is a modern, fully responsive, and accessible E-commerce demo website, designed to impress clients and showcase frontend development skills.

Key highlights:
- Clean, minimalist design (Apple-inspired UI)
- Fully responsive across mobile, tablet, and desktop
- Accessible (WCAG-inspired) with semantic HTML, keyboard navigation, focus states, and ARIA labels
- Modular and maintainable React code
- Instant cart updates with localStorage persistence
- Optional admin panel for product management (demo purposes)

Features
--------
Public Storefront (No login required)
- Hero section with branding
- Product grid showing: Image, Name, Price, Rating, Badge
- Product filtering by category
- Instant search
- Add to cart functionality
- Skeleton loaders for better UX during loading

Cart System
- Sidebar cart display
- Update product quantity
- Remove items
- Show total price
- Persist cart items using localStorage

Demo Checkout
- Simple checkout form
- Input validation
- Success confirmation UI
- Simulates order placement

Admin Panel (Demo)
- Add, edit, delete products
- Instant UI updates
- Optional integration with Supabase for real CRUD operations
- Access via grid icon in the top-right navbar

Design
------
Responsive Design
- Mobile-first layout
- Breakpoints: 320px+, 768px+, 1024px+
- Fluid grids and containers
- No horizontal scrolling

Accessibility
- Semantic HTML
- Alt text for all images
- Keyboard navigation
- Focus states on interactive elements
- ARIA labels
- High color contrast

UI/UX
- Minimalist card-based product layout
- Sticky, adaptive navbar
- Smooth transitions and hover effects
- Consistent spacing, typography, and color palette

Tech Stack
----------
- Frontend: React (Vite)
- Styling: Inline CSS (Tailwind CSS optional)
- JavaScript: ES6+
- Optional Backend: Supabase (for CRUD and authentication)
- Data Storage: localStorage (for cart persistence)

Code Structure
--------------
src/
├─ components/        # Reusable UI components (Navbar, Card, Toast)
├─ pages/             # Optional separate page components
├─ hooks/             # Custom hooks (search, cart)
├─ store/             # Cart or global state logic
├─ services/          # Optional API calls (Supabase)
├─ utils/             # Helper functions (formatting, stars)
├─ styles/            # Global styles or Tailwind configs
├─ ecommerce-store.jsx # Main demo component
├─ App.jsx            # Root component rendering EcommerceStore
├─ main.jsx           # Vite entry point

Performance & UX
----------------
- Lazy loading for images
- Skeleton loaders for instant feedback
- Fast page transitions
- Minimal render-blocking
- Mobile-first optimization

Getting Started
---------------
1. Clone the repository:
   git clone <repo-url>
   cd ecommerce

2. Install dependencies:
   npm install

3. Run the development server:
   npm run dev

4. Open in browser (or mobile Termux browser):
   http://localhost:5173/

5. View admin panel:
   Click the grid icon in the top-right navbar

Notes
-----
- Replace placeholder product images (currently emojis) with real images for a portfolio demo
- Optional: connect to Supabase for real-time product management
- Ensure testing on mobile, tablet, and desktop for responsive showcase

Screenshot / Demo
-----------------
Add screenshots or screen recording of the homepage, product grid, cart, and admin panel for portfolio display

License
-------
This project is demo-ready and can be used freely for portfolio purposes
