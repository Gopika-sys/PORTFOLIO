import { motion as Motion } from 'framer-motion';
import { cardVariant } from '../animations/pageVariants';

const GlassCard = ({ title, text }) => {
  return (
    <Motion.article
      variants={cardVariant}
      initial="initial"
      animate="animate"
      whileHover="hover"
      className="glass-card"
    >
      <h3>{title}</h3>
      <p>{text}</p>
    </Motion.article>
  );
};

export default GlassCard;