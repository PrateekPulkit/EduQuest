import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getBlogPostBySlug } from '../services/blogService';

const BlogPost = () => {
    const { slug } = useParams();
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const data = await getBlogPostBySlug(slug);
                // JSON Server returns an array when filtering by slug, so we take the first item
                const postData = Array.isArray(data) ? data[0] : data;
                setPost(postData);
            } catch (error) {
                console.error('Error fetching blog post:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchPost();
    }, [slug]);

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="spinner"></div>
            </div>
        );
    }

    if (!post) {
        return (
            <div className="section text-center">
                <h2 className="text-2xl font-bold text-neutral-700 dark:text-neutral-300">Post not found</h2>
                <Link to="/blog" className="btn-primary mt-4">Back to Blog</Link>
            </div>
        );
    }

    return (
        <article className="min-h-screen bg-white dark:bg-neutral-900">
            {/* Hero Section */}
            <div className="relative h-[400px] w-full">
                <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/50"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="container-custom text-center text-white">
                        <span className="badge-primary mb-4">{post.category}</span>
                        <h1 className="font-serif font-bold text-4xl md:text-5xl lg:text-6xl mb-6 max-w-4xl mx-auto leading-tight">
                            {post.title}
                        </h1>
                        <div className="flex items-center justify-center gap-4 text-neutral-200">
                            <div className="flex items-center gap-2">
                                <img
                                    src={post.author.avatar}
                                    alt={post.author.name}
                                    className="w-8 h-8 rounded-full border-2 border-white/20"
                                />
                                <span>{post.author.name}</span>
                            </div>
                            <span>•</span>
                            <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                            <span>•</span>
                            <span>{post.readTime}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <div className="container-custom py-16">
                <div className="max-w-3xl mx-auto">
                    <div
                        className="prose prose-lg dark:prose-invert max-w-none 
                        prose-headings:font-serif prose-headings:text-primary-900 dark:prose-headings:text-primary-100
                        prose-a:text-primary-500 hover:prose-a:text-primary-600
                        prose-img:rounded-xl prose-img:shadow-lg"
                        dangerouslySetInnerHTML={{ __html: post.content }}
                    />

                    <div className="mt-12 pt-8 border-t border-neutral-200 dark:border-neutral-700">
                        <Link to="/blog" className="btn-outline">
                            ← Back to Blog
                        </Link>
                    </div>
                </div>
            </div>
        </article>
    );
};

export default BlogPost;
