import { motion } from "framer-motion";

export default function Flower({ flower }) {
  return (
    <div
      className="flower-wrapper"
      style={{
        left: flower.x,
      }}
    >
      <motion.img
        src={flower.image}
        className="flower-image"
        initial={{
          scale: 0,
          opacity: 0,
          y: 60,
        }}
        animate={{
          scale: 1,
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 1.2,
        }}
        style={{
          height: flower.height,
        }}
      />
    </div>
  );
}