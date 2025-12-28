# Project Structure Overview

## Directory Structure

```
article-management-system/
├── docs/
│   ├── LARAVEL_API.md          # Complete Laravel backend documentation
│   ├── SETUP_GUIDE.md          # Step-by-step setup instructions
│   └── prd.md                  # Original requirements
│
├── nodejs-automation/
│   ├── .env.example            # Environment configuration template
│   ├── package.json            # NodeJS dependencies
│   ├── README.md               # Automation scripts documentation
│   ├── index.js                # Main automation runner
│   ├── scrape-articles.js      # Article scraping script
│   └── optimize-article.js     # AI optimization script
│
├── src/
│   ├── components/
│   │   └── common/
│   │       └── ArticleCard.tsx # Article display component
│   ├── pages/
│   │   └── ArticlesPage.tsx    # Main articles page
│   ├── services/
│   │   └── laravel-api.ts      # Laravel API client
│   └── types/
│       └── index.ts            # TypeScript interfaces
│
├── .env.example                # React environment template
├── README.md                   # Main project documentation
└── TODO.md                     # Implementation checklist
```

## Component Descriptions

### Laravel Backend (External)
**Location**: Separate Laravel project (to be created)
**Purpose**: RESTful API for CRUD operations
**Key Files**:
- Migration: `create_articles_table.php`
- Model: `Article.php`
- Controller: `ArticleController.php`
- Routes: `api.php`

**Documentation**: `docs/LARAVEL_API.md`

### NodeJS Automation
**Location**: `nodejs-automation/`
**Purpose**: Standalone scripts for scraping and optimization
**Key Scripts**:
- `scrape-articles.js`: Fetches articles from BeyondChats
- `optimize-article.js`: AI-powered content optimization
- `index.js`: Runs both scripts in sequence

**Documentation**: `nodejs-automation/README.md`

### React Frontend
**Location**: `src/`
**Purpose**: User interface for viewing and managing articles
**Key Components**:
- `ArticlesPage.tsx`: Main page with tabs for original/optimized
- `ArticleCard.tsx`: Individual article display card
- `laravel-api.ts`: API service layer

**Documentation**: `README.md`

## Data Flow

### 1. Article Scraping Flow
```
BeyondChats Blogs
       ↓
Webpage Extract API (NodeJS)
       ↓
Laravel API (POST /articles)
       ↓
MySQL Database
       ↓
React Frontend (GET /articles)
       ↓
User Interface
```

### 2. Article Optimization Flow
```
MySQL Database
       ↓
Laravel API (GET /articles)
       ↓
NodeJS Optimization Script
       ↓
Reference Articles (Webpage Extract API)
       ↓
Gemini 2.5 Flash LLM
       ↓
Laravel API (POST /articles)
       ↓
MySQL Database (optimized version)
       ↓
React Frontend (GET /articles?is_optimized=true)
       ↓
User Interface
```

## API Endpoints

### Laravel REST API
- `GET /api/articles` - Get all articles
- `GET /api/articles?is_optimized=true` - Get optimized articles
- `GET /api/articles/{id}` - Get single article
- `POST /api/articles` - Create article
- `PUT /api/articles/{id}` - Update article
- `DELETE /api/articles/{id}` - Delete article
- `GET /api/articles/{id}/optimized` - Get optimized version

### External APIs
- **Webpage Content Extract**: Article content extraction
- **Gemini 2.5 Flash LLM**: AI-powered content optimization

## Database Schema

### articles Table
```sql
- id (UUID, Primary Key)
- title (VARCHAR)
- content (TEXT)
- author (VARCHAR, nullable)
- publish_date (TIMESTAMP, nullable)
- source_url (VARCHAR, nullable)
- is_optimized (BOOLEAN, default: false)
- reference_urls (JSON, nullable)
- original_article_id (UUID, Foreign Key, nullable)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

## Environment Variables

### React Frontend (.env)
```env
VITE_LARAVEL_API_URL=http://localhost:8000/api
```

### NodeJS Automation (nodejs-automation/.env)
```env
LARAVEL_API_URL=http://localhost:8000/api
WEBPAGE_EXTRACT_API_URL=https://api-integrations.appmedo.com/.../article
LLM_API_URL=https://api-integrations.appmedo.com/.../gemini-2.5-flash
BEYONDCHATS_BLOGS_URL=https://beyondchats.com/blogs/
```

### Laravel Backend (.env)
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=article_management
DB_USERNAME=root
DB_PASSWORD=your_password
```

## Quick Start Commands

### 1. Setup Laravel Backend
```bash
composer create-project laravel/laravel article-api
cd article-api
# Copy code from docs/LARAVEL_API.md
php artisan migrate
php artisan serve
```

### 2. Setup NodeJS Automation
```bash
cd nodejs-automation
npm install
cp .env.example .env
# Edit .env with your configuration
```

### 3. Setup React Frontend
```bash
npm install
cp .env.example .env
# Edit .env with Laravel API URL
npm run dev
```

### 4. Run Automation
```bash
cd nodejs-automation
npm run scrape    # Scrape articles
npm run optimize  # Optimize articles
npm start         # Run both
```

## Key Features

### Article Scraping
✅ Automated content extraction from BeyondChats
✅ Duplicate detection
✅ Metadata extraction (title, author, date)
✅ Rate limiting protection

### Article Optimization
✅ AI-powered content regeneration
✅ Style alignment with top-ranking articles
✅ Reference citation
✅ Batch processing support

### User Interface
✅ Professional blue/white color scheme
✅ Card-based responsive layout
✅ Separate tabs for original/optimized
✅ Real-time data fetching
✅ Error handling and loading states

## Technology Stack

- **Backend**: Laravel 10+ (PHP 8.1+)
- **Automation**: Node.js 18+ (ES Modules)
- **Frontend**: React 18 + TypeScript + Vite
- **UI**: shadcn/ui + Tailwind CSS
- **Database**: MySQL 8.0+
- **HTTP Client**: Axios

## Documentation Files

1. **README.md** - Main project overview and setup
2. **docs/LARAVEL_API.md** - Complete Laravel implementation
3. **docs/SETUP_GUIDE.md** - Detailed setup instructions
4. **nodejs-automation/README.md** - Automation scripts guide
5. **TODO.md** - Implementation checklist

## Support

For detailed setup instructions, see:
- `docs/SETUP_GUIDE.md` - Complete setup walkthrough
- `docs/LARAVEL_API.md` - Laravel backend details
- `nodejs-automation/README.md` - Automation usage

## License
MIT
