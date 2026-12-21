// Global Route: Blog Loader
// Dynamically loads and displays blog posts from markdown files

class BlogLoader {
  constructor() {
    this.posts = [];
    this.filteredPosts = [];
    this.currentFilter = 'all';
    this.postsPerPage = 6;
    this.currentPage = 1;
    this.searchIndex = null;
    this.init();
  }

  async init() {
    await this.loadBlogPosts();
    this.setupEventListeners();
    this.renderFeaturedPost();
    this.renderPosts();
    this.initializeSearch();
  }

  // Load blog posts data
  async loadBlogPosts() {
    try {
      const response = await fetch('/data/blog-posts.json');
      this.posts = await response.json();
      this.filteredPosts = [...this.posts];
      console.log(`Loaded ${this.posts.length} blog posts`);
    } catch (error) {
      console.error('Error loading blog posts:', error);
      this.showError('Unable to load blog posts. Please try again later.');
    }
  }

  // Setup event listeners
  setupEventListeners() {
    // Category filters
    document.querySelectorAll('.category-filter').forEach(filter => {
      filter.addEventListener('click', (e) => this.handleCategoryFilter(e));
    });

    // Search
    const searchInput = document.getElementById('blog-search-input');
    const searchBtn = document.querySelector('.blog-search-btn');
    
    if (searchInput) {
      let fuseLoading = null;
      const loadFuseOnFocus = () => {
        if (typeof Fuse !== 'undefined' || fuseLoading) return fuseLoading;
        fuseLoading = new Promise((resolve, reject) => {
          const script = document.createElement('script');
          script.src = 'https://cdn.jsdelivr.net/npm/fuse.js@7.0.0/dist/fuse.min.js';
          script.async = true;
          script.onload = () => {
            this.initializeSearch();
            resolve();
          };
          script.onerror = () => reject(new Error('Unable to load Fuse.js'));
          document.head.appendChild(script);
        }).catch((error) => {
          console.warn('Unable to load Fuse.js; using basic search.', error);
        });
        return fuseLoading;
      };
      searchInput.addEventListener('focus', loadFuseOnFocus, { once: true });
      searchInput.addEventListener('pointerdown', loadFuseOnFocus, { once: true });
      searchInput.addEventListener('input', (e) => this.handleSearch(e));
      searchBtn?.addEventListener('click', () => this.handleSearch({ target: searchInput }));
    }

    // Load more button
    const loadMoreBtn = document.getElementById('load-more-btn');
    if (loadMoreBtn) {
      loadMoreBtn.addEventListener('click', () => this.loadMorePosts());
    }

    // Newsletter form
    const newsletterForm = document.getElementById('blog-newsletter-form');
    if (newsletterForm) {
      newsletterForm.addEventListener('submit', (e) => this.handleNewsletterSignup(e));
    }
  }

  // Handle category filter
  handleCategoryFilter(e) {
    e.preventDefault();
    const category = e.target.getAttribute('data-category');
    
    // Update active state
    document.querySelectorAll('.category-filter').forEach(f => {
      f.classList.remove('active');
    });
    e.target.classList.add('active');

    // Track analytics
    if (typeof trackCategoryFilter !== 'undefined') {
      trackCategoryFilter(this.getCategoryLabel(category));
    }

    // Filter posts
    this.currentFilter = category;
    this.currentPage = 1;

    if (category === 'all') {
      this.filteredPosts = [...this.posts];
    } else {
      this.filteredPosts = this.posts.filter(post => post.category === category);
    }

    this.renderFeaturedPost();
    this.renderPosts();
  }

  // Handle search
  handleSearch(e) {
    const query = e.target.value.trim().toLowerCase();
    this.currentPage = 1;

    if (query === '') {
      // Reset to category filter when search cleared
      this.filteredPosts = this.currentFilter === 'all' 
        ? [...this.posts] 
        : this.posts.filter(post => post.category === this.currentFilter);
    } else if (this.searchIndex) {
      // Use Fuse.js if available
      const fuseResults = this.searchIndex.search(query);
      this.filteredPosts = fuseResults.map(result => result.item);
      
      // Apply category filter if not 'all'
      if (this.currentFilter !== 'all') {
        this.filteredPosts = this.filteredPosts.filter(post => post.category === this.currentFilter);
      }
    } else {
      // Fallback to basic search if Fuse.js not loaded
      this.filteredPosts = this.posts.filter(post => {
        const searchableText = `${post.title} ${post.excerpt} ${post.keywords.join(' ')}`.toLowerCase();
        return searchableText.includes(query);
      });

      // Apply category filter if not 'all'
      if (this.currentFilter !== 'all') {
        this.filteredPosts = this.filteredPosts.filter(post => post.category === this.currentFilter);
      }
    }

    // Track analytics
    if (query && typeof trackSearch !== 'undefined') {
      trackSearch(query, this.filteredPosts.length);
    }

    this.renderFeaturedPost();
    this.renderPosts();
    this.updateSearchResults(query);
  }

