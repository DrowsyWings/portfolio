import type { Blog } from './blog';

const blogModules = import.meta.glob('../content/blogs/*.md', {
  eager: false,
  as: 'raw'
});

export async function getAllBlogs(): Promise<Blog[]> {
  const blogs: Blog[] = [];

  console.log('Blog modules found:', Object.keys(blogModules));

  for (const path in blogModules) {
    console.log('Loading blog from path:', path);
    try {
      const content = await blogModules[path]() as string;
      console.log('Content loaded:', content.substring(0, 100));
      const blog = parseBlogPost(path, content);
      if (blog) {
        console.log('Blog parsed successfully:', blog.title);
        blogs.push(blog);
      } else {
        console.log('Failed to parse blog at path:', path);
      }
    } catch (error) {
      console.error('Error loading blog at path:', path, error);
    }
  }

  console.log('Total blogs loaded:', blogs.length);

  return blogs.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export async function getBlogBySlug(slug: string): Promise<Blog | null> {
  console.log('Looking for blog with slug:', slug);
  console.log('Available paths:', Object.keys(blogModules));

  for (const path in blogModules) {
    const pathSlug = path.split('/').pop()?.replace('.md', '') || '';
    if (pathSlug === slug) {
      console.log('Found matching path:', path);
      try {
        const content = await blogModules[path]() as string;
        return parseBlogPost(path, content);
      } catch (error) {
        console.error('Error loading blog:', error);
        return null;
      }
    }
  }

  console.log('No matching blog found for slug:', slug);
  return null;
}

function parseBlogPost(path: string, content: string): Blog | null {
  try {
    console.log('Parsing blog post from path:', path);

    const frontmatterRegex = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/;
    const match = content.match(frontmatterRegex);

    if (!match) {
      console.log('No frontmatter match found');
      console.log('Content preview:', content.substring(0, 200));
      return null;
    }

    const frontmatter = match[1];
    const markdownContent = match[2];

    console.log('Frontmatter:', frontmatter);

    const metadata: any = {};
    frontmatter.split('\n').forEach(line => {
      const [key, ...valueParts] = line.split(':');
      if (key && valueParts.length > 0) {
        const value = valueParts.join(':').trim().replace(/^["']|["']$/g, '');

        if (value.startsWith('[') && value.endsWith(']')) {
          metadata[key.trim()] = value
            .slice(1, -1)
            .split(',')
            .map(item => item.trim().replace(/^["']|["']$/g, ''));
        } else {
          metadata[key.trim()] = value;
        }
      }
    });

    console.log('Parsed metadata:', metadata);

    const slug = path.split('/').pop()?.replace('.md', '') || '';

    const wordCount = markdownContent.split(/\s+/).length;
    const readTime = Math.ceil(wordCount / 200);

    const blog = {
      id: slug,
      title: metadata.title || 'Untitled',
      date: metadata.date || new Date().toISOString().split('T')[0],
      excerpt: metadata.excerpt || '',
      tags: metadata.tags || [],
      readTime: `${readTime} min read`,
      content: markdownContent
    };

    console.log('Final blog object:', blog);

    return blog;
  } catch (error) {
    console.error('Error parsing blog post:', error);
    return null;
  }
}