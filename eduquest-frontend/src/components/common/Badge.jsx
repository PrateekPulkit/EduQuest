import PropTypes from 'prop-types';

const Badge = ({
    children,
    variant = 'primary',
    className = '',
    ...props
}) => {
    const variantClasses = {
        primary: 'badge-primary',
        success: 'badge-success',
        warning: 'badge-warning',
        error: 'badge-error',
    };

    return (
        <span className={`badge ${variantClasses[variant]} ${className}`} {...props}>
            {children}
        </span>
    );
};

Badge.propTypes = {
    children: PropTypes.node.isRequired,
    variant: PropTypes.oneOf(['primary', 'success', 'warning', 'error']),
    className: PropTypes.string,
};

export default Badge;
