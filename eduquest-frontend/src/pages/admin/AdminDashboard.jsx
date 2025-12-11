import { useState } from 'react';
import UserManagement from './UserManagement';
import CourseManagement from './CourseManagement';

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('users');

    return (
        <div className="min-h-screen bg-neutral-50 py-8">
            <div className="container mx-auto px-4">
                <div className="mb-8">
                    <h1 className="text-3xl font-serif text-primary-900 mb-2">Admin Dashboard</h1>
                    <p className="text-neutral-600">Manage users, courses, and platform settings.</p>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-neutral-200 overflow-hidden">
                    <div className="border-b border-neutral-200">
                        <nav className="flex">
                            <button
                                onClick={() => setActiveTab('users')}
                                className={`px-6 py-4 text-sm font-medium transition-colors ${activeTab === 'users'
                                        ? 'border-b-2 border-primary-500 text-primary-600'
                                        : 'text-neutral-500 hover:text-neutral-700'
                                    }`}
                            >
                                Users
                            </button>
                            <button
                                onClick={() => setActiveTab('courses')}
                                className={`px-6 py-4 text-sm font-medium transition-colors ${activeTab === 'courses'
                                        ? 'border-b-2 border-primary-500 text-primary-600'
                                        : 'text-neutral-500 hover:text-neutral-700'
                                    }`}
                            >
                                Courses
                            </button>
                        </nav>
                    </div>

                    <div className="p-6">
                        {activeTab === 'users' ? <UserManagement /> : <CourseManagement />}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
