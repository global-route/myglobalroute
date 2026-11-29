/**
 * Featured Videos Section
 * Populates videos from blog-posts.json with video metadata
 */

(async function() {
  console.log('[featured-videos] IIFE started');
  
  async function loadFeaturedVideos() {
    console.log('[featured-videos] Loading...');
    try {
      const response = await fetch('/data/blog-posts.json');
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const posts = await response.json();
      console.log(`[featured-videos] Loaded ${posts.length} posts`);
      
      // Filter posts with videos, limit to 9 most recent
      const videosPosts = posts
        .filter(post => post.videoId)
        .slice(0, 9);
      
      console.log(`[featured-videos] Found ${videosPosts.length} posts with videoId`);
      
      const videosGrid = document.getElementById('videos-grid');
      console.log('[featured-videos] Grid element:', videosGrid ? 'found' : 'NOT FOUND');
      
      if (!videosGrid || videosPosts.length === 0) {
        console.warn(`[featured-videos] Aborting: grid=${!!videosGrid}, videos=${videosPosts.length}`);
        return;
      }
      
      function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
      }
      
      videosGrid.innerHTML = videosPosts.map(post => {
        // Extract URL from content path: content/blog/category/subcategory/slug.md → /blog/category/subcategory/slug/
        const urlPath = post.content 
          ? post.content.replace('content/blog/', '').replace('.md', '') 
          : post.slug;
        const blogUrl = `/blog/${urlPath}/`;
        
        return `
          <div class="video-card">
            <div class="video-card-thumbnail">
              <iframe 
                width="560" 
                height="315" 
                src="https://www.youtube.com/embed/${post.videoId}?controls=1&modestbranding=1&rel=0" 
                title="${escapeHtml(post.title)}" 
                frameborder="0"
                sandbox="allow-same-origin allow-scripts allow-popups allow-presentation"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                allowfullscreen>
              </iframe>
            </div>
            <div class="video-card-content">
              <h3>${escapeHtml(post.title)}</h3>
              <a href="${blogUrl}">View full post →</a>
            </div>
          </div>
        `;
      }).join('');
      console.log('[featured-videos] Rendered videos to grid');
      
    } catch (error) {
      console.error('[featured-videos] ERROR:', error);
    }
  }
  
  // Load videos when DOM is ready
  console.log('[featured-videos] Script loaded, readyState:', document.readyState);
  if (document.readyState === 'loading') {
    console.log('[featured-videos] DOM still loading, waiting for DOMContentLoaded');
    document.addEventListener('DOMContentLoaded', loadFeaturedVideos);
  } else {
    console.log('[featured-videos] DOM ready, calling loadFeaturedVideos');
    await loadFeaturedVideos();
  }
})();
