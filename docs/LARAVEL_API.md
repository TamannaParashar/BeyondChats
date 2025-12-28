# Laravel Backend API Documentation

## Overview
This document describes the Laravel REST API endpoints required for the Article Management and Optimization System.

## Base URL
```
http://localhost:8000/api
```

## Database Schema

### Articles Table Migration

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

## API Endpoints

### 1. Get All Articles
**GET** `/articles`

**Query Parameters:**
- `is_optimized` (optional): boolean - Filter by optimization status

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "title": "Article Title",
      "content": "Article content...",
      "author": "Author Name",
      "publish_date": "2024-01-01T00:00:00Z",
      "source_url": "https://example.com/article",
      "is_optimized": false,
      "reference_urls": null,
      "original_article_id": null,
      "created_at": "2024-01-01T00:00:00Z",
      "updated_at": "2024-01-01T00:00:00Z"
    }
  ]
}
```

### 2. Get Single Article
**GET** `/articles/{id}`

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "title": "Article Title",
    "content": "Article content...",
    "author": "Author Name",
    "publish_date": "2024-01-01T00:00:00Z",
    "source_url": "https://example.com/article",
    "is_optimized": false,
    "reference_urls": null,
    "original_article_id": null,
    "created_at": "2024-01-01T00:00:00Z",
    "updated_at": "2024-01-01T00:00:00Z"
  }
}
```

### 3. Create Article
**POST** `/articles`

**Request Body:**
```json
{
  "title": "Article Title",
  "content": "Article content...",
  "author": "Author Name",
  "publish_date": "2024-01-01T00:00:00Z",
  "source_url": "https://example.com/article",
  "is_optimized": false,
  "reference_urls": null,
  "original_article_id": null
}
```

**Response:**
```json
{
  "success": true,
  "message": "Article created successfully",
  "data": {
    "id": "uuid",
    "title": "Article Title",
    "content": "Article content...",
    "author": "Author Name",
    "publish_date": "2024-01-01T00:00:00Z",
    "source_url": "https://example.com/article",
    "is_optimized": false,
    "reference_urls": null,
    "original_article_id": null,
    "created_at": "2024-01-01T00:00:00Z",
    "updated_at": "2024-01-01T00:00:00Z"
  }
}
```

### 4. Update Article
**PUT** `/articles/{id}`

**Request Body:**
```json
{
  "title": "Updated Title",
  "content": "Updated content..."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Article updated successfully",
  "data": {
    "id": "uuid",
    "title": "Updated Title",
    "content": "Updated content...",
    "author": "Author Name",
    "publish_date": "2024-01-01T00:00:00Z",
    "source_url": "https://example.com/article",
    "is_optimized": false,
    "reference_urls": null,
    "original_article_id": null,
    "created_at": "2024-01-01T00:00:00Z",
    "updated_at": "2024-01-01T12:00:00Z"
  }
}
```

### 5. Delete Article
**DELETE** `/articles/{id}`

**Response:**
```json
{
  "success": true,
  "message": "Article deleted successfully"
}
```

### 6. Get Optimized Article
**GET** `/articles/{id}/optimized`

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "title": "Article Title (Optimized)",
    "content": "Optimized content...",
    "author": "Author Name",
    "publish_date": "2024-01-01T00:00:00Z",
    "source_url": "https://example.com/article",
    "is_optimized": true,
    "reference_urls": ["https://ref1.com", "https://ref2.com"],
    "original_article_id": "original-uuid",
    "created_at": "2024-01-01T00:00:00Z",
    "updated_at": "2024-01-01T00:00:00Z"
  }
}
```

## Laravel Controller Example

```php
<?php

namespace App\Http\Controllers;

use App\Models\Article;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class ArticleController extends Controller
{
    public function index(Request $request)
    {
        $query = Article::query()->orderBy('created_at', 'desc');
        
        if ($request->has('is_optimized')) {
            $query->where('is_optimized', $request->boolean('is_optimized'));
        }
        
        $articles = $query->get();
        
        return response()->json([
            'success' => true,
            'data' => $articles
        ]);
    }
    
    public function show($id)
    {
        $article = Article::find($id);
        
        if (!$article) {
            return response()->json([
                'success' => false,
                'message' => 'Article not found'
            ], 404);
        }
        
        return response()->json([
            'success' => true,
            'data' => $article
        ]);
    }
    
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string',
            'content' => 'required|string',
            'author' => 'nullable|string',
            'publish_date' => 'nullable|date',
            'source_url' => 'nullable|url',
            'is_optimized' => 'boolean',
            'reference_urls' => 'nullable|array',
            'original_article_id' => 'nullable|uuid'
        ]);
        
        $article = Article::create([
            'id' => Str::uuid(),
            ...$validated
        ]);
        
        return response()->json([
            'success' => true,
            'message' => 'Article created successfully',
            'data' => $article
        ], 201);
    }
    
    public function update(Request $request, $id)
    {
        $article = Article::find($id);
        
        if (!$article) {
            return response()->json([
                'success' => false,
                'message' => 'Article not found'
            ], 404);
        }
        
        $validated = $request->validate([
            'title' => 'sometimes|string',
            'content' => 'sometimes|string',
            'author' => 'nullable|string',
            'publish_date' => 'nullable|date',
            'source_url' => 'nullable|url',
            'is_optimized' => 'boolean',
            'reference_urls' => 'nullable|array',
            'original_article_id' => 'nullable|uuid'
        ]);
        
        $article->update($validated);
        
        return response()->json([
            'success' => true,
            'message' => 'Article updated successfully',
            'data' => $article
        ]);
    }
    
    public function destroy($id)
    {
        $article = Article::find($id);
        
        if (!$article) {
            return response()->json([
                'success' => false,
                'message' => 'Article not found'
            ], 404);
        }
        
        $article->delete();
        
        return response()->json([
            'success' => true,
            'message' => 'Article deleted successfully'
        ]);
    }
    
    public function getOptimized($id)
    {
        $optimized = Article::where('original_article_id', $id)
                           ->where('is_optimized', true)
                           ->first();
        
        if (!$optimized) {
            return response()->json([
                'success' => false,
                'message' => 'Optimized article not found'
            ], 404);
        }
        
        return response()->json([
            'success' => true,
            'data' => $optimized
        ]);
    }
}
```

## Laravel Model Example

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

## Routes Configuration

```php
<?php

use App\Http\Controllers\ArticleController;
use Illuminate\Support\Facades\Route;

Route::prefix('api')->group(function () {
    Route::get('/articles', [ArticleController::class, 'index']);
    Route::get('/articles/{id}', [ArticleController::class, 'show']);
    Route::post('/articles', [ArticleController::class, 'store']);
    Route::put('/articles/{id}', [ArticleController::class, 'update']);
    Route::delete('/articles/{id}', [ArticleController::class, 'destroy']);
    Route::get('/articles/{id}/optimized', [ArticleController::class, 'getOptimized']);
});
```

## CORS Configuration

Add to `config/cors.php`:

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

## Setup Instructions

1. Create a new Laravel project:
```bash
composer create-project laravel/laravel article-api
cd article-api
```

2. Configure database in `.env`:
```
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=article_management
DB_USERNAME=root
DB_PASSWORD=
```

3. Create migration:
```bash
php artisan make:migration create_articles_table
```

4. Create model and controller:
```bash
php artisan make:model Article
php artisan make:controller ArticleController
```

5. Run migrations:
```bash
php artisan migrate
```

6. Start Laravel server:
```bash
php artisan serve
```

The API will be available at `http://localhost:8000/api`
