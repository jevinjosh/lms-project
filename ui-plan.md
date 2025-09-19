# UI Component Plan

## 1. Reusable Components
- **Button** – primary, secondary, outline styles
- **Input** – text, password, email
- **Card** – container with shadow, padding
- **Loader** – spinner for async states

## 2. Layout Components
- **Navbar** – site navigation (logo + links)
- **Footer** – site footer with branding
- **DashboardLayout** – wrapper with Navbar + Footer around content

## 3. Page-Level Components
- **HomePage** – landing page
- **DashboardPage** – overview with cards/stats
- **LoginPage** – login form

## 4. Folder Structure
src/
├─ components/
│ ├─ ui/ # Reusable UI
│ │ ├─ Button.jsx
│ │ ├─ Input.jsx
│ │ └─ Card.jsx
│ ├─ layout/ # Layout components
│ │ ├─ Navbar.jsx
│ │ ├─ Footer.jsx
│ │ └─ DashboardLayout.jsx
│ └─ common/ # Shared elements
│ └─ Loader.jsx
│
├─ app/ # Next.js pages
│ ├─ page.jsx # HomePage
│ ├─ dashboard/
│ │ └─ page.jsx # DashboardPage
│ └─ login/
│ └─ page.jsx # LoginPage
│
└─ globals.css # Tailwind entry