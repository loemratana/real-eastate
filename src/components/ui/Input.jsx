import { motion } from 'framer-motion';

export default function Input({
  className,
  type = 'text',
  placeholder,
  icon: Icon,
  ...props
}) {
  return (
    <motion.div
      whileFocus={{ scale: 1.02 }}
      className="relative"
    >
      {Icon && (
        <Icon className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400 pointer-events-none" />
      )}
      <input
        type={type}
        placeholder={placeholder}
        className={(
          'w-full px-6 py-4 text-lg bg-white border-2 border-gray-200 rounded-full outline-none focus:border-primary transition-all duration-300 placeholder:text-gray-400',
          Icon && 'pl-14',
          className
        )}
        {...props}
      />
    </motion.div>
  );
}