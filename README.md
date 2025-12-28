# Welcome to Your Miaoda Project
Miaoda Application Link URL
    URL:https://medo.dev/projects/app-8jn2p9xxc6bl

# Article Management and Optimization System

## Project Overview

A comprehensive web-based article management and optimization system that scrapes articles from BeyondChats blogs, optimizes them using AI based on top-ranking Google search results, and displays both original and optimized versions through a responsive frontend interface.

## Key Features

### Phase 1: Article Scraping and API
- Scrape articles from BeyondChats blogs (https://beyondchats.com/blogs/)
- Store articles in Supabase database with complete metadata
- Full CRUD API operations for article management

### Phase 2: AI-Powered Article Optimization
- Automated Google search for related top-ranking articles
- Content extraction from top search results
- LLM-powered article regeneration using Gemini 2.5 Flash
- Reference citations appended to optimized articles

### Phase 3: Professional Frontend Interface
- Clean, modern UI with professional blue (#2563EB) and white (#F8FAFC) color scheme
- Card-based layout for easy article browsing
- Separate views for original and optimized articles
- Responsive design for desktop and mobile devices
- Real-time optimization status tracking

## Tech Stack

- **Frontend**: React + TypeScript + Vite
- **UI Framework**: shadcn/ui + Tailwind CSS
- **Backend**: Supabase (Database + Edge Functions)
- **APIs**: 
  - Webpage Content Extract API (for article scraping)
  - Gemini 2.5 Flash LLM API (for content optimization)

## How to Use

### 1. Scrape Articles
Click the "Scrape Articles" button on the main page to fetch articles from BeyondChats blogs. The system will automatically extract and store article content, including title, author, publish date, and full text.

### 2. View Original Articles
Navigate to the "Original" tab to see all scraped articles displayed in a clean card-based layout. Each card shows:
- Article title and author
- Publication date
- Content preview
- Link to original source

### 3. Optimize Articles
Click the "Optimize" button on any original article card to trigger AI-powered optimization. The system will:
- Search for related top-ranking articles
- Extract content from reference sources
- Use AI to regenerate the article with improved formatting and style
- Append reference citations

### 4. View Optimized Articles
Switch to the "Optimized" tab to see all AI-enhanced articles. Optimized articles include:
- Improved content structure and readability
- Professional formatting aligned with top-ranking articles
- Reference citations at the bottom

## Database Schema

### Articles Table
- `id`: UUID (Primary Key)
- `title`: Article title
- `content`: Full article text
- `author`: Article author
- `publish_date`: Publication date
- `source_url`: Original article URL
- `is_optimized`: Boolean flag
- `reference_urls`: Array of reference URLs (for optimized articles)
- `original_article_id`: Link to original article (for optimized versions)
- `created_at`: Creation timestamp
- `updated_at`: Last update timestamp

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
