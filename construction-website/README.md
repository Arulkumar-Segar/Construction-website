# Construction Company Website

## Project Overview

The Construction Company Website is a responsive frontend web application developed using React.js and Vite.

The main purpose of this project is to showcase a construction company's services, completed projects, company information, and customer feedback through a modern and user-friendly website.

Visitors can explore different construction services, view project details, learn about the company's working process, and submit a free quote request.

## Project Objectives

- Create a professional construction company website.
- Display company information and services.
- Showcase completed construction projects.
- Provide an attractive and responsive user interface.
- Allow visitors to submit quote requests.
- Make website navigation simple and user-friendly.

## Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Building UI components |
| JavaScript | Website functionality |
| HTML5 | Website structure |
| CSS3 | Styling and responsive design |
| Vite | Development server and build tool |
| React Icons | Icons and visual elements |

## Website Features

### 1. Top Bar and Navigation
- Displays company contact information.
- Navigation links for different website sections.
- Easy navigation between sections.

### 2. Hero Section
- Attractive construction banner.
- Image slider.
- Call-to-action button.
- Get a Quote navigation.

### 3. Features Section
- Highlights the company's key strengths.
- Displays important service benefits.

### 4. About Us Section
- Company introduction.
- Company experience information.
- Highlights the company's strengths.

### 5. Services Section
- Building Construction.
- Architecture.
- Interior Design.
- Renovation.

### 6. Call-to-Action Section
- Encourages visitors to contact the company.
- Provides a quick way to request services.

### 7. Our Process Section
- Displays the construction workflow.
- Explains the steps involved in a project.

### 8. Projects Section
- Displays construction project cards.
- Includes project categories and filtering options.

### 9. Testimonials Section
- Displays customer feedback.
- Includes customer names and star ratings.

### 10. Clients Section
- Displays company client names and logos represented as text.

### 11. Request a Free Quote
- Full name input.
- Email address input.
- Phone number input.
- Service selection.
- Project message.
- Submit button with a success message.

### 12. Footer Section
- Company description.
- Quick navigation links.
- Service links.
- Contact information.
- Copyright information.

## Project Structure

## 📁 Project Structure

```text
construction-website/
│
├── public/
│
├── src/
│   │
│   ├── Components/
│   │   ├── TopBar.jsx
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Features.jsx
│   │   ├── About.jsx
│   │   ├── Services.jsx
│   │   ├── CTA.jsx
│   │   ├── Process.jsx
│   │   ├── Projects.jsx
│   │   ├── Testimonials.jsx
│   │   ├── Clients.jsx
│   │   ├── Quote.jsx
│   │   └── Footer.jsx
│   │
│   ├── CSS/
│   │   ├── Navbar.css
│   │   ├── Hero.css
│   │   ├── Features.css
│   │   ├── About.css
│   │   ├── Services.css
│   │   ├── CTA.css
│   │   ├── Process.css
│   │   ├── Projects.css
│   │   ├── Testimonials.css
│   │   ├── Clients.css
│   │   ├── Quote.css
│   │   └── Footer.css
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
└── README.md
```
```

## Installation Instructions

**Step 1: Clone the repository**

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

**Step 2: Open the project folder**

```bash
cd construction-website
```

**Step 3: Install dependencies**

```bash
npm install
```

##  Run the Development Server

```bash
npm run dev
```

Open the local URL displayed in the terminal.

##  Production Build

To generate the production build:

```bash
npm run build
```

The production files will be generated inside the `dist` folder.

## Deployment Instructions

This project can be deployed using Vercel.

1. Push the source code to GitHub.
2. Sign in to Vercel.
3. Import the GitHub repository.
4. Select Vite as the framework.
5. Set the build command to `npm run build`.
6. Set the output directory to `dist`.
7. Click Deploy.

## 📦 Dependencies

**Main dependencies:**
- React
- React DOM
- React Icons

**Development tools:**
- Vite

Refer to `package.json` for the complete dependency list.

## Assumptions

- BUILDPRO is a sample construction company.
- Company details and contact information are demonstration content.
- Project cards and customer testimonials use sample data.
- The website is a frontend demonstration project.
- The quote form demonstrates frontend form handling.

## Limitations

- No backend integration.
- Quote requests are not saved in a database.
- No user authentication system.
- Project information uses sample data.
- Contact information is demonstration content.
- The website does not provide real-time construction service booking.

## Author

Developed as a frontend construction company website project using React.js and Vite.