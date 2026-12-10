import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

export const Reveal = ({ delay = 0, className = "", children, as = "div", ...rest }) => {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y: 42 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 1.1, ease: EASE, delay: delay * 0.1 }}
      {...rest}
    >
      {children}
    </M>
  );
};

// masked title: the line rises out of its own clip box
export const SectionTitle = ({ children, id }) => (
  <motion.h2
    className="section-title"
    data-testid={`${id}-title`}
    initial="hide"
    whileInView="show"
    viewport={{ once: true, amount: 0.1 }}
  >
    <span className="split-line">
      <motion.span
        variants={{ hide: { y: "105%" }, show: { y: "0%" } }}
        transition={{ duration: 1.3, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  </motion.h2>
);
