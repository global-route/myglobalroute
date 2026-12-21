const fs = require('fs');
const path = require('path');
const vm = require('vm');
const nunjucks = require('nunjucks');
const loadAfterInteraction = require('../src/js/interaction-loader');

const projectRoot = path.join(__dirname, '..');

describe('interaction-triggered related-content loading', () => {
  test('does not append related-content.js until an interaction, then loads it once', () => {
    const listeners = {};
    const appendedScripts = [];
    const dispatchedEvents = [];
    const win = {
      Event: function Event(type) { this.type = type; },
      addEventListener: jest.fn((type, callback) => {
        listeners[type] = callback;
      }),
      removeEventListener: jest.fn((type) => {
        delete listeners[type];
      }),
      dispatchEvent: jest.fn((event) => dispatchedEvents.push(event.type))
    };
    const doc = {
      createElement: jest.fn(() => ({})),
      head: {
        appendChild: jest.fn((script) => appendedScripts.push(script))
      }
    };

    loadAfterInteraction(doc, win, '/js/related-content.js');

    expect(appendedScripts).toHaveLength(0);
    expect(Object.keys(listeners)).toEqual(['pointerdown', 'keydown', 'touchstart']);

    listeners.pointerdown();

    expect(appendedScripts).toHaveLength(1);
    expect(appendedScripts[0]).toMatchObject({
      src: '/js/related-content.js',
      async: true
    });
    expect(Object.keys(listeners)).toHaveLength(0);

    listeners.pointerdown && listeners.pointerdown();
    listeners.keydown && listeners.keydown();
    expect(appendedScripts).toHaveLength(1);

    appendedScripts[0].onload();
    expect(dispatchedEvents).toEqual(['mp2g:related-content-loaded']);
  });

  test.each(['blog-post.njk', 'find-mypathway.html', 'work-abroad-agent.html'])(
    '%s requests related content through the interaction loader',
    (templateName) => {
      const templatePath = templateName === 'blog-post.njk'
        ? path.join(projectRoot, 'src', 'templates', templateName)
        : path.join(projectRoot, 'src', 'pages', templateName);
      const template = fs.readFileSync(templatePath, 'utf8');

      expect(template).toContain(
        '<script src="/js/interaction-loader.js" defer data-src="/js/related-content.js"></script>'
      );
      expect(template).not.toContain('<script src="/js/related-content.js" defer></script>');
    }
  );
});

describe('blog search Fuse.js lazy loading', () => {
  function createBlogLoaderHarness() {
    const inputListeners = {};
    const appendedScripts = [];
    const searchInput = {
      addEventListener: jest.fn((type, callback, options) => {
        inputListeners[type] = { callback, options };
      })
    };
    const document = {
      addEventListener: jest.fn(),
      querySelectorAll: jest.fn(() => []),
      querySelector: jest.fn(() => null),
      getElementById: jest.fn((id) => id === 'blog-search-input' ? searchInput : null),
      createElement: jest.fn(() => ({})),
      head: {
        appendChild: jest.fn((script) => appendedScripts.push(script))
      }
    };
    const context = { document, console: { log: jest.fn(), warn: jest.fn() } };
    const source = fs.readFileSync(path.join(projectRoot, 'src', 'js', 'blog-loader.js'), 'utf8');
    vm.runInNewContext(`${source}\nglobalThis.BlogLoaderForTest = BlogLoader;`, context);

    const loader = Object.create(context.BlogLoaderForTest.prototype);
    loader.initializeSearch = jest.fn();
    loader.setupEventListeners();

    return { inputListeners, appendedScripts, loader };
  }

  test.each(['focus', 'pointerdown'])(
    'loads Fuse.js on %s, not before, and deduplicates pending load requests',
    (trigger) => {
      const { inputListeners, appendedScripts, loader } = createBlogLoaderHarness();

      expect(appendedScripts).toHaveLength(0);
      inputListeners[trigger].callback();
      inputListeners[trigger === 'focus' ? 'pointerdown' : 'focus'].callback();

      expect(appendedScripts).toHaveLength(1);
      expect(appendedScripts[0].src).toBe(
        'https://cdn.jsdelivr.net/npm/fuse.js@7.0.0/dist/fuse.min.js'
      );
      expect(appendedScripts[0].async).toBe(true);

      appendedScripts[0].onload();
      expect(loader.initializeSearch).toHaveBeenCalledTimes(1);
    }
  );
});

