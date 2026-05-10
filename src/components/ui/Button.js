import { Link } from 'react-router-dom';

function Button({
  children,
  variant = 'primary',
  block = false,
  className = '',
  to,
  type = 'button',
  ...props
}) {
  const classes = ['button', `button-${variant}`];

  if (block) {
    classes.push('button-block');
  }

  if (className) {
    classes.push(className);
  }

  const mergedClassName = classes.join(' ');

  if (to) {
    return (
      <Link to={to} className={mergedClassName} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={mergedClassName} {...props}>
      {children}
    </button>
  );
}

export default Button;
