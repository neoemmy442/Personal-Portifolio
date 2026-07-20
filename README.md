## Overview
The goal of this project is to build an elegant, user-friendly, and fully responsive personal portfolio website that highlights my journey, skills, and projects as a developer. Built with React and styled using TailwindCSS, it follows component-driven development, clean code practices, and smooth UI/UX design.


## Features
- Navigation Bar: Responsive menu with dynamic desktop links and a mobile-friendly mobile hamburger drawer.
- Hero Section: Introduction section with CTA buttons ("Download CV" and "Contact Me").
- About Me: Brief overview of personal background, interests, and career goals.
- Skills Showcase: Categorized display of technical skills.
- Projects Section: Showcase of key personal/academic projects featuring tech tags, descriptions, GitHub links, and live preview buttons.
- Education: Clear timelines displaying educational background, achievements, and professional roles.
- Contact Section & Footer


## Tech Stack

- Frontend Framework: [React](https://reactjs.org/)
- Styling: [Tailwind CSS](https://tailwindcss.com/)
- Icons: [Lucide React](https://lucide.dev/)
- Deployment Platform: [Vercel](https://vercel.com/)

## Installation Instructions:

# Download and install nvm:
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.6/install.sh | bash
# in lieu of restarting the shell
\. "$HOME/.nvm/nvm.sh"
# Download and install Node.js:
nvm install 26
# Verify the Node.js version:
node -v # Should print "v26.5.0".
# Verify npm version:
npm -v # Should print "11.17.0".

# Install tailwindCSS
npm install -D tailwindcss@3
npx tailwindcss init

Config TailwindCSS in vite.config.js
Import TailwindCSS into the CSS file

# Icons
npm install react-icons
npm install lucide-react

## run, build and install commands
npm install, npm run build && npm run dev