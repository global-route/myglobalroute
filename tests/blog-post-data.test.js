const posts = require('../src/data/blog-posts.json');

const unresolvedDuplicateContentPaths = new Set([
  'content/blog/case-studies/rejection-analysis/visa-rejection-patterns-african-applicants-2026.md',
  'content/blog/guides/applications/how-to-write-visa-motivation-letter-2026.md',
  'content/blog/playbooks/professional/germany-chancenkarte-visa-2026.md',
  'content/blog/case-studies/success-stories/chisom-nigeria-to-canada-software-engineer.md',
  'content/blog/playbooks/student/italy-dsu-scholarship-complete-guide.md',
  'content/blog/policy-updates/2026/canada-sds-program-cancelled-january-2026.md',
]);

describe('blog post content paths', () => {
  test('only retains duplicate paths with unresolved ID references or metadata conflicts', () => {
    const recordsByContentPath = new Map();
    for (const post of posts) {
      const records = recordsByContentPath.get(post.content) || [];
      records.push(post);
      recordsByContentPath.set(post.content, records);
    }

    const duplicateContentPaths = new Set(
      [...recordsByContentPath.entries()]
        .filter(([, records]) => records.length > 1)
        .map(([contentPath]) => contentPath)
    );

    expect(duplicateContentPaths).toEqual(unresolvedDuplicateContentPaths);
    for (const contentPath of duplicateContentPaths) {
      const records = recordsByContentPath.get(contentPath);
      expect(records).toHaveLength(2);
      expect(new Set(records.map(post => post.slug)).size).toBe(1);
      expect(new Set(records.map(post => post.category)).size).toBe(1);
      expect(new Set(records.map(post => post.featured)).size).toBe(1);
    }
  });
});
