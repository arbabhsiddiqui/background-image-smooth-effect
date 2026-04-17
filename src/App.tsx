import { useState } from "react";
import { motion } from "framer-motion";

type Item = {
  id: number;
  title: string;
  content: string;
};

const items: Item[] = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  title: `Section ${i + 1}`,
  content:
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
}));

export default function App() {
  const [openIds, setOpenIds] = useState<number[]>(
    items.map((i) => i.id)
  );

  const toggle = (id: number) => {
    setOpenIds((prev) =>
      prev.includes(id)
        ? prev.filter((i) => i !== id)
        : [...prev, id]
    );
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center p-6"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')",
      }}
    >
      <div className="w-full max-w-2xl bg-white/80 backdrop-blur-md rounded-2xl shadow-xl p-6">
        <h1 className="text-2xl font-bold mb-6 text-center">
          Smooth Accordion
        </h1>

        <div className="space-y-3">
          {items.map((item) => {
            const isOpen = openIds.includes(item.id);

            return (
              <div
                key={item.id}
                className="border border-gray-300 rounded-lg overflow-hidden"
              >
                {/* Header */}
                <button
                  onClick={() => toggle(item.id)}
                  className="w-full flex justify-between items-center px-4 py-3 bg-gray-100 hover:bg-gray-200"
                >
                  <span>{item.title}</span>
                  <span
                    className={`transition-transform ${isOpen ? "rotate-180" : ""
                      }`}
                  >
                    ⌄
                  </span>
                </button>

                {/* ✅ Smooth Animation */}
                <motion.div
                  initial={false}
                  animate={{ height: isOpen ? "auto" : 0 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="px-4 py-3">
                    <p>{item.content}</p>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}