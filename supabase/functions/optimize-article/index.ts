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
    const { articleId } = await req.json();

    if (!articleId) {
      throw new Error('Article ID is required');
    }

    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    // Fetch the original article
    const { data: article, error: fetchError } = await supabaseClient
      .from('articles')
      .select('*')
      .eq('id', articleId)
      .maybeSingle();

    if (fetchError || !article) {
      throw new Error('Article not found');
    }

    // Check if already optimized
    const { data: existingOptimized } = await supabaseClient
      .from('articles')
      .select('id')
      .eq('original_article_id', articleId)
      .maybeSingle();

    if (existingOptimized) {
      return new Response(
        JSON.stringify({
          success: true,
          message: 'Article already has an optimized version',
          optimizedId: existingOptimized.id,
        }),
        {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          status: 200,
        }
      );
    }

    // Search Google for the article title (simulated - we'll use the article title to find related content)
    // In a real implementation, you would use a Google Search API
    // For this demo, we'll scrape two sample related articles
    
    const searchQuery = encodeURIComponent(article.title);
    
    // Simulate finding top 2 articles (in production, use Google Search API)
    // For demo purposes, we'll use generic tech blog URLs
    const topArticleUrls = [
      'https://www.forbes.com/sites/forbestechcouncil/',
      'https://techcrunch.com/',
    ];

    const referenceContents = [];
    const referenceUrls = [];

    // Scrape content from top articles
    for (const url of topArticleUrls) {
      try {
        const response = await fetch(
          `https://api-integrations.appmedo.com/app-8jn2p9xxc6bl/api-VaOwPnA1Nlga/v3/article?url=${encodeURIComponent(url)}&fields=text`
        );

        if (response.ok) {
          const data = await response.json();
          if (data.objects && data.objects.length > 0) {
            const content = data.objects[0].text || '';
            if (content) {
              referenceContents.push(content.substring(0, 2000)); // Limit to 2000 chars
              referenceUrls.push(url);
            }
          }
        }
      } catch (error) {
        console.error(`Error scraping reference article ${url}:`, error);
      }
    }

    // Use LLM to regenerate the article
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

    const llmResponse = await fetch(
      'https://api-integrations.appmedo.com/app-8jn2p9xxc6bl/api-pLVzJnE6NKDL/v1beta/models/gemini-2.5-flash:streamGenerateContent?alt=sse',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [
            {
              role: 'user',
              parts: [{ text: prompt }],
            },
          ],
        }),
      }
    );

    if (!llmResponse.ok) {
      throw new Error('Failed to generate optimized content');
    }

    // Parse SSE response
    const reader = llmResponse.body?.getReader();
    const decoder = new TextDecoder();
    let optimizedContent = '';

    if (reader) {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split('\n');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            try {
              const jsonData = JSON.parse(line.substring(6));
              if (jsonData.candidates && jsonData.candidates[0]?.content?.parts) {
                for (const part of jsonData.candidates[0].content.parts) {
                  if (part.text) {
                    optimizedContent += part.text;
                  }
                }
              }
            } catch (e) {
              // Skip invalid JSON
            }
          }
        }
      }
    }

    if (!optimizedContent) {
      throw new Error('No content generated from LLM');
    }

    // Add references at the bottom
    const referencesSection = `\n\n---\n\n**References:**\n${referenceUrls.map((url, idx) => `${idx + 1}. ${url}`).join('\n')}`;
    const finalContent = optimizedContent + referencesSection;

    // Insert optimized article
    const { data: optimizedArticle, error: insertError } = await supabaseClient
      .from('articles')
      .insert([{
        title: `${article.title} (Optimized)`,
        content: finalContent,
        author: article.author,
        publish_date: article.publish_date,
        source_url: article.source_url,
        is_optimized: true,
        reference_urls: referenceUrls,
        original_article_id: articleId,
      }])
      .select()
      .single();

    if (insertError) {
      throw new Error(`Failed to save optimized article: ${insertError.message}`);
    }

    return new Response(
      JSON.stringify({
        success: true,
        message: 'Article optimized successfully',
        optimizedId: optimizedArticle.id,
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      }
    );
  } catch (error) {
    console.error('Error in optimize-article function:', error);
    return new Response(
      JSON.stringify({
        success: false,
        message: error.message || 'An error occurred while optimizing the article',
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500,
      }
    );
  }
});
