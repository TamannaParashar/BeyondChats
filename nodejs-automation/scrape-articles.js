import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const LARAVEL_API_URL = process.env.LARAVEL_API_URL || 'http://localhost:8000/api';
const WEBPAGE_EXTRACT_API_URL = process.env.WEBPAGE_EXTRACT_API_URL;
const BEYONDCHATS_BLOGS_URL = process.env.BEYONDCHATS_BLOGS_URL || 'https://beyondchats.com/blogs/';

/**
 * Scrape articles from BeyondChats blogs
 */
async function scrapeArticles() {
  console.log('🚀 Starting article scraping from BeyondChats...\n');

  try {
    // Sample article URLs from BeyondChats
    // In production, you would parse the blogs page to find these dynamically
    const sampleArticleUrls = [
      'https://beyondchats.com/blogs/chatbot-for-customer-support',
      'https://beyondchats.com/blogs/ai-chatbot-for-website',
      'https://beyondchats.com/blogs/whatsapp-chatbot',
      'https://beyondchats.com/blogs/customer-support-automation',
      'https://beyondchats.com/blogs/conversational-ai',
    ];

    let scrapedCount = 0;
    let skippedCount = 0;

    for (const articleUrl of sampleArticleUrls) {
      try {
        console.log(`📄 Scraping: ${articleUrl}`);

        // Check if article already exists in database
        const existingArticles = await axios.get(`${LARAVEL_API_URL}/articles`);
        const exists = existingArticles.data.data.some(
          article => article.source_url === articleUrl
        );

        if (exists) {
          console.log(`⏭️  Article already exists, skipping...\n`);
          skippedCount++;
          continue;
        }

        // Extract article content using Webpage Content Extract API
        const extractResponse = await axios.get(
          `${WEBPAGE_EXTRACT_API_URL}?url=${encodeURIComponent(articleUrl)}&fields=title,text,author,date`
        );

        if (extractResponse.data.objects && extractResponse.data.objects.length > 0) {
          const article = extractResponse.data.objects[0];

          // Save article to Laravel API
          const saveResponse = await axios.post(`${LARAVEL_API_URL}/articles`, {
            title: article.title || 'Untitled',
            content: article.text || '',
            author: article.author || null,
            publish_date: article.date || null,
            source_url: articleUrl,
            is_optimized: false,
            reference_urls: null,
            original_article_id: null,
          });

          if (saveResponse.data.success) {
            console.log(`✅ Successfully scraped and saved: ${article.title}`);
            console.log(`   ID: ${saveResponse.data.data.id}\n`);
            scrapedCount++;
          }
        } else {
          console.log(`⚠️  No content extracted from ${articleUrl}\n`);
        }
      } catch (error) {
        console.error(`❌ Error processing ${articleUrl}:`, error.message);
        console.log('');
      }

      // Add delay to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 1000));
    }

    console.log('\n📊 Scraping Summary:');
    console.log(`   ✅ Successfully scraped: ${scrapedCount} articles`);
    console.log(`   ⏭️  Skipped (already exists): ${skippedCount} articles`);
    console.log(`   📝 Total processed: ${sampleArticleUrls.length} URLs\n`);

    return {
      success: true,
      scraped: scrapedCount,
      skipped: skippedCount,
      total: sampleArticleUrls.length,
    };
  } catch (error) {
    console.error('❌ Fatal error during scraping:', error.message);
    return {
      success: false,
      error: error.message,
    };
  }
}

// Run if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
  scrapeArticles()
    .then(result => {
      if (result.success) {
        console.log('✨ Scraping completed successfully!');
        process.exit(0);
      } else {
        console.error('💥 Scraping failed!');
        process.exit(1);
      }
    })
    .catch(error => {
      console.error('💥 Unexpected error:', error);
      process.exit(1);
    });
}

export default scrapeArticles;
