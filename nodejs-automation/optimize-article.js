import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const LARAVEL_API_URL = process.env.LARAVEL_API_URL || 'http://localhost:8000/api';
const WEBPAGE_EXTRACT_API_URL = process.env.WEBPAGE_EXTRACT_API_URL;
const LLM_API_URL = process.env.LLM_API_URL;

/**
 * Parse SSE (Server-Sent Events) stream
 */
function parseSSEStream(data) {
  const lines = data.split('\n');
  let content = '';

  for (const line of lines) {
    if (line.startsWith('data: ')) {
      try {
        const jsonData = JSON.parse(line.substring(6));
        if (jsonData.candidates && jsonData.candidates[0]?.content?.parts) {
          for (const part of jsonData.candidates[0].content.parts) {
            if (part.text) {
              content += part.text;
            }
          }
        }
      } catch (e) {
        // Skip invalid JSON
      }
    }
  }

  return content;
}

/**
 * Optimize a single article using AI
 */
async function optimizeArticle(articleId) {
  console.log(`🤖 Starting optimization for article ID: ${articleId}\n`);

  try {
    // Fetch the original article
    console.log('📥 Fetching original article...');
    const articleResponse = await axios.get(`${LARAVEL_API_URL}/articles/${articleId}`);

    if (!articleResponse.data.success) {
      throw new Error('Article not found');
    }

    const article = articleResponse.data.data;
    console.log(`✅ Found article: "${article.title}"\n`);

    // Check if already optimized
    try {
      const optimizedResponse = await axios.get(
        `${LARAVEL_API_URL}/articles/${articleId}/optimized`
      );
      if (optimizedResponse.data.success) {
        console.log('⚠️  Article already has an optimized version');
        console.log(`   Optimized ID: ${optimizedResponse.data.data.id}\n`);
        return {
          success: true,
          message: 'Article already optimized',
          optimizedId: optimizedResponse.data.data.id,
        };
      }
    } catch (error) {
      // No optimized version exists, continue
    }

    // Simulate finding top articles (in production, use Google Search API)
    console.log('🔍 Searching for reference articles...');
    const topArticleUrls = [
      'https://www.forbes.com/sites/forbestechcouncil/',
      'https://techcrunch.com/',
    ];

    const referenceContents = [];
    const referenceUrls = [];

    // Scrape content from top articles
    for (const url of topArticleUrls) {
      try {
        console.log(`   📄 Extracting content from: ${url}`);
        const response = await axios.get(
          `${WEBPAGE_EXTRACT_API_URL}?url=${encodeURIComponent(url)}&fields=text`
        );

        if (response.data.objects && response.data.objects.length > 0) {
          const content = response.data.objects[0].text || '';
          if (content) {
            referenceContents.push(content.substring(0, 2000)); // Limit to 2000 chars
            referenceUrls.push(url);
            console.log(`   ✅ Extracted ${content.length} characters`);
          }
        }
      } catch (error) {
        console.error(`   ❌ Error extracting from ${url}:`, error.message);
      }
    }

    console.log(`\n✅ Collected ${referenceUrls.length} reference articles\n`);

    // Generate optimized content using LLM
    console.log('🧠 Generating optimized content with AI...');
    const prompt = `You are an expert content writer. I need you to rewrite and optimize the following article.

Original Article Title: ${article.title}
Original Article Content:
${article.content}

Reference Articles for Style and Format:
${referenceContents.map((content, idx) => `Reference ${idx + 1}:\n${content}`).join('\n\n')}

Please rewrite the original article with:
1. Similar formatting and structure to the reference articles
2. Improved clarity and readability
3. Professional tone
4. SEO-optimized content
5. Keep the core message and information from the original

Provide only the rewritten article content without any preamble or explanation.`;

    const llmResponse = await axios.post(
      LLM_API_URL,
      {
        contents: [
          {
            role: 'user',
            parts: [{ text: prompt }],
          },
        ],
      },
      {
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );

    // Parse the SSE response
    const optimizedContent = parseSSEStream(llmResponse.data);

    if (!optimizedContent) {
      throw new Error('No content generated from LLM');
    }

    console.log(`✅ Generated ${optimizedContent.length} characters of optimized content\n`);

    // Add references at the bottom
    const referencesSection = `\n\n---\n\n**References:**\n${referenceUrls.map((url, idx) => `${idx + 1}. ${url}`).join('\n')}`;
    const finalContent = optimizedContent + referencesSection;

    // Save optimized article to Laravel API
    console.log('💾 Saving optimized article...');
    const saveResponse = await axios.post(`${LARAVEL_API_URL}/articles`, {
      title: `${article.title} (Optimized)`,
      content: finalContent,
      author: article.author,
      publish_date: article.publish_date,
      source_url: article.source_url,
      is_optimized: true,
      reference_urls: referenceUrls,
      original_article_id: articleId,
    });

    if (saveResponse.data.success) {
      console.log('✅ Optimized article saved successfully!');
      console.log(`   Optimized ID: ${saveResponse.data.data.id}\n`);

      return {
        success: true,
        message: 'Article optimized successfully',
        optimizedId: saveResponse.data.data.id,
      };
    } else {
      throw new Error('Failed to save optimized article');
    }
  } catch (error) {
    console.error('❌ Error during optimization:', error.message);
    return {
      success: false,
      error: error.message,
    };
  }
}

/**
 * Optimize all unoptimized articles
 */
async function optimizeAllArticles() {
  console.log('🚀 Starting batch optimization...\n');

  try {
    // Fetch all original (non-optimized) articles
    const articlesResponse = await axios.get(
      `${LARAVEL_API_URL}/articles?is_optimized=false`
    );

    if (!articlesResponse.data.success) {
      throw new Error('Failed to fetch articles');
    }

    const articles = articlesResponse.data.data;
    console.log(`📊 Found ${articles.length} articles to optimize\n`);

    let successCount = 0;
    let failCount = 0;

    for (const article of articles) {
      console.log(`\n${'='.repeat(60)}`);
      console.log(`Processing: ${article.title}`);
      console.log('='.repeat(60));

      const result = await optimizeArticle(article.id);

      if (result.success) {
        successCount++;
      } else {
        failCount++;
      }

      // Add delay between optimizations
      await new Promise(resolve => setTimeout(resolve, 2000));
    }

    console.log('\n\n📊 Optimization Summary:');
    console.log(`   ✅ Successfully optimized: ${successCount} articles`);
    console.log(`   ❌ Failed: ${failCount} articles`);
    console.log(`   📝 Total processed: ${articles.length} articles\n`);

    return {
      success: true,
      optimized: successCount,
      failed: failCount,
      total: articles.length,
    };
  } catch (error) {
    console.error('❌ Fatal error during batch optimization:', error.message);
    return {
      success: false,
      error: error.message,
    };
  }
}

// Run if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
  const articleId = process.argv[2];

  if (articleId) {
    // Optimize single article
    optimizeArticle(articleId)
      .then(result => {
        if (result.success) {
          console.log('✨ Optimization completed successfully!');
          process.exit(0);
        } else {
          console.error('💥 Optimization failed!');
          process.exit(1);
        }
      })
      .catch(error => {
        console.error('💥 Unexpected error:', error);
        process.exit(1);
      });
  } else {
    // Optimize all articles
    optimizeAllArticles()
      .then(result => {
        if (result.success) {
          console.log('✨ Batch optimization completed!');
          process.exit(0);
        } else {
          console.error('💥 Batch optimization failed!');
          process.exit(1);
        }
      })
      .catch(error => {
        console.error('💥 Unexpected error:', error);
        process.exit(1);
      });
  }
}

export { optimizeArticle, optimizeAllArticles };
