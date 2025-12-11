import { useState, useEffect } from 'react';
import { getAllUsers, deleteUser, updateUserRole } from '../../services/userService';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Alert from '../../components/common/Alert';

const UserManagement = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            setLoading(true);
            const data = await getAllUsers();
            setUsers(data);
        } catch (err) {
            setError('Failed to load users');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (userId) => {
        if (!window.confirm('Are you sure you want to delete this user?')) return;

        try {
            await deleteUser(userId);
            setUsers(users.filter(user => user.id !== userId));
            setSuccess('User deleted successfully');
        } catch (err) {
            setError('Failed to delete user');
        }
    };

    const handleRoleUpdate = async (userId, newRole) => {
        try {
            await updateUserRole(userId, newRole);
            setUsers(users.map(user =>
                user.id === userId ? { ...user, role: newRole } : user
            ));
            setSuccess('User role updated successfully');
        } catch (err) {
            setError('Failed to update user role');
        }
    };

    if (loading) return <div>Loading users...</div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-serif text-primary-900">User Management</h2>
                <span className="text-neutral-600">Total Users: {users.length}</span>
            </div>

            {error && <Alert type="error" message={error} onClose={() => setError('')} />}
            {success && <Alert type="success" message={success} onClose={() => setSuccess('')} />}

            <div className="grid gap-4">
                {users.map(user => (
                    <Card key={user.id} className="flex justify-between items-center p-4">
                        <div className="flex items-center space-x-4">
                            <img
                                src={user.avatar || `https://ui-avatars.com/api/?name=${user.name}`}
                                alt={user.name}
                                className="w-10 h-10 rounded-full"
                            />
                            <div>
                                <h3 className="font-medium text-neutral-900">{user.name}</h3>
                                <p className="text-sm text-neutral-500">{user.email}</p>
                            </div>
                        </div>

                        <div className="flex items-center space-x-4">
                            <select
                                value={user.role}
                                onChange={(e) => handleRoleUpdate(user.id, e.target.value)}
                                className="px-3 py-1 border border-neutral-300 rounded-md text-sm focus:ring-primary-500 focus:border-primary-500"
                            >
                                <option value="student">Student</option>
                                <option value="admin">Admin</option>
                            </select>

                            <Button
                                variant="outline"
                                className="text-red-600 border-red-200 hover:bg-red-50 hover:border-red-300"
                                onClick={() => handleDelete(user.id)}
                            >
                                Delete
                            </Button>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default UserManagement;
