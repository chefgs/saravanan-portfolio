import BlogList from '@/components/sections/blog-list';
import { curatedPosts } from '@/data/blog-posts';
import { getLatestPosts } from '@/lib/feed';

const BlogSection = async () => {
  const posts = await getLatestPosts(curatedPosts);
  return <BlogList posts={posts} />;
};

export default BlogSection;
