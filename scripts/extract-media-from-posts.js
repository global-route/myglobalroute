#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const glob = require('glob');
const yaml = require('js-yaml');

/**
 * Extract image and video information from blog post frontmatter
 * and update blog-posts.json
 */

function extractFrontmatter(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const frontmatterMatch = content.match(/^---\n([\s\S]*?)\n---/);
  
  if (!frontmatterMatch) return null;
  
  try {
    return yaml.load(frontmatterMatch[1]);
  } catch (e) {
    console.warn(`⚠️  YAML parse error in ${filePath}:`, e.message);
    return null;
  }
}

function extractVideoId(content) {
  // Look for YouTube embed in the markdown
  const videoMatch = content.match(/youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/);
  if (videoMatch) return videoMatch[1];
  return null;
}

function getPostUrl(filePath) {
  // Convert content/blog/guides/work/example-2026.md → /blog/guides/work/example-2026/
  const relativePath = filePath.replace('content/blog/', '').replace('.md', '');
  return `/blog/${relativePath}/`;
}

// Find all blog post markdown files
const blogFiles = glob.sync('content/blog/**/*.md', { ignore: ['content/blog/index.njk'] });

console.log(`Found ${blogFiles.length} blog post files\n`);

// Extract metadata from each post
const postsWithMedia = [];

blogFiles.forEach((filePath) => {
  const content = fs.readFileSync(filePath, 'utf-8');
  const frontmatter = extractFrontmatter(filePath);
  
  if (!frontmatter) return;
  
  const videoId = extractVideoId(content);
  const image = frontmatter.image || null;
  const featured = frontmatter.featured || false;
  
  if (videoId || image) {
    postsWithMedia.push({
      file: filePath,
      url: getPostUrl(filePath),
      title: frontmatter.title,
      image: image,
      videoId: videoId,
      featured: featured,
      category: frontmatter.category || 'uncategorized'
    });
  }
});

console.log(`\n📊 Media Summary:`);
console.log(`  Posts with images: ${postsWithMedia.filter(p => p.image).length}`);
console.log(`  Posts with videos: ${postsWithMedia.filter(p => p.videoId).length}`);
console.log(`  Posts with both: ${postsWithMedia.filter(p => p.image && p.videoId).length}`);

// Now update blog-posts.json
const blogPostsPath = 'src/data/blog-posts.json';
let blogPosts = JSON.parse(fs.readFileSync(blogPostsPath, 'utf-8'));

let updated = 0;
postsWithMedia.forEach((post) => {
  // Find matching post in blog-posts.json
  const blogPostIndex = blogPosts.findIndex(bp => bp.content === post.file);
  
  if (blogPostIndex !== -1) {
    if (post.image) blogPosts[blogPostIndex].image = post.image;
    if (post.videoId) blogPosts[blogPostIndex].videoId = post.videoId;
    if (post.featured !== undefined) blogPosts[blogPostIndex].featured = post.featured;
    updated++;
  }
});

// Write updated blog-posts.json
fs.writeFileSync(blogPostsPath, JSON.stringify(blogPosts, null, 2), 'utf-8');

console.log(`\n✅ Updated ${updated} posts in blog-posts.json`);
console.log(`\nSample posts with media:`);
postsWithMedia.slice(0, 5).forEach(p => {
  console.log(`  - ${p.title}`);
  if (p.image) console.log(`    Image: ${p.image}`);
  if (p.videoId) console.log(`    Video: ${p.videoId}`);
});
