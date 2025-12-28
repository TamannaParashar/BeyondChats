# Complete Setup and Deployment Guide

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                   Article Management System                  │
└─────────────────────────────────────────────────────────────┘

┌──────────────┐      ┌──────────────┐      ┌──────────────┐
│   Laravel    │◄────►│   NodeJS     │◄────►│    React     │
│   Backend    │      │  Automation  │      │   Frontend   │
│  (Port 8000) │      │   Scripts    │      │  (Port 5173) │
└──────────────┘      └──────────────┘      └──────────────┘
       │                     │                      │
       │                     │                      │
       ▼                     ▼                      ▼
┌──────────────┐      ┌──────────────┐      ┌──────────────┐
│    MySQL     │      │  External    │      │   Browser    │
│   Database   │      │    APIs      │      │     UI       │
└──────────────┘      └──────────────┘      └──────────────┘
```

## Prerequisites

### Required Software
- **PHP**: >= 8.1
- **Composer**: Latest version
- **Node.js**: >= 18.0
- **npm**: >= 9.0
- **MySQL**: >= 8.0

### Check Versions
```bash
php --version
composer --version
node --version
npm --version
mysql --version
```

## Part 1: Laravel Backend Setup

### Step 1: Create Laravel Project
```bash
# Create new Laravel project
composer create-project laravel/laravel article-api

# Navigate to project
cd article-api
```

### Step 2: Configure Database
Edit `.env` file:
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=article_management
DB_USERNAME=root
DB_PASSWORD=your_password
```

Create database:
```bash
mysql -u root -p
CREATE DATABASE article_management;
EXIT;
```

### Step 3: Create Migration
```bash
php artisan make:migration create_articles_table
```

Edit `database/migrations/YYYY_MM_DD_HHMMSS_create_articles_table.php`:
```php
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('articles', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('title');
            $table->text('content');
            $table->string('author')->nullable();
            $table->timestamp('publish_date')->nullable();
            $table->string('source_url')->nullable();
            $table->boolean('is_optimized')->default(false);
            $table->json('reference_urls')->nullable();
            $table->uuid('original_article_id')->nullable();
            $table->timestamps();
            
            $table->foreign('original_article_id')
                  ->references('id')
                  ->on('articles')
                  ->onDelete('cascade');
            
            $table->index('is_optimized');
            $table->index('original_article_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('articles');
    }
};
```

### Step 4: Create Model
```bash
php artisan make:model Article
```

Edit `app/Models/Article.php`:
```php
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class Article extends Model
{
    use HasUuids;
    
    protected $fillable = [
        'title',
        'content',
        'author',
        'publish_date',
        'source_url',
        'is_optimized',
        'reference_urls',
        'original_article_id'
    ];
    
    protected $casts = [
        'is_optimized' => 'boolean',
        'reference_urls' => 'array',
        'publish_date' => 'datetime',
        'created_at' => 'datetime',
        'updated_at' => 'datetime'
    ];
    
    public function originalArticle()
    {
        return $this->belongsTo(Article::class, 'original_article_id');
    }
    
    public function optimizedVersion()
    {
        return $this->hasOne(Article::class, 'original_article_id');
    }
}
```

### Step 5: Create Controller
```bash
php artisan make:controller ArticleController
```

Copy the controller code from `docs/LARAVEL_API.md` into `app/Http/Controllers/ArticleController.php`

### Step 6: Configure Routes
Edit `routes/api.php`:
```php
<?php

use App\Http\Controllers\ArticleController;
use Illuminate\Support\Facades\Route;

Route::get('/articles', [ArticleController::class, 'index']);
Route::get('/articles/{id}', [ArticleController::class, 'show']);
Route::post('/articles', [ArticleController::class, 'store']);
Route::put('/articles/{id}', [ArticleController::class, 'update']);
Route::delete('/articles/{id}', [ArticleController::class, 'destroy']);
Route::get('/articles/{id}/optimized', [ArticleController::class, 'getOptimized']);
```

### Step 7: Configure CORS
Edit `config/cors.php`:
```php
<?php

return [
    'paths' => ['api/*'],
    'allowed_methods' => ['*'],
    'allowed_origins' => ['http://localhost:5173', 'http://127.0.0.1:5173'],
    'allowed_origins_patterns' => [],
    'allowed_headers' => ['*'],
    'exposed_headers' => [],
    'max_age' => 0,
    'supports_credentials' => false,
];
```

### Step 8: Run Migrations
```bash
php artisan migrate
```

### Step 9: Start Laravel Server
```bash
php artisan serve
```

Laravel API is now running at `http://localhost:8000/api`

## Part 2: NodeJS Automation Setup