  // Initialize search (Fuse.js)
  initializeSearch() {
    if (typeof Fuse === 'undefined') {
      console.warn('Fuse.js not loaded. Using basic search.');
      return;
    }

    const fuseOptions = {
      keys: [
        { name: 'title', weight: 0.7 },
        { name: 'excerpt', weight: 0.5 },
        { name: 'keywords', weight: 0.6 },
        { name: 'category', weight: 0.3 }
      ],
      threshold: 0.4,
      minMatchCharLength: 2,
      includeScore: true,
      shouldSort: true
    };

    this.searchIndex = new Fuse(this.posts, fuseOptions);
    console.log('Fuse.js search initialized');
  }

  // Update search results display
  updateSearchResults(query) {
    if (!query) return;
    
    const resultCount = this.filteredPosts.length;
    console.log(`Search for "${query}": ${resultCount} results found`);
    
    // Optional: Display search indicator in UI
    const container = document.getElementById('blog-posts-grid');
    if (container && resultCount === 0) {
      container.innerHTML = `
        <div class="blog-empty-state" style="grid-column: 1 / -1;">
          <h3>No posts found for "${query}"</h3>
          <p>Try adjusting your search terms or browse by category</p>
        </div>
      `;
    }
  }

  // Render featured post
  renderFeaturedPost() {
    const container = document.getElementById('featured-post-container');
    if (!container || this.filteredPosts.length === 0) return;

    const featuredPost = this.filteredPosts[0];
    const readTime = this.calculateReadTime(featuredPost.content);
    const blogUrl = `/blog/${featuredPost.slug}/`;
    const imageHtml = featuredPost.image ? `<img src="${this.escapeHtml(featuredPost.image)}" alt="${this.escapeHtml(featuredPost.title)}" width="600" height="300" loading="eager">` : '<div class="featured-post-image-fallback"></div>';

    container.innerHTML = `
      <article class="featured-post">
        <div class="featured-post-image">
          ${imageHtml}
        </div>
        <div class="featured-post-content">
          <span class="post-category">${this.getCategoryLabel(featuredPost.category)}</span>
          <h2>${this.escapeHtml(featuredPost.title)}</h2>
          <p>${this.escapeHtml(featuredPost.excerpt)}</p>
          <div class="featured-post-meta">
            <span>${this.formatDate(featuredPost.date)}</span>
            <span>${readTime} min read</span>
            <span>${this.escapeHtml(featuredPost.author)}</span>
          </div>
          <a href="${blogUrl}" class="btn btn-primary featured-post-cta">
            Read Article
          </a>
        </div>
      </article>
    `;
  }

  // Render blog posts grid
  renderPosts() {
    const container = document.getElementById('blog-posts-grid');
    if (!container) return;

    // Pagination
    const startIndex = 0;
    const endIndex = this.postsPerPage * this.currentPage;
    const postsToShow = this.filteredPosts.slice(startIndex, endIndex);

    if (postsToShow.length === 0) {
      container.innerHTML = `
        <div class="blog-empty-state" style="grid-column: 1 / -1;">
          <h3>No posts found</h3>
          <p>Try adjusting your search or filter criteria</p>
        </div>
      `;
      return;
    }

    // Skip featured post in grid
    const gridPosts = postsToShow.length > 1 ? postsToShow.slice(1) : [];

    container.innerHTML = gridPosts.map(post => {
      const readTime = this.calculateReadTime(post.content);
      const blogUrl = `/blog/${post.slug}/`;
      const imageHtml = post.image ? `<img src="${this.escapeHtml(post.image)}" alt="${this.escapeHtml(post.title)}" width="400" height="200" loading="lazy">` : '<div class="blog-post-image-fallback"></div>';
      return `
        <article class="blog-post-card">
          <div class="blog-post-image">
            ${imageHtml}
          </div>
          <div class="blog-post-body">
            <span class="post-category">${this.getCategoryLabel(post.category)}</span>
            <h3>${this.escapeHtml(post.title)}</h3>
            <p>${this.escapeHtml(post.excerpt)}</p>
            <div class="blog-post-meta">
              <div class="blog-post-date">
                <span>${this.formatDate(post.date)}</span>
              </div>
              <span class="blog-post-read-time">${readTime} min</span>
            </div>
          </div>
          <div style="padding: 1rem 1.5rem; border-top: 1px solid #e5e7eb; margin-top: auto;">
            <a href="${blogUrl}" class="blog-post-link">Read Article →</a>
          </div>
        </article>
      `;
    }).join('');

    // Show/hide load more button
    const loadMoreBtn = document.getElementById('load-more-btn');
    if (loadMoreBtn) {
      const hasMore = endIndex < this.filteredPosts.length;
      loadMoreBtn.style.display = hasMore ? 'block' : 'none';
    }
  }

