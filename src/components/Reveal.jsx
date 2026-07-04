function Reveal({ as: Tag = 'div', className = '', children, ...props }) {
  return (
    <Tag className={`reveal ${className}`.trim()} {...props}>
      {children}
    </Tag>
  )
}

export default Reveal
