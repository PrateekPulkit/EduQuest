import PropTypes from 'prop-types';

const Card = ({
    children,
    bordered = false,
    hover = true,
    padding = true,
    className = '',
    ...props
}) => {
    const classes = bordered ? 'card-bordered' : 'card';
    const hoverClass = hover ? 'hover:shadow-soft-lg hover:-translate-y-1' : '';
    const paddingClass = padding ? '' : '!p-0';

    return (
        <div className={`${classes} ${hoverClass} ${paddingClass} ${className}`} {...props}>
            {children}
        </div>
    );
};

Card.propTypes = {
    children: PropTypes.node.isRequired,
    bordered: PropTypes.bool,
    hover: PropTypes.bool,
    padding: PropTypes.bool,
    className: PropTypes.string,
};

export default Card;
