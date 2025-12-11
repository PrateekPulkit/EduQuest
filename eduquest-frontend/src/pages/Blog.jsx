import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAllBlogPosts } from '../services/blogService';
import Card from '../components/common/Card';

const Blog = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const data = await getAllBlogPosts();
                setPosts(data || []);
            } catch (error) {
                console.error('Error fetching blog posts:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="spinner"></div>
            </div>
        );
    }

    return (
        <div className="section">
            <div className="container-custom">
                <div className="text-center mb-12">
                    <h1 className="font-serif font-bold text-4xl text-primary-900 dark:text-primary-100 mb-4">Our Blog</h1>
                    <p className="text-xl text-neutral-700 dark:text-neutral-300 max-w-2xl mx-auto">
                        Insights, tutorials, and updates from the world of technology and education.
                    </p>
                </div>

                <div className="grid lg:grid-cols-3 gap-12">
                    {/* Main Content - Blog Grid */}
                    <div className="lg:col-span-2">
                        <div className="grid md:grid-cols-2 gap-8">
                            {posts.map((post) => (
                                <Link key={post.id} to={`/blog/${post.slug}`} className="group">
                                    <Card className="h-full hover:-translate-y-1 transition-transform duration-300">
                                        <div className="aspect-video rounded-lg overflow-hidden mb-4">
                                            <img
                                                src={post.image}
                                                alt={post.title}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                        </div>
                                        <div className="flex items-center gap-2 mb-3">
                                            <span className="badge-primary">{post.category}</span>
                                            <span className="text-sm text-neutral-500 dark:text-neutral-400">{post.readTime}</span>
                                        </div>
                                        <h3 className="font-serif font-bold text-xl text-primary-900 dark:text-primary-100 mb-2 group-hover:text-primary-500 transition-colors">
                                            {post.title}
                                        </h3>
                                        <p className="text-neutral-700 dark:text-neutral-300 line-clamp-3 mb-4">
                                            {post.excerpt}
                                        </p>
                                        <div className="flex items-center gap-3 mt-auto pt-4 border-t border-neutral-100 dark:border-neutral-700">
                                            <img
                                                src={post.author.avatar}
                                                alt={post.author.name}
                                                className="w-8 h-8 rounded-full"
                                            />
                                            <div>
                                                <p className="text-sm font-medium text-primary-900 dark:text-primary-100">{post.author.name}</p>
                                                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                                                    {new Date(post.createdAt).toLocaleDateString()}
                                                </p>
                                            </div>
                                        </div>
                                    </Card>
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-8">
                        {/* Search Widget */}
                        <Card>
                            <h3 className="font-serif font-bold text-xl text-primary-900 mb-4">Search</h3>
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Search articles..."
                                    className="w-full px-4 py-2 rounded-lg border border-neutral-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all"
                                />
                                <span className="absolute right-3 top-2.5 text-neutral-400">🔍</span>
                            </div>
                        </Card>

                        {/* Categories Widget */}
                        <Card>
                            <h3 className="font-serif font-bold text-xl text-primary-900 mb-4">Categories</h3>
                            <div className="space-y-2">
                                {['Technology', 'Education', 'Career Advice', 'Student Stories', 'Platform Updates'].map((cat, i) => (
                                    <div key={i} className="flex items-center justify-between p-2 hover:bg-neutral-50 rounded-lg cursor-pointer transition-colors group">
                                        <span className="text-neutral-700 group-hover:text-primary-600">{cat}</span>
                                        <span className="bg-neutral-100 text-neutral-500 text-xs px-2 py-1 rounded-full group-hover:bg-primary-100 group-hover:text-primary-600">
                                            {Math.floor(Math.random() * 10) + 1}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </Card>

                        {/* Newsletter Widget */}
                        <Card className="bg-gradient-primary text-white">
                            <h3 className="font-serif font-bold text-xl mb-2">Subscribe</h3>
                            <p className="text-primary-100 text-sm mb-4">
                                Get the latest updates and learning tips directly in your inbox.
                            </p>
                            <input
                                type="email"
                                placeholder="Your email address"
                                className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-primary-200 focus:bg-white/20 outline-none mb-3"
                            />
                            <button className="w-full bg-white text-primary-900 font-bold py-2 rounded-lg hover:bg-primary-50 transition-colors">
                                Subscribe Now
                            </button>
                        </Card>

                        {/* Popular Tags */}
                        <Card>
                            <h3 className="font-serif font-bold text-xl text-primary-900 mb-4">Popular Tags</h3>
                            <div className="flex flex-wrap gap-2">
                                {['React', 'JavaScript', 'Design', 'Career', 'Learning', 'Web', 'Data', 'AI'].map((tag, i) => (
                                    <span key={i} className="px-3 py-1 bg-neutral-100 text-neutral-600 rounded-full text-sm hover:bg-primary-100 hover:text-primary-600 cursor-pointer transition-colors">
                                        #{tag}
                                    </span>
                                ))}
                            </div>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Blog;
