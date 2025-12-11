import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getCourseById, createCourse, updateCourse } from '../../services/courseService';
import { getAllTeamMembers } from '../../services/teamService';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Card from '../../components/common/Card';
import Alert from '../../components/common/Alert';
import Spinner from '../../components/common/Spinner';

const CourseForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEdit = !!id;

    const [loading, setLoading] = useState(false);
    const [instructors, setInstructors] = useState([]);
    const [error, setError] = useState('');
    const [formData, setFormData] = useState({
        title: '',
        slug: '',
        description: '',
        shortDescription: '',
        thumbnail: '',
        instructorId: '',
        category: 'programming',
        level: 'beginner',
        isFree: true,
        price: 0,
        duration: 0,
        tags: '',
        isPublished: true
    });

    useEffect(() => {
        fetchInstructors();
        if (isEdit) {
            fetchCourse();
        }
    }, [id]);

    const fetchInstructors = async () => {
        try {
            const response = await getAllTeamMembers();
            setInstructors(response);
        } catch (err) {
            console.error('Error fetching instructors:', err);
        }
    };

    const fetchCourse = async () => {
        try {
            setLoading(true);
            const response = await getCourseById(id);
            const course = response;
            setFormData({
                title: course.title || '',
                slug: course.slug || '',
                description: course.description || '',
                shortDescription: course.shortDescription || '',
                thumbnail: course.thumbnail || '',
                instructorId: course.instructor?.id || '',
                category: course.category || 'programming',
                level: course.level || 'beginner',
                isFree: course.isFree !== undefined ? course.isFree : true,
                price: course.price || 0,
                duration: course.duration || 0,
                tags: Array.isArray(course.tags) ? course.tags.join(', ') : '',
                isPublished: course.isPublished !== undefined ? course.isPublished : true
            });
        } catch (err) {
            setError('Failed to load course');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [name]: type === 'checkbox' ? checked : value
        });
    };

    const generateSlug = (title) => {
        return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    };

    const handleTitleChange = (e) => {
        const title = e.target.value;
        setFormData({
            ...formData,
            title,
            slug: generateSlug(title)
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        const instructor = instructors.find(i => i.id === formData.instructorId);
        const tagsArray = formData.tags.split(',').map(t => t.trim()).filter(t => t);

        const courseData = {
            title: formData.title,
            slug: formData.slug,
            description: formData.description,
            shortDescription: formData.shortDescription,
            thumbnail: formData.thumbnail,
            instructor: instructor ? {
                id: instructor.id,
                name: instructor.name,
                avatar: instructor.avatar
            } : null,
            category: formData.category,
            level: formData.level,
            isFree: formData.isFree,
            price: formData.isFree ? 0 : parseFloat(formData.price),
            duration: parseInt(formData.duration),
            rating: 0,
            reviewCount: 0,
            enrollmentCount: 0,
            tags: tagsArray,
            isPublished: formData.isPublished,
            createdAt: isEdit ? undefined : new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        try {
            setLoading(true);
            if (isEdit) {
                await updateCourse(id, courseData);
            } else {
                await createCourse(courseData);
            }
            navigate('/admin/dashboard');
        } catch (err) {
            setError(err.message || 'Failed to save course');
        } finally {
            setLoading(false);
        }
    };

    if (loading && isEdit) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Spinner size="lg" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-neutral-50 py-12 px-4">
            <div className="max-w-4xl mx-auto">
                <h1 className="font-serif text-4xl text-primary-900 mb-8">
                    {isEdit ? 'Edit Course' : 'Create New Course'}
                </h1>

                {error && <Alert type="error" className="mb-6" onClose={() => setError('')}>{error}</Alert>}

                <Card className="p-8">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Title */}
                        <div>
                            <label className="block text-sm font-medium text-neutral-900 mb-2">Course Title</label>
                            <Input
                                name="title"
                                value={formData.title}
                                onChange={handleTitleChange}
                                placeholder="Complete Web Development Bootcamp"
                                required
                            />
                        </div>

                        {/* Slug */}
                        <div>
                            <label className="block text-sm font-medium text-neutral-900 mb-2">Slug (URL)</label>
                            <Input
                                name="slug"
                                value={formData.slug}
                                onChange={handleChange}
                                placeholder="complete-web-development-bootcamp"
                                required
                            />
                        </div>

                        {/* Short Description */}
                        <div>
                            <label className="block text-sm font-medium text-neutral-900 mb-2">Short Description</label>
                            <Input
                                name="shortDescription"
                                value={formData.shortDescription}
                                onChange={handleChange}
                                placeholder="Brief one-liner about the course"
                                required
                            />
                        </div>

                        {/* Full Description */}
                        <div>
                            <label className="block text-sm font-medium text-neutral-900 mb-2">Full Description</label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                rows="6"
                                className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                placeholder="Detailed course description..."
                                required
                            />
                        </div>

                        {/* Thumbnail URL */}
                        <div>
                            <label className="block text-sm font-medium text-neutral-900 mb-2">Thumbnail URL</label>
                            <Input
                                name="thumbnail"
                                value={formData.thumbnail}
                                onChange={handleChange}
                                placeholder="https://images.unsplash.com/..."
                                required
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            {/* Instructor */}
                            <div>
                                <label className="block text-sm font-medium text-neutral-900 mb-2">Instructor</label>
                                <select
                                    name="instructorId"
                                    value={formData.instructorId}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                                    required
                                >
                                    <option value="">Select instructor</option>
                                    {instructors.map(instructor => (
                                        <option key={instructor.id} value={instructor.id}>
                                            {instructor.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Category */}
                            <div>
                                <label className="block text-sm font-medium text-neutral-900 mb-2">Category</label>
                                <select
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                                >
                                    <option value="programming">Programming</option>
                                    <option value="data-science">Data Science</option>
                                    <option value="design">Design</option>
                                    <option value="business">Business</option>
                                    <option value="cybersecurity">Cybersecurity</option>
                                </select>
                            </div>

                            {/* Level */}
                            <div>
                                <label className="block text-sm font-medium text-neutral-900 mb-2">Level</label>
                                <select
                                    name="level"
                                    value={formData.level}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                                >
                                    <option value="beginner">Beginner</option>
                                    <option value="intermediate">Intermediate</option>
                                    <option value="advanced">Advanced</option>
                                </select>
                            </div>

                            {/* Duration */}
                            <div>
                                <label className="block text-sm font-medium text-neutral-900 mb-2">Duration (hours)</label>
                                <Input
                                    name="duration"
                                    type="number"
                                    value={formData.duration}
                                    onChange={handleChange}
                                    placeholder="40"
                                    required
                                />
                            </div>
                        </div>

                        {/* Pricing */}
                        <div className="flex gap-6 items-start">
                            <div className="flex items-center">
                                <input
                                    type="checkbox"
                                    id="isFree"
                                    name="isFree"
                                    checked={formData.isFree}
                                    onChange={handleChange}
                                    className="w-4 h-4"
                                />
                                <label htmlFor="isFree" className="ml-2 text-sm text-neutral-900">Free Course</label>
                            </div>

                            {!formData.isFree && (
                                <div className="flex-1">
                                    <label className="block text-sm font-medium text-neutral-900 mb-2">Price ($)</label>
                                    <Input
                                        name="price"
                                        type="number"
                                        step="0.01"
                                        value={formData.price}
                                        onChange={handleChange}
                                        placeholder="49.99"
                                    />
                                </div>
                            )}
                        </div>

                        {/* Tags */}
                        <div>
                            <label className="block text-sm font-medium text-neutral-900 mb-2">Tags (comma separated)</label>
                            <Input
                                name="tags"
                                value={formData.tags}
                                onChange={handleChange}
                                placeholder="javascript, react, node"
                            />
                        </div>

                        {/* Published */}
                        <div className="flex items-center">
                            <input
                                type="checkbox"
                                id="isPublished"
                                name="isPublished"
                                checked={formData.isPublished}
                                onChange={handleChange}
                                className="w-4 h-4"
                            />
                            <label htmlFor="isPublished" className="ml-2 text-sm text-neutral-900">Publish immediately</label>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-4 pt-6">
                            <Button type="submit" variant="primary" disabled={loading}>
                                {loading ? 'Saving...' : (isEdit ? 'Update Course' : 'Create Course')}
                            </Button>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => navigate('/admin/dashboard')}
                            >
                                Cancel
                            </Button>
                        </div>
                    </form>
                </Card>
            </div>
        </div>
    );
};

export default CourseForm;
