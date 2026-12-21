// Category Archive Loader for Global Route
class CategoryArchiveLoader {
  constructor(category) {
    this.category = category;
    this.posts = [];
    this.postsPerPage = 12;
    this.currentPage = 1;
    this.init();
  }

  async init() {
    await this.loadBlogPosts();
    this.filterByCategory();
    this.renderPosts();
    this.setupEventListeners();
  }

  async loadBlogPosts() {
    try {
      const response = await fetch('/data/blog-posts.json');
      this.posts = await response.json();
      console.log(`✅ Loaded ${this.posts.length} blog posts`);
    } catch (error) {
      console.error('Error loading blog posts:', error);
      this.showError('Unable to load blog posts. Please try again later.');
    }
  }

  filterByCategory() {
    this.posts = this.posts.filter(post => post.category === this.category);
    console.log(`📁 Filtered to ${this.posts.length} posts in "${this.category}" category`);
  }

  renderPosts() {
    const container = document.getElementById('blog-posts-grid');
    if (!container || this.posts.length === 0) {
      if (container) {
        container.innerHTML = `
          <div class="blog-empty-state" style="grid-column: 1 / -1;">
            <h3>No posts in this category yet</h3>
            <p><a href="/pages/blog.html">← Back to all posts</a></p>
          </div>
        `;
      }
      return;
    }

    const startIndex = 0;
    const endIndex = this.postsPerPage * this.currentPage;
    const postsToShow = this.posts.slice(startIndex, endIndex);

    container.innerHTML = postsToShow.map(post => {
      return `
        <article class="blog-post-card">
          <div class="blog-post-image" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);"></div>
          <div class="blog-post-body">
            <span class="post-category">${this.getCategoryLabel(post.category)}</span>
            <h3>${this.escapeHtml(post.title)}</h3>
            <p>${this.escapeHtml(post.excerpt)}</p>
            <div class="blog-post-meta">
              <div class="blog-post-date">
                <span>${this.formatDate(post.date)}</span>
              </div>
              <span class="blog-post-read-time">${post.readTime}</span>
            </div>
          </div>
          <div style="padding: 1rem 1.5rem; border-top: 1px solid #e5e7eb; margin-top: auto;">
            <a href="/pages/blog.html" class="blog-post-link">Read Article →</a>
          </div>
        </article>
      `;
    }).join('');

    const loadMoreBtn = document.getElementById('load-more-btn');
    if (loadMoreBtn) {
      const hasMore = endIndex < this.posts.length;
      loadMoreBtn.style.display = hasMore ? 'block' : 'none';
    }
  }

  setupEventListeners() {
    const loadMoreBtn = document.getElementById('load-more-btn');
    if (loadMoreBtn) {
      loadMoreBtn.addEventListener('click', () => this.loadMorePosts());
    }

    const newsletterForm = document.getElementById('blog-newsletter-form');
    if (newsletterForm) {
      newsletterForm.addEventListener('submit', (e) => this.handleNewsletterSignup(e));
    }
  }

  loadMorePosts() {
    this.currentPage++;
    
    const container = document.getElementById('blog-posts-grid');
    const startIndex = this.postsPerPage * (this.currentPage - 1);
    const endIndex = this.postsPerPage * this.currentPage;
    const postsToAdd = this.posts.slice(startIndex, endIndex);

    const gridHtml = postsToAdd.map(post => {
      return `
        <article class="blog-post-card">
          <div class="blog-post-image" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);"></div>
          <div class="blog-post-body">
            <span class="post-category">${this.getCategoryLabel(post.category)}</span>
            <h3>${this.escapeHtml(post.title)}</h3>
            <p>${this.escapeHtml(post.excerpt)}</p>
            <div class="blog-post-meta">
              <div class="blog-post-date">
                <span>${this.formatDate(post.date)}</span>
              </div>
              <span class="blog-post-read-time">${post.readTime}</span>
            </div>
          </div>
          <div style="padding: 1rem 1.5rem; border-top: 1px solid #e5e7eb; margin-top: auto;">
            <a href="/pages/blog.html" class="blog-post-link">Read Article →</a>
          </div>
        </article>
      `;
    }).join('');

    container.insertAdjacentHTML('beforeend', gridHtml);

    const loadMoreBtn = document.getElementById('load-more-btn');
    if (loadMoreBtn && endIndex >= this.posts.length) {
      loadMoreBtn.style.display = 'none';
    }
  }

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

  formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  }

  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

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
