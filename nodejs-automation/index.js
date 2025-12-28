import scrapeArticles from './scrape-articles.js';
import { optimizeAllArticles } from './optimize-article.js';

/**
 * Main automation script
 * Runs scraping followed by optimization
 */
async function main() {
  console.log('╔════════════════════════════════════════════════════════════╗');
  console.log('║   Article Management & Optimization Automation System     ║');
  console.log('╚════════════════════════════════════════════════════════════╝\n');

  try {
    // Step 1: Scrape articles
    console.log('📥 PHASE 1: Article Scraping');
    console.log('─'.repeat(60));
    const scrapeResult = await scrapeArticles();

    if (!scrapeResult.success) {
      console.error('\n❌ Scraping failed. Aborting automation.\n');
      process.exit(1);
    }

    console.log('\n✅ Scraping phase completed!\n');

    // Wait before starting optimization
    console.log('⏳ Waiting 3 seconds before starting optimization...\n');
    await new Promise(resolve => setTimeout(resolve, 3000));

    // Step 2: Optimize articles
    console.log('🤖 PHASE 2: Article Optimization');
    console.log('─'.repeat(60));
    const optimizeResult = await optimizeAllArticles();

    if (!optimizeResult.success) {
      console.error('\n❌ Optimization failed.\n');
      process.exit(1);
    }

    console.log('\n✅ Optimization phase completed!\n');

    // Final summary
    console.log('╔════════════════════════════════════════════════════════════╗');
    console.log('║                    AUTOMATION COMPLETE                     ║');
    console.log('╚════════════════════════════════════════════════════════════╝');
    console.log('\n📊 Final Summary:');
    console.log(`   📥 Articles Scraped: ${scrapeResult.scraped}`);
    console.log(`   🤖 Articles Optimized: ${optimizeResult.optimized}`);
    console.log(`   ⏭️  Articles Skipped: ${scrapeResult.skipped}`);
    console.log(`   ❌ Optimization Failures: ${optimizeResult.failed}\n`);

    console.log('✨ All automation tasks completed successfully!\n');
    process.exit(0);
  } catch (error) {
    console.error('\n💥 Fatal error in automation:', error.message);
    console.error(error.stack);
    process.exit(1);
  }
}

// Run the main automation
main();
