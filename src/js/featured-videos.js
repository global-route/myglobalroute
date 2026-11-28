/**
 * Featured Videos Section
 * Populates videos from blog-posts.json with video metadata
 */

async function loadFeaturedVideos() {
  try {
    const response = await fetch('/data/blog-posts.json');
    const posts = await response.json();
    
    // Filter posts with videos, limit to 9 most recent
    const videosPosts = posts
      .filter(post => post.videoId)
      .slice(0, 9);
    
    const videosGrid = document.getElementById('videos-grid');
    
    if (!videosGrid || videosPosts.length === 0) {
      console.warn('No videos found or grid container missing');
      return;
    }
    
    videosGrid.innerHTML = videosPosts.map(post => `
      <div class="video-card">
        <div class="video-card-thumbnail">
          <iframe 
            width="560" 
            height="315" 
            src="https://www.youtube.com/embed/${post.videoId}?controls=1&modestbranding=1" 
            title="${escapeHtml(post.title)}" 
            frameborder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowfullscreen>
          </iframe>
        </div>
        <div class="video-card-content">
          <h3>${escapeHtml(post.title)}</h3>
          <a href="${post.slug ? '/blog/' + post.slug + '/' : '#'}">View full post →</a>
        </div>
      </div>
    `).join('');
    
  } catch (error) {
    console.error('Error loading featured videos:', error);
  }
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Load videos when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', loadFeaturedVideos);
} else {
  loadFeaturedVideos();
}
