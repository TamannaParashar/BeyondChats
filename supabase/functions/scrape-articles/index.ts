import { createClient } from 'jsr:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    // BeyondChats blogs URL
    const blogsUrl = 'https://beyondchats.com/blogs/';
    
    // First, extract the blogs page to find article links
    const extractBlogsResponse = await fetch(
      `https://api-integrations.appmedo.com/app-8jn2p9xxc6bl/api-VaOwPnA1Nlga/v3/article?url=${encodeURIComponent(blogsUrl)}`
    );

    if (!extractBlogsResponse.ok) {
      throw new Error('Failed to fetch blogs page');
    }

    const blogsData = await extractBlogsResponse.json();
    
    // For this demo, we'll scrape a few sample articles from BeyondChats
    // In a real scenario, you would parse the blogs page to find article links
    const sampleArticleUrls = [
      'https://beyondchats.com/blogs/chatbot-for-customer-support',
      'https://beyondchats.com/blogs/ai-chatbot-for-website',
      'https://beyondchats.com/blogs/whatsapp-chatbot',
      'https://beyondchats.com/blogs/customer-support-automation',
      'https://beyondchats.com/blogs/conversational-ai',
    ];

    const scrapedArticles = [];

    // Scrape each article
    for (const articleUrl of sampleArticleUrls) {
      try {
        const response = await fetch(
          `https://api-integrations.appmedo.com/app-8jn2p9xxc6bl/api-VaOwPnA1Nlga/v3/article?url=${encodeURIComponent(articleUrl)}&fields=title,text,author,date`
        );

        if (!response.ok) {
          console.error(`Failed to scrape article: ${articleUrl}`);
          continue;
        }

        const articleData = await response.json();
        
        if (articleData.objects && articleData.objects.length > 0) {
          const article = articleData.objects[0];
          
          // Check if article already exists
          const { data: existing } = await supabaseClient
            .from('articles')
            .select('id')
            .eq('source_url', articleUrl)
            .maybeSingle();

          if (!existing) {
            // Insert new article
            const { data: inserted, error: insertError } = await supabaseClient
              .from('articles')
              .insert([{
                title: article.title || 'Untitled',
                content: article.text || '',
                author: article.author || null,
                publish_date: article.date || null,
                source_url: articleUrl,
                is_optimized: false,
                reference_urls: null,
                original_article_id: null,
              }])
              .select()
              .single();

            if (insertError) {
              console.error('Error inserting article:', insertError);
            } else {
              scrapedArticles.push(inserted);
            }
          }
        }
      } catch (error) {
        console.error(`Error processing article ${articleUrl}:`, error);
      }
    }

    return new Response(
      JSON.stringify({
        success: true,
        message: `Successfully scraped ${scrapedArticles.length} articles`,
        count: scrapedArticles.length,
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      }
    );
  } catch (error) {
    console.error('Error in scrape-articles function:', error);
    return new Response(
      JSON.stringify({
        success: false,
        message: error.message || 'An error occurred while scraping articles',
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500,
      }
    );
  }
});
