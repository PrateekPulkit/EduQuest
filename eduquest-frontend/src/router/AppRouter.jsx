import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PageLayout from '../layout/PageLayout';
import ProtectedRoute from '../components/common/ProtectedRoute';

// Pages
import Home from '../pages/Home';
import About from '../pages/About';
import Courses from '../pages/Courses';
import CourseDetail from '../pages/CourseDetail';
import Team from '../pages/Team';
import Testimonials from '../pages/Testimonials';
import Pricing from '../pages/Pricing';
import Blog from '../pages/Blog';
import BlogPost from '../pages/BlogPost';
import Contact from '../pages/Contact';
import Login from '../pages/Login';
import Register from '../pages/Register';
import MyCourses from '../pages/MyCourses';
import Payment from '../pages/Payment';

// Lazy load admin pages
import AdminDashboard from '../pages/admin/AdminDashboard';
import CourseForm from '../pages/admin/CourseForm';

const AppRouter = () => {
    return (
        <BrowserRouter>
            <PageLayout>
                <Routes>
                    {/* Public Routes */}
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/courses" element={<Courses />} />
                    <Route path="/courses/:id" element={<CourseDetail />} />
                    <Route path="/team" element={<Team />} />
                    <Route path="/testimonials" element={<Testimonials />} />
                    <Route path="/pricing" element={<Pricing />} />
                    <Route path="/blog" element={<Blog />} />
                    <Route path="/blog/:slug" element={<BlogPost />} />
                    <Route path="/contact" element={<Contact />} />

                    {/* Auth Routes */}
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />

                    {/* Protected Student Routes */}
                    <Route
                        path="/my-courses"
                        element={
                            <ProtectedRoute>
                                <MyCourses />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/payment/:courseId"
                        element={
                            <ProtectedRoute>
                                <Payment />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/payment/subscription/:planId"
                        element={
                            <ProtectedRoute>
                                <Payment />
                            </ProtectedRoute>
                        }
                    />

                    {/* Protected Admin Routes */}
                    <Route
                        path="/admin/dashboard"
                        element={
                            <ProtectedRoute requireAdmin={true}>
                                <AdminDashboard />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/admin/courses/new"
                        element={
                            <ProtectedRoute requireAdmin={true}>
                                <CourseForm />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/admin/courses/:id/edit"
                        element={
                            <ProtectedRoute requireAdmin={true}>
                                <CourseForm />
                            </ProtectedRoute>
                        }
                    />
                </Routes>
            </PageLayout>
        </BrowserRouter>
    );
};

export default AppRouter;
