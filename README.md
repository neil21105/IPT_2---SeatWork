# Coffee Shop SPA

A modern Single Page Application for a coffee shop built with React and React Router. Customers can browse the menu, find store locations, and place orders online.

## Features

- **Navigation**: Easy-to-use navigation using React Router Link components
- **Menu**: Browse available coffee drinks and beverages with prices
- **Locations**: Find all coffee shop branches with addresses, phone numbers, and hours
- **Order Online**: Place orders with customer information and delivery options
- **Responsive Design**: Works on desktop and mobile devices

## Project Structure

```
src/
├── components/
│   ├── Navigation.jsx      # Navigation bar with Router links
│   └── Navigation.css
├── pages/
│   ├── Home.jsx            # Homepage with feature cards
│   ├── Home.css
│   ├── Menu.jsx            # Coffee menu display
│   ├── Menu.css
│   ├── Locations.jsx       # Store locations
│   ├── Locations.css
│   ├── Order.jsx           # Online ordering form
│   └── Order.css
├── App.jsx                 # Main app with Router setup
├── App.css
├── main.jsx
└── index.css
```

## Key Components

### App.jsx
- Sets up BrowserRouter with routes for all pages
- Imports and renders Navigation component
- Defines routes: /, /menu, /locations, /order

### Navigation.jsx
- Uses Link components for navigation
- Sticky navbar with home, menu, locations, and order links
- Coffee shop branding

### Pages
- **Home**: Landing page with feature cards linking to other sections
- **Menu**: Displays coffee items organized by categories
- **Locations**: Shows all coffee shop branches with details
- **Order**: Form for placing orders with item selection and delivery options

## Getting Started

### Install Dependencies
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```

The app will start at `http://localhost:3000`

### Build for Production
```bash
npm run build
```

## Technologies Used

- **React 18**: UI library
- **React Router DOM 6**: Client-side routing and Link navigation
- **Vite**: Build tool for fast development

## Routing Structure

- `/` - Home page
- `/menu` - Browse coffee menu
- `/locations` - Find store locations
- `/order` - Place an online order
