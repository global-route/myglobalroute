const posts = require('../src/data/blog-posts.json');
const fs = require('fs');
const path = require('path');

describe('blog post content paths', () => {
  test('every article has one metadata record with unique ID and URL slug', () => {
    const ids = posts.map(post => post.id);
    const slugs = posts.map(post => post.slug);
    const contentPaths = posts.map(post => post.content);

    expect(new Set(ids).size).toBe(posts.length);
    expect(new Set(slugs).size).toBe(posts.length);
    expect(new Set(contentPaths).size).toBe(posts.length);
    expect(contentPaths.every(contentPath => fs.existsSync(path.resolve(__dirname, '..', contentPath)))).toBe(true);
  });

  test('every declared cover image exists in the public assets', () => {
    const publicRoot = path.resolve(__dirname, '..', 'public');
    const missingImages = posts
      .filter(post => post.image)
      .map(post => post.image.replace(/^\/+/, ''))
      .filter(imagePath => !fs.existsSync(path.resolve(publicRoot, imagePath)));

    expect(missingImages).toEqual([]);
  });

  test('consolidation retains embedded video metadata', () => {
    const videoIds = new Map(posts.map(post => [post.slug, post.videoId]));

    expect(videoIds.get('visa-rejection-patterns-african-applicants-2026')).toBe('hSwseAWimHY');
    expect(videoIds.get('how-to-write-visa-motivation-letter-2026')).toBe('aRmbhDeRLXA');
    expect(videoIds.get('germany-chancenkarte-visa-2026')).toBe('ifsDFMvyRwA');
    expect(videoIds.get('chisom-nigeria-to-canada-software-engineer')).toBe('tYOqTs4vZxQ');
    expect(videoIds.get('italy-dsu-scholarship-complete-guide')).toBe('euUMzMS14R4');
    expect(videoIds.get('canada-sds-program-cancelled-january-2026')).toBe('C69vk-TQ52o');
  });
});
