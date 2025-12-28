# Article Management and Optimization System

## Project Overview

A comprehensive three-tier article management and optimization system that scrapes articles from BeyondChats blogs, optimizes them using AI based on top-ranking Google search results, and displays both original and optimized versions through a responsive frontend interface.

## Architecture

### Three-Tier System
1. **Laravel Backend**: RESTful API for CRUD operations on articles
2. **NodeJS Automation**: Standalone scripts for web scraping and AI optimization
3. **React Frontend**: Modern UI for viewing and managing articles

## Key Features

### Phase 1: Laravel Backend API
- RESTful API endpoints for article management
- MySQL database with articles table
- Full CRUD operations (Create, Read, Update, Delete)
- Optimized article relationship tracking
- CORS configuration for frontend integration

### Phase 2: NodeJS Automation Scripts
- **Article Scraping**: Automated content extraction from BeyondChats blogs
- **AI Optimization**: LLM-powered article regeneration using Gemini 2.5 Flash
- **Reference Integration**: Automatic citation of source articles
- **Batch Processing**: Optimize multiple articles in sequence
- **Error Handling**: Comprehensive logging and error recovery

### Phase 3: React Frontend
- Clean, modern UI with professional blue (#2563EB) and white (#F8FAFC) color scheme
- Card-based layout for easy article browsing
- Separate views for original and optimized articles
- Responsive design for desktop and mobile devices
- Real-time data fetching from Laravel API

## Tech Stack

- **Backend**: Laravel 10+ (PHP 8.1+)
- **Automation**: Node.js 18+ with ES Modules
- **Frontend**: React 18 + TypeScript + Vite
- **UI Framework**: shadcn/ui + Tailwind CSS
- **Database**: MySQL 8.0+
- **APIs**: 
  - Webpage Content Extract API (for article scraping)
  - Gemini 2.5 Flash LLM API (for content optimization)

## Setup Instructions

### 1. Laravel Backend Setup

```bash
# Create Laravel project
composer create-project laravel/laravel article-api
cd article-api

# Configure database in .env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=article_management
DB_USERNAME=root
DB_PASSWORD=

# Create migration, model, and controller
php artisan make:migration create_articles_table
php artisan make:model Article
php artisan make:controller ArticleController

# Copy code from docs/LARAVEL_API.md

# Run migrations
php artisan migrate

# Start Laravel server
php artisan serve
```

The Laravel API will be available at `http://localhost:8000/api`

See `docs/LARAVEL_API.md` for complete Laravel implementation details.

### 2. NodeJS Automation Setup

```bash
# Navigate to automation directory
cd nodejs-automation

# Install dependencies
npm install

# Configure environment
cp .env.example .env

# Edit .env with your Laravel API URL
LARAVEL_API_URL=http://localhost:8000/api
```

See `nodejs-automation/README.md` for detailed usage instructions.

### 3. React Frontend Setup

```bash
# Install dependencies
npm install

# Configure environment
cp .env.example .env

# Edit .env with your Laravel API URL
VITE_LARAVEL_API_URL=http://localhost:8000/api

# Start development server
npm run dev
```

The React app will be available at `http://localhost:5173`

## Usage Workflow

### Step 1: Start Laravel Backend
```bash
cd article-api
php artisan serve
```

### Step 2: Scrape Articles
```bash
cd nodejs-automation
npm run scrape
```

This will:
- Fetch articles from BeyondChats blogs
- Extract content (title, author, date, text)
- Save to Laravel API
- Skip duplicates automatically

### Step 3: Optimize Articles
```bash
# Optimize all articles
npm run optimize

# Or optimize a specific article
node optimize-article.js <article-id>
```

This will:
- Fetch original articles from Laravel API
- Search for reference articles
- Use AI to regenerate optimized content
- Append reference citations
- Save optimized versions to Laravel API

### Step 4: View in Frontend
```bash
cd ..
npm run dev
```

Open `http://localhost:5173` to:
- View all original articles
- View all optimized articles
- Compare original vs optimized versions
- Access source links and references

## Project Info

## Project Directory

```
├── README.md # Documentation
├── components.json # Component library configuration
├── index.html # Entry file
├── package.json # Package management
├── postcss.config.js # PostCSS configuration
├── public # Static resources directory
│   ├── favicon.png # Icon
│   └── images # Image resources
├── src # Source code directory
│   ├── App.tsx # Entry file
│   ├── components # Components directory
│   ├── context # Context directory
│   ├── db # Database configuration directory
│   ├── hooks # Common hooks directory
│   ├── index.css # Global styles
│   ├── layout # Layout directory
│   ├── lib # Utility library directory
│   ├── main.tsx # Entry file
│   ├── routes.tsx # Routing configuration
│   ├── pages # Pages directory
│   ├── services # Database interaction directory
│   ├── types # Type definitions directory
├── tsconfig.app.json # TypeScript frontend configuration file
├── tsconfig.json # TypeScript configuration file
├── tsconfig.node.json # TypeScript Node.js configuration file
└── vite.config.ts # Vite configuration file
```

## Tech Stack

Vite, TypeScript, React, Supabase

## Development Guidelines

### How to edit code locally?

You can choose [VSCode](https://code.visualstudio.com/Download) or any IDE you prefer. The only requirement is to have Node.js and npm installed.

### Environment Requirements

```
# Node.js ≥ 20
# npm ≥ 10
Example:
# node -v   # v20.18.3
# npm -v    # 10.8.2
```

### Installing Node.js on Windows

```
# Step 1: Visit the Node.js official website: https://nodejs.org/, click download. The website will automatically suggest a suitable version (32-bit or 64-bit) for your system.
# Step 2: Run the installer: Double-click the downloaded installer to run it.
# Step 3: Complete the installation: Follow the installation wizard to complete the process.
# Step 4: Verify installation: Open Command Prompt (cmd) or your IDE terminal, and type `node -v` and `npm -v` to check if Node.js and npm are installed correctly.
```

### Installing Node.js on macOS

```
# Step 1: Using Homebrew (Recommended method): Open Terminal. Type the command `brew install node` and press Enter. If Homebrew is not installed, you need to install it first by running the following command in Terminal:
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
Alternatively, use the official installer: Visit the Node.js official website. Download the macOS .pkg installer. Open the downloaded .pkg file and follow the prompts to complete the installation.
# Step 2: Verify installation: Open Command Prompt (cmd) or your IDE terminal, and type `node -v` and `npm -v` to check if Node.js and npm are installed correctly.
```

### After installation, follow these steps:

```
# Step 1: Download the code package
# Step 2: Extract the code package
# Step 3: Open the code package with your IDE and navigate into the code directory
# Step 4: In the IDE terminal, run the command to install dependencies: npm i
# Step 5: In the IDE terminal, run the command to start the development server: npm run dev -- --host 127.0.0.1
# Step 6: if step 5 failed, try this command to start the development server: npx vite --host 127.0.0.1
```

### How to develop backend services?

Configure environment variables and install relevant dependencies.If you need to use a database, please use the official version of Supabase.

## Learn More

You can also check the help documentation: Download and Building the app（ [https://intl.cloud.baidu.com/en/doc/MIAODA/s/download-and-building-the-app-en](https://intl.cloud.baidu.com/en/doc/MIAODA/s/download-and-building-the-app-en)）to learn more detailed content.
