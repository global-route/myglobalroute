const RelatedContent = require('../src/js/related-content');

describe('RelatedContent engine', () => {
  const samplePosts = [
    {
      url: '/blog/country-audits/germany/germany-visa-from-nigeria-2026/',
      country: 'Germany',
      category: 'Country Audits',
      goal: 'work',
      tags: ['germany', 'chancenkarte', 'work']
    },
    {
      url: '/blog/playbooks/professional/germany-chancenkarte-visa-2026/',
      country: 'Germany',
      category: 'Professional Playbooks',
      goal: 'work',
      tags: ['germany', 'chancenkarte', 'job-seeker']
    },
    {
      url: '/blog/playbooks/student/italy-dsu-scholarship-complete-guide/',
      country: 'Italy',
      category: 'Student Playbooks',
      goal: 'study',
      tags: ['italy', 'scholarship', 'dsu']
    },
    {
      url: '/blog/playbooks/business/us-llc-setup-from-africa-2026/',
      country: 'USA',
      category: 'Business Playbooks',
      goal: 'business',
      tags: ['usa', 'llc']
    }
  ];

  test('scorePost weights country, goal, category, and tag overlap accurately', () => {
    const score = RelatedContent.scorePost(samplePosts[1], {
      country: 'Germany',
      goal: 'work',
      category: 'Professional Playbooks',
      tags: ['germany', 'chancenkarte']
    });
    // 40 (country) + 20 (goal) + 15 (goal->category) + 15 (category) + 16 (2 tags) + 10 (country in tags) = 116
    expect(score).toBe(116);
  });

  test('scorePost caps tag overlap at 24 points', () => {
    const post = {
      country: 'Canada',
      category: 'Guides',
      tags: ['a', 'b', 'c', 'd', 'e']
    };
    const score = RelatedContent.scorePost(post, { tags: ['a', 'b', 'c', 'd', 'e'] });
    expect(score).toBe(24);
  });

  test('getRelated excludes current URL, drops zero-score posts, sorts descending, and respects limit', () => {
    const related = RelatedContent.getRelated(samplePosts, {
      country: 'Germany',
      goal: 'work',
      tags: ['chancenkarte'],
      excludeUrl: '/blog/country-audits/germany/germany-visa-from-nigeria-2026/'
    }, 2);

    expect(related).toHaveLength(1);
    expect(related[0].url).toBe('/blog/playbooks/professional/germany-chancenkarte-visa-2026/');
  });

  test('getRelated returns top matches up to limit when multiple posts match', () => {
    const related = RelatedContent.getRelated(samplePosts, {
      goal: 'study',
      tags: ['italy', 'dsu']
    }, 1);

    expect(related).toHaveLength(1);
    expect(related[0].country).toBe('Italy');
  });
});
