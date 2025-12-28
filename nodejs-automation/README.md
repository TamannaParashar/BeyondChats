# NodeJS Automation Scripts

## Overview
This directory contains NodeJS automation scripts for article scraping and AI-powered optimization.

## Prerequisites
- Node.js >= 18.0.0
- npm or yarn
- Laravel API running on http://localhost:8000

## Installation

1. Navigate to the nodejs-automation directory:
```bash
cd nodejs-automation
```

2. Install dependencies:
```bash
npm install
```

3. Create environment configuration:
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
```env
LARAVEL_API_URL=http://localhost:8000/api
WEBPAGE_EXTRACT_API_URL=https://api-integrations.appmedo.com/app-8jn2p9xxc6bl/api-VaOwPnA1Nlga/v3/article
LLM_API_URL=https://api-integrations.appmedo.com/app-8jn2p9xxc6bl/api-pLVzJnE6NKDL/v1beta/models/gemini-2.5-flash:streamGenerateContent?alt=sse
BEYONDCHATS_BLOGS_URL=https://beyondchats.com/blogs/
```

## Usage

### Run Full Automation (Scrape + Optimize)
```bash
npm start
```
This will:
1. Scrape articles from BeyondChats blogs
2. Save them to the Laravel API
3. Optimize all unoptimized articles using AI
4. Save optimized versions with references

### Scrape Articles Only
```bash
npm run scrape
```
Fetches articles from BeyondChats and saves them to the database via Laravel API.

### Optimize Articles
```bash
# Optimize all unoptimized articles
npm run optimize

# Optimize a specific article by ID
node optimize-article.js <article-id>
```

## Scripts Description

### `index.js`
Main automation script that runs both scraping and optimization in sequence.

### `scrape-articles.js`
- Fetches articles from BeyondChats blogs
- Extracts content using Webpage Content Extract API
- Saves articles to Laravel API
- Skips articles that already exist

### `optimize-article.js`
- Fetches original articles from Laravel API
- Searches for reference articles (simulated Google search)
- Extracts content from top-ranking articles
- Uses Gemini 2.5 Flash LLM to regenerate optimized content
- Appends reference citations
- Saves optimized version to Laravel API

## Features

### Article Scraping
- ✅ Automatic content extraction from BeyondChats blogs
- ✅ Duplicate detection (skips existing articles)
- ✅ Metadata extraction (title, author, publish date)
- ✅ Rate limiting to avoid API throttling

### Article Optimization
- ✅ AI-powered content regeneration
- ✅ Style alignment with top-ranking articles
- ✅ Reference citation appending
- ✅ Batch processing support
- ✅ Single article optimization support

### Error Handling
- ✅ Comprehensive error logging
- ✅ Graceful failure handling
- ✅ Detailed progress reporting
- ✅ Summary statistics

## Example Output

### Scraping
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

### Optimization
```
🤖 Starting optimization for article ID: 123e4567-e89b-12d3-a456-426614174000

📥 Fetching original article...
✅ Found article: "Chatbot for Customer Support"

🔍 Searching for reference articles...
   📄 Extracting content from: https://www.forbes.com/sites/forbestechcouncil/
   ✅ Extracted 2000 characters

🧠 Generating optimized content with AI...
✅ Generated 3500 characters of optimized content

💾 Saving optimized article...
✅ Optimized article saved successfully!
   Optimized ID: 987fcdeb-51a2-43f1-9876-543210987654
```

## Troubleshooting

### Connection Refused
Ensure Laravel API is running:
```bash
cd /path/to/laravel-project
php artisan serve
```

### API Rate Limiting
The scripts include built-in delays. If you encounter rate limiting:
- Increase delays in the scripts
- Reduce batch size
- Contact API provider for rate limit increase

### Missing Dependencies
```bash
npm install
```

### Environment Variables Not Loaded
Ensure `.env` file exists in the nodejs-automation directory.

## Development

### Adding New Article Sources
Edit `scrape-articles.js` and add URLs to the `sampleArticleUrls` array.

### Customizing Optimization Prompt
Edit the `prompt` variable in `optimize-article.js` to adjust AI behavior.

### Changing Reference Sources
Modify the `topArticleUrls` array in `optimize-article.js`.

## API Integration

### Laravel API Endpoints Used
- `GET /api/articles` - Fetch all articles
- `GET /api/articles/{id}` - Fetch single article
- `POST /api/articles` - Create new article
- `GET /api/articles/{id}/optimized` - Get optimized version

### External APIs Used
- **Webpage Content Extract API**: Article content extraction
- **Gemini 2.5 Flash LLM API**: AI-powered content optimization

## License
MIT
