import { motion } from 'framer-motion'
import { reveal } from '../constants/animation'

export function SectionHeading({ eyebrow, title, description, number }) {
  return (
    <motion.div
      className="section-heading"
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
    >
      <div className="section-heading-top">
        <span className="eyebrow"><span />{eyebrow}</span>
        <span className="section-number">{number}</span>
      </div>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </motion.div>
  )
}
