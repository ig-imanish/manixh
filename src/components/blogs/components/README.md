# Blog Components Documentation

A comprehensive set of reusable React components for creating rich, styled blog posts in your portfolio.

## Installation & Import

All components can be imported from the main index:

```tsx
import {
  BlogTitle,
  BlogHeader,
  BlogDesc,
  // ... other components
} from "../../components/blogs/components";
```

## Component Reference

### Text Components

#### BlogTitle

Main title for your blog post.

```tsx
<BlogTitle>My Awesome Blog Post</BlogTitle>
```

#### BlogHeader

Section headers within your blog.

```tsx
<BlogHeader>Introduction</BlogHeader>
```

#### BlogDesc / BlogParagraph

Regular paragraph text.

```tsx
<BlogDesc>This is a description paragraph.</BlogDesc>
<BlogParagraph>This is a regular paragraph.</BlogParagraph>
```

---

### Highlight Components

#### WhiteBoldHighlight

Bold white highlighted text.

```tsx
<WhiteBoldHighlight>important text</WhiteBoldHighlight>
```

#### CustomColorHighlight

Highlighted text with custom color.

```tsx
<CustomColorHighlight color="#3b82f6">
  blue highlighted text
</CustomColorHighlight>
```

#### NormalHighlight

Subtle gray highlight.

```tsx
<NormalHighlight>subtle highlight</NormalHighlight>
```

---

### Alert Components

#### BlogTip

Display helpful tips.

```tsx
<BlogTip title="Pro Tip">
  This is a helpful tip for your readers.
</BlogTip>

// Or with default title
<BlogTip>
  Quick tip here!
</BlogTip>
```

#### BlogWarn

Display warnings.

```tsx
<BlogWarn title="Watch Out">Be careful about this potential issue.</BlogWarn>
```

#### BlogDontDo

Display things to avoid.

```tsx
<BlogDontDo>Never do this in production!</BlogDontDo>
```

---

### List Components

#### BlogOrderedList

Numbered list (1, 2, 3...).

```tsx
<BlogOrderedList items={["First step", "Second step", "Third step"]} />
```

#### BlogUnorderedList

Bullet point list.

```tsx
<BlogUnorderedList items={["Feature one", "Feature two", "Feature three"]} />
```

---

### Image Components

#### BlogImage

Single image with optional width.

```tsx
<BlogImage
  src="/path/to/image.png"
  alt="Description"
  width="80%" // optional, defaults to 100%
/>
```

#### BlogImages

Multiple images in a row.

```tsx
<BlogImages
  images={[
    { src: "/image1.png", alt: "First" },
    { src: "/image2.png", alt: "Second" },
    { src: "/image3.png", alt: "Third" },
  ]}
/>
```

#### BlogEmoji

Custom emoji/sticker with size variants.

```tsx
<BlogEmoji
  src="https://example.com/emoji.png"
  alt="rocket"
  size="small" // small | medium | large
/>
```

Sizes:

- `small`: 24x24px
- `medium`: 48x48px (default)
- `large`: 72x72px

---

### Code Components

#### BlogTerminal

Terminal-style command display with copy button.

```tsx
<BlogTerminal
  title="Install Dependencies" // optional
  commands={["npm install react", "npm install typescript", "npm run dev"]}
/>
```

#### BlogCodeBlock

Code block with macOS-style header and copy button.

```tsx
<BlogCodeBlock
  filename="App.tsx" // optional
  code={`function hello() {
  console.log("Hello World!");
}`}
/>
```

---

### Interactive Components

#### BlogTextLine

Text with an icon.

```tsx
import { FaRocket } from "react-icons/fa";

<BlogTextLine icon={<FaRocket />}>This is important information!</BlogTextLine>;
```

#### BlogLink

Styled link with optional external indicator.

```tsx
<BlogLink href="https://example.com" external>
  Visit Example
</BlogLink>

// Internal link
<BlogLink href="/about">
  About Page
</BlogLink>
```

#### BlogButton

Styled button with optional icon.

```tsx
import { FaGithub } from 'react-icons/fa';

// Link button
<BlogButton href="https://github.com" icon={<FaGithub />}>
  View on GitHub
</BlogButton>

// Click handler button
<BlogButton onClick={() => alert('Clicked!')} icon={<FaRocket />}>
  Try Demo
</BlogButton>
```

#### BlogButtonsContainer

Container for multiple buttons (row or column layout).

```tsx
// Row layout (default)
<BlogButtonsContainer direction="row">
  <BlogButton href="#">Button 1</BlogButton>
  <BlogButton href="#">Button 2</BlogButton>
</BlogButtonsContainer>

// Column layout
<BlogButtonsContainer direction="col">
  <BlogButton href="#">Button 1</BlogButton>
  <BlogButton href="#">Button 2</BlogButton>
</BlogButtonsContainer>
```

---

### Author Component

#### BlogAuthor

Author's note section with avatar.

```tsx
<BlogAuthor>
  This is my personal take on the topic. Feel free to reach out with questions!
</BlogAuthor>

// With custom name and avatar
<BlogAuthor
  name="John Doe"
  avatar="/path/to/avatar.jpg"
>
  Custom author note here.
</BlogAuthor>
```

Default values:

- `name`: "Manish Kumar"
- `avatar`: "/my-av.webp"

---

## Complete Example

See `src/pages/blogs/ExampleBlog.tsx` for a complete working example using all components.

## Styling

All components use the unified `BlogComponents.css` stylesheet which:

- Matches your portfolio's design system
- Uses the dashed border style from your existing components
- Is fully responsive (mobile-first design)
- Includes hover states and transitions
- Supports your existing color scheme (#444, #888, etc.)

## Responsive Breakpoints

- Desktop: Default styles
- Tablet: `@media (max-width: 700px)`
- Mobile: `@media (max-width: 400px)`

## Tips

1. **Wrap your blog in the article element**: Use `className="blog-article"` for proper spacing
2. **Combine highlights**: Nest highlights in paragraphs for inline emphasis
3. **Use icons**: Import from `react-icons` for consistent iconography
4. **Copy functionality**: Terminal and code blocks have built-in copy buttons
5. **Author notes**: Use sparingly for personal insights or important clarifications

## Color Palette Reference

From your existing design system:

- Background: `#0b0d0e`
- Cards: `#1a1b1c`, `#18181b`
- Borders: `#444` (hover: `#888`)
- Text: `#fff` (primary), `#b3b3b3` (secondary), `#888` (tertiary)
- Success: `#22c55e`
- Warning: `#fbbf24`
- Error: `#ef4444`
- Link: `#3b82f6`