  // Load more posts
  loadMorePosts() {
    this.currentPage++;
    
    const container = document.getElementById('blog-posts-grid');
    const startIndex = this.postsPerPage * (this.currentPage - 1);
    const endIndex = this.postsPerPage * this.currentPage;
    const postsToAdd = this.filteredPosts.slice(startIndex, endIndex);

    const gridHtml = postsToAdd.map(post => {
      const readTime = this.calculateReadTime(post.content);
      const blogUrl = `/blog/${post.slug}/`;
      const imageHtml = post.image ? `<img src="${this.escapeHtml(post.image)}" alt="${this.escapeHtml(post.title)}" width="400" height="200" loading="lazy">` : '<div class="blog-post-image-fallback"></div>';
      return `
        <article class="blog-post-card">
          <div class="blog-post-image">
            ${imageHtml}
          </div>
          <div class="blog-post-body">
            <span class="post-category">${this.getCategoryLabel(post.category)}</span>
            <h3>${this.escapeHtml(post.title)}</h3>
            <p>${this.escapeHtml(post.excerpt)}</p>
            <div class="blog-post-meta">
              <div class="blog-post-date">
                <span>${this.formatDate(post.date)}</span>
              </div>
              <span class="blog-post-read-time">${readTime} min</span>
            </div>
          </div>
          <div style="padding: 1rem 1.5rem; border-top: 1px solid #e5e7eb; margin-top: auto;">
            <a href="${blogUrl}" class="blog-post-link">Read Article →</a>
          </div>
        </article>
      `;
    }).join('');

    container.insertAdjacentHTML('beforeend', gridHtml);

    // Hide load more if no more posts
    const loadMoreBtn = document.getElementById('load-more-btn');
    if (loadMoreBtn && endIndex >= this.filteredPosts.length) {
      loadMoreBtn.style.display = 'none';
    }
  }

  // Handle newsletter signup through the Resend-backed Worker.
  async handleNewsletterSignup(e) {
    e.preventDefault();
    const form = e.target;
    const button = form.querySelector('button');
    const email = form.elements.EMAIL?.value?.trim();
    const consent = form.elements.newsletter_consent?.checked === true;
    const note = document.createElement('p');
    note.className = 'evidence-note';
    button.disabled = true;
    button.textContent = 'Subscribing...';
    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, newsletter_consent: consent }),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || 'Subscription failed');
      note.textContent = 'Subscribed. You can unsubscribe using the link in any newsletter email.';
      form.reset();
    } catch (error) {
      note.textContent = error.message || 'Subscription failed. Please try again.';
    } finally {
      button.disabled = false;
      button.textContent = 'Subscribe';
      form.after(note);
    }
  }

  // Calculate read time (words / 200 = minutes)
  calculateReadTime(text) {
    const wordCount = text.split(/\s+/).length;
    return Math.ceil(wordCount / 200);
  }

  // Get category label
  getCategoryLabel(category) {
    const labels = {
      'country-audits': 'Country Audits',
      'student-playbooks': 'Student Playbooks',
      'professional-playbooks': 'Professional Playbooks',
      'business-playbooks': 'Business Playbooks',
      'case-studies': 'Case Studies',
      'policy-updates': 'Policy Updates',
      'guides': 'Guides'
    };
    return labels[category] || category;
  }

  // Format date
  formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  }

  // Escape HTML
  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  // Show error
  showError(message) {
    const container = document.getElementById('blog-posts-grid');
    if (container) {
      container.innerHTML = `
        <div class="blog-empty-state" style="grid-column: 1 / -1;">
          <h3>Error</h3>
          <p>${message}</p>
        </div>
      `;
    }
  }
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  new BlogLoader();
});
