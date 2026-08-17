import { motion } from "framer-motion";

type SkillCardProps = {
  icon: React.ReactNode;
  name: string;
};

const SkillCard = ({ icon, name }: SkillCardProps) => {
  return (
    <motion.div
      whileHover={{
        y: -8,
        scale: 1.05,
      }}
      transition={{ duration: 0.25 }}
      className="
        group
        rounded-2xl
        p-6
        flex
        flex-col
        items-center
        justify-center
        gap-4
        border
        cursor-pointer
      "
      style={{
        background: "var(--surface)",
        borderColor: "var(--border)",
      }}
    >
      <div
        className="
          w-16
          h-16
          rounded-full
          flex
          items-center
          justify-center
          text-3xl
          transition-all
          duration-300
          group-hover:scale-110
        "
        style={{
          background: "rgba(124,58,237,.12)",
          color: "var(--primary)",
        }}
      >
        {icon}
      </div>

      <h3
        className="font-semibold text-lg"
        style={{ color: "var(--text)" }}
      >
        {name}
      </h3>
    </motion.div>
  );
};

export default SkillCard;