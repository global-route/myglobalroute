# Post Image Generation & Carousel Fixes — Summary

## Problem Statement

1. **Hardcoded CARDS array** — Only ~130 blog posts had image generation metadata, but 203 markdown files exist. 70+ posts were missing generated images.
2. **Carousel padding/margin issues** — Images not fully visible due to improper spacing and container sizing.
3. **Manual maintenance burden** — Every new blog post required manual entry into the CARDS array.

---

## Solution

### 1. Refactored `scripts/generate-post-images.js`

**Key Changes:**

- **Auto-discovery function** — `discoverBlogPosts()` reads all markdown files from `content/blog/` and extracts frontmatter metadata (title, category, excerpt, readTime).
- **Intelligent image generation** — `getExistingImages()` checks which images already exist in `public/assets/blog/`, then generates only missing ones.
- **Three CLI modes:**
  - `--missing` (default) — Auto-discover all posts and generate missing images only
  - `--all` — Regenerate all hardcoded CARDS images
  - `--slug filename.jpg` — Generate a specific image

**Usage:**
```bash
node scripts/generate-post-images.js              # Generate missing images
node scripts/generate-post-images.js --all        # Regenerate all
node scripts/generate-post-images.js --slug canada-express-entry-2026.jpg
```

**Benefits:**
- No more manual CARDS array maintenance
- Automatically picks up new blog posts
- Frontmatter-driven metadata extraction
- Fallback defaults for missing fields

---

### 2. Carousel CSS Fixes — `src/css/carousel-fixes.css`

**Issues Fixed:**

| Issue | Root Cause | Fix |
|-------|-----------|-----|
| Images clipped on mobile | `.featured-intelligence` had `padding: 3rem 1rem` causing overflow | Changed to `padding: 2.5rem 0` with container-level padding |
| Inconsistent card heights | `.fi-card` had `min-height: 260px` | Increased to `280px` for better image visibility |
| Image not fully shown | `.fi-card-img` height was correct but container margins conflicted | Removed conflicting margins, ensured `flex-shrink: 0` |
| Padding stacking | Nested padding on section + container + card | Centralized padding at `.featured-intelligence .container` level |

**CSS Rules (Locked per `.amazonq/rules/carousel.md`):**
- `.fi-card-img` height: **220px** (fixed, never auto)
- `.fi-card-img` object-fit: **cover** (never fill/contain)
- `.fi-card-img` flex-shrink: **0** (prevents collapse)
- No HTML width/height attributes on images

**Responsive Adjustments:**
- Mobile: `padding: 1.5rem 2rem` on `.fi-card-body`
- Tablet+: `padding: 1.75rem 2.5rem` on `.fi-card-body`

---

## Implementation Steps

1. **Replace script** — New `generate-post-images.js` with auto-discovery logic
2. **Add CSS file** — New `carousel-fixes.css` with padding/margin corrections
3. **Link stylesheet** — Added `carousel-fixes.css?v=1` to `src/index.html`
4. **Test generation** — Run `node scripts/generate-post-images.js` to generate missing images

---

## Testing

```bash
# Generate missing images (should find ~70 new posts)
node scripts/generate-post-images.js

# Verify images were created
ls -la public/assets/blog/ | wc -l

# Regenerate all if needed
node scripts/generate-post-images.js --all
```

---

## Maintenance Going Forward

**Adding a new blog post:**
1. Create markdown file in `content/blog/`
2. Add frontmatter: `title`, `category`, `excerpt`, `readTime`
3. Run `node scripts/generate-post-images.js`
4. Image is auto-generated and placed in `public/assets/blog/`

**No manual CARDS array updates needed.**

---

## Files Modified

- `scripts/generate-post-images.js` — Complete refactor with auto-discovery
- `src/css/carousel-fixes.css` — New file with padding/margin fixes
- `src/index.html` — Added stylesheet link

---

## Carousel Image Rules (Immutable)

See `.amazonq/rules/carousel.md` for locked CSS rules. Never change:
- `height: 220px` on `.fi-card-img`
- `object-fit: cover` on `.fi-card-img`
- `loading="eager"` on slides 1-3, `loading="lazy"` on slides 4+
