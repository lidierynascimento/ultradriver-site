import './style.css'

function Button({ children, variant = 'primary', as: Tag = 'button', className = '', ...props }) {
  return (
    <Tag className={`button button--${variant} ${className}`} {...props}>
      {children}
    </Tag>
  )
}

export default Button