describe('conditional article hero preload', () => {
  test('preloads the hero image only when an image is present', () => {
    const template = fs.readFileSync(
      path.join(projectRoot, 'src', 'templates', 'blog-post.njk'),
      'utf8'
    );
    const preload = template.match(
      /\{% if image %\}<link rel="preload" href="\{\{ image \}\}" as="image" fetchpriority="high">\{% endif %\}/
    );

    expect(preload).not.toBeNull();
    expect(nunjucks.renderString(preload[0], { image: '/assets/hero.webp' })).toContain(
      'href="/assets/hero.webp"'
    );
    expect(nunjucks.renderString(preload[0], { image: '' })).not.toContain('rel="preload"');
  });
});

describe('decorative blog icon cleanup', () => {
  const blogCategoryPages = fs.readdirSync(path.join(projectRoot, 'src', 'pages'))
    .filter((fileName) => /^blog-category-.*\.html$/.test(fileName))
    .map((fileName) => path.join(projectRoot, 'src', 'pages', fileName));
  const templates = [
    path.join(projectRoot, 'src', 'pages', 'blog.html'),
    path.join(projectRoot, 'src', 'templates', 'blog-post.njk'),
    path.join(projectRoot, 'content', 'blog', 'index.njk'),
    ...blogCategoryPages
  ];

  test.each(templates)('%s removes decorative SVG while retaining controls', (filePath) => {
    const template = fs.readFileSync(filePath, 'utf8');

    expect(template).not.toMatch(/<svg\b/i);
    expect(template).not.toContain('search-trigger-icon');
    expect(template).not.toContain('logo-mark');
    expect(template).toContain('>Home</a>');
    expect(template).toContain('>Search</button>');
    expect(template).toMatch(/<button class="nav-toggle"[^>]*>[\s\S]*?<span><\/span>/);
  });

  test('blog card labels omit emojis and retain arrow affordances', () => {
    const loader = fs.readFileSync(
      path.join(projectRoot, 'src', 'js', 'blog-loader.js'),
      'utf8'
    );

    expect(loader).not.toMatch(/[📅⏱️✍️🌍🎓💼📊📖📰📚⚠️]/u);
    expect(loader).toContain('Read Article →');
    expect(loader).toContain("'professional-playbooks': 'Professional Playbooks'");
  });

  test('category loader omits decorative emoji labels and fallbacks', () => {
    const loader = fs.readFileSync(
      path.join(projectRoot, 'src', 'js', 'category-loader.js'),
      'utf8'
    );

    expect(loader).not.toMatch(/[📖🌍🎓💼📊📰📚⚠️]/u);
  });

  test('article controls keep their scrolling and link arrows', () => {
    const template = fs.readFileSync(
      path.join(projectRoot, 'src', 'templates', 'blog-post.njk'),
      'utf8'
    );

    expect(template).toContain('&#8593; Top');
    expect(template).toContain('Current edition &rarr;');
  });

  test('article inline script receives an empty array when tags are omitted', () => {
    const template = fs.readFileSync(
      path.join(projectRoot, 'src', 'templates', 'blog-post.njk'),
      'utf8'
    );
    const tagsLine = template.match(/tags:\s*\{\{[^}]+\}\},/);

    expect(tagsLine).not.toBeNull();
    const renderedTags = nunjucks.renderString(tagsLine[0], {});
    expect(vm.runInNewContext(`({${renderedTags}})`).tags).toEqual([]);
  });
});

describe('blog loader service-worker cache busting', () => {
  test('versions the loader script while leaving Fuse.js deferred', () => {
    const blogPage = fs.readFileSync(
      path.join(projectRoot, 'src', 'pages', 'blog.html'),
      'utf8'
    );

    expect(blogPage).toMatch(/<script src="\/js\/blog-loader\.js\?v=\d+"><\/script>/);
    expect(blogPage).not.toContain(
      '<script src="https://cdn.jsdelivr.net/npm/fuse.js@7.0.0/dist/fuse.min.js"></script>'
    );
  });
});
