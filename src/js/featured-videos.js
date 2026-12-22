/**
 * Featured Videos Section
 * Populates up to 3 videos as lightweight click-to-load facade cards.
 * No iframes load until the user clicks play — avoids heavy page-load cost.
 */

(async function () {
  async function loadFeaturedVideos() {
    try {
      const response = await fetch('/data/blog-posts.json');
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const posts = await response.json();

      // Filter posts that have a videoId; take the 3 most recent
      const videoPosts = posts
        .filter(post => post.videoId)
        .slice(0, 3);

      const videosGrid = document.getElementById('videos-grid');
      if (!videosGrid || videoPosts.length === 0) return;

      function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
      }

      videosGrid.innerHTML = videoPosts.map(post => {
        const urlPath = post.content
          ? post.content.replace('content/blog/', '').replace('.md', '')
          : post.slug;
        const blogUrl = `/blog/${urlPath}/`;
        const videoId = escapeHtml(post.videoId);
        const title = escapeHtml(post.title);
        // Use YouTube's hqdefault thumbnail — no iframe on initial load
        const thumbSrc = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

        return `
          <div class="video-facade-card">
            <div class="video-facade-thumb"
                 role="button"
                 tabindex="0"
                 aria-label="Play video: ${title}"
                 data-video-id="${videoId}">
              <img src="${thumbSrc}" alt="" loading="lazy" width="480" height="270">
              <div class="video-facade-play" aria-hidden="true">
                <svg viewBox="0 0 68 48" xmlns="http://www.w3.org/2000/svg">
                  <path d="M66.52 7.74c-.78-2.93-2.49-5.41-5.42-6.19C55.79.13 34 0 34 0S12.21.13 6.9 1.55c-2.93.78-4.63 3.26-5.42 6.19C0 13.05 0 24 0 24s0 10.95 1.48 16.26c.78 2.93 2.49 5.41 5.42 6.19C12.21 47.87 34 48 34 48s21.79-.13 27.1-1.55c2.93-.78 4.64-3.26 5.42-6.19C68 34.95 68 24 68 24s0-10.95-1.48-16.26z" fill="#ff0000"/>
                  <path d="M45 24L27 14v20" fill="#fff"/>
                </svg>
              </div>
            </div>
            <div class="video-facade-content">
              <h3>${title}</h3>
              <a href="${blogUrl}">View full post &rarr;</a>
            </div>
          </div>
        `;
      }).join('');

      // Click-to-load: swap facade for autoplay iframe on user interaction
      videosGrid.querySelectorAll('.video-facade-thumb').forEach(thumb => {
        function activateVideo() {
          const vid = thumb.dataset.videoId;
          const iframe = document.createElement('iframe');
          iframe.src = `https://www.youtube.com/embed/${vid}?autoplay=1&controls=1&modestbranding=1&rel=0`;
          iframe.title = thumb.getAttribute('aria-label') || 'YouTube video';
          iframe.setAttribute('frameborder', '0');
          iframe.setAttribute('sandbox', 'allow-same-origin allow-scripts allow-popups allow-presentation');
          iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
          iframe.setAttribute('allowfullscreen', '');
          thumb.innerHTML = '';
          thumb.appendChild(iframe);
          thumb.style.cursor = 'default';
          thumb.removeAttribute('tabindex');
          thumb.removeAttribute('role');
        }

        thumb.addEventListener('click', activateVideo);
        thumb.addEventListener('keydown', e => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            activateVideo();
          }
        });
      });

    } catch (error) {
      console.error('[featured-videos] ERROR:', error);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadFeaturedVideos);
  } else {
    await loadFeaturedVideos();
  }
})();
