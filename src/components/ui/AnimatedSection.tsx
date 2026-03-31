import { motion, type HTMLMotionProps } from 'framer-motion'

interface Props extends HTMLMotionProps<"div"> {
  children: React.ReactNode
  delay?: number
  className?: string
  style?: React.CSSProperties
}

export const AnimatedSection = ({ children, delay = 0, className = "", style, ...props }: Props) => {
  return (
    <motion.div
      className={className}
      style={{ willChange: "transform, filter, opacity", ...style }}
      initial={{ 
        opacity: 0, 
        y: 80, 
        scale: 0.95, 
        filter: 'blur(var(--blur-intense))' 
      }}
      whileInView={{ 
        opacity: 1, 
        y: 0, 
        scale: 1, 
        filter: 'blur(0px)' 
      }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ 
        duration: 1.2, 
        delay: delay, 
        ease: [0.25, 0.46, 0.45, 0.94] 
      }}
      {...props}
    >
      {children}
    </motion.div>
  )
}
