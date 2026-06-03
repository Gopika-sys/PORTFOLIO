import { motion as Motion } from 'framer-motion';
import { pageVariants, pageTransition } from '../animations/pageVariants';

const PageWrapper = ({ children }) => {
  return (
    <Motion.main
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={pageTransition}
      style={{ padding: '1.5rem 2rem', minHeight: 'calc(100vh - 80px)' }}
    >
      {children}
    </Motion.main>
  );
};

export default PageWrapper;