### Step 1: Navigate to Automation Directory
```bash
cd /path/to/project/nodejs-automation
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Configure Environment
```bash
cp .env.example .env
```

Edit `.env`:
```env
LARAVEL_API_URL=http://localhost:8000/api
WEBPAGE_EXTRACT_API_URL=https://api-integrations.appmedo.com/app-8jn2p9xxc6bl/api-VaOwPnA1Nlga/v3/article
LLM_API_URL=https://api-integrations.appmedo.com/app-8jn2p9xxc6bl/api-pLVzJnE6NKDL/v1beta/models/gemini-2.5-flash:streamGenerateContent?alt=sse
BEYONDCHATS_BLOGS_URL=https://beyondchats.com/blogs/
```

### Step 4: Test Scripts
```bash
# Test scraping
npm run scrape

# Test optimization (after scraping)
npm run optimize

# Run full automation
npm start
```

## Part 3: React Frontend Setup

### Step 1: Navigate to Project Root
```bash
cd /path/to/project
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Configure Environment
```bash
cp .env.example .env
```

Edit `.env`:
```env
VITE_LARAVEL_API_URL=http://localhost:8000/api
```

### Step 4: Start Development Server
```bash
npm run dev
```

React app is now running at `http://localhost:5173`

## Complete Workflow

### 1. Start All Services

**Terminal 1 - Laravel Backend:**
```bash
cd article-api
php artisan serve
```

**Terminal 2 - React Frontend:**
```bash
cd /path/to/project
npm run dev
```

### 2. Scrape Articles

**Terminal 3 - NodeJS Automation:**
```bash
cd nodejs-automation
npm run scrape
```

Expected output:
```
🚀 Starting article scraping from BeyondChats...

📄 Scraping: https://beyondchats.com/blogs/chatbot-for-customer-support
✅ Successfully scraped and saved: Chatbot for Customer Support
   ID: 123e4567-e89b-12d3-a456-426614174000

📊 Scraping Summary:
   ✅ Successfully scraped: 5 articles
   ⏭️  Skipped (already exists): 0 articles
   📝 Total processed: 5 URLs
```

### 3. View Articles in Frontend

Open browser to `http://localhost:5173`
- Click "Refresh" button to load articles
- View articles in "Original" tab

### 4. Optimize Articles

**Terminal 3:**
```bash
# Optimize all articles
npm run optimize

# Or optimize specific article
node optimize-article.js <article-id>
```

Expected output:
```
🤖 Starting optimization for article ID: 123e4567-e89b-12d3-a456-426614174000

📥 Fetching original article...
✅ Found article: "Chatbot for Customer Support"

🔍 Searching for reference articles...
✅ Collected 2 reference articles

🧠 Generating optimized content with AI...
✅ Generated 3500 characters of optimized content

💾 Saving optimized article...
✅ Optimized article saved successfully!
```

### 5. View Optimized Articles

In browser:
- Click "Refresh" button
- Switch to "Optimized" tab
- View AI-enhanced articles with references

## Troubleshooting

### Laravel Issues

**Error: Connection refused**
```bash
# Check if Laravel is running
php artisan serve

# Check database connection
php artisan migrate:status
```

**Error: CORS issues**
```bash
# Clear config cache
php artisan config:clear

# Verify CORS settings in config/cors.php
```

### NodeJS Issues

**Error: Cannot connect to Laravel API**
```bash
# Verify Laravel is running
curl http://localhost:8000/api/articles

# Check .env configuration
cat .env
```

**Error: API rate limiting**
- Increase delays in scripts
- Wait before retrying

### React Issues

**Error: Network error**
```bash
# Verify Laravel API URL in .env
echo $VITE_LARAVEL_API_URL

# Restart dev server
npm run dev
```

**Error: No articles showing**
- Check browser console for errors
- Verify Laravel API is accessible
- Run scraping script first

## Testing the System

### 1. Test Laravel API
```bash
# Get all articles
curl http://localhost:8000/api/articles

# Get single article
curl http://localhost:8000/api/articles/{id}

# Create article
curl -X POST http://localhost:8000/api/articles \
  -H "Content-Type: application/json" \
  -d '{"title":"Test","content":"Test content"}'
```

### 2. Test NodeJS Scripts
```bash
cd nodejs-automation

# Test scraping
npm run scrape

# Test optimization
npm run optimize
```

### 3. Test React Frontend
- Open `http://localhost:5173`
- Click "Refresh" to load articles
- Verify articles display correctly
- Check both Original and Optimized tabs

## Production Deployment

### Laravel Backend
```bash
# Optimize for production
php artisan config:cache
php artisan route:cache
php artisan view:cache

# Set environment to production
APP_ENV=production
APP_DEBUG=false
```

### React Frontend
```bash
# Build for production
npm run build

# Serve with nginx or Apache
```

### NodeJS Automation
```bash
# Run as cron job
0 */6 * * * cd /path/to/nodejs-automation && npm start
```

## Support and Documentation

- **Laravel API Documentation**: `docs/LARAVEL_API.md`
- **NodeJS Automation Guide**: `nodejs-automation/README.md`
- **Main README**: `README.md`

## License
MIT
