import { Navigate } from 'react-router-dom';
import PropTypes from 'prop-types';
import { useAuth } from '../../context/AuthContext';
import Spinner from './Spinner';

const ProtectedRoute = ({ children, requireAdmin = false }) => {
    const { user, loading, isAdmin } = useAuth();

    console.log('ProtectedRoute check:', { path: window.location.pathname, user, loading, requireAdmin, isAdmin: isAdmin() });

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Spinner size="lg" />
            </div>
        );
    }

    if (!user) {
        console.log('Redirecting to login: No user');
        return <Navigate to="/login" replace />;
    }

    if (requireAdmin && !isAdmin()) {
        console.log('Redirecting to home: Not admin');
        return <Navigate to="/" replace />;
    }

    return children;
};

ProtectedRoute.propTypes = {
    children: PropTypes.node.isRequired,
    requireAdmin: PropTypes.bool
};

export default ProtectedRoute;
