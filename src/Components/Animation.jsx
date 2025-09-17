import React from 'react'
import { motion } from "framer-motion";

const sections = [
  { id: 1, text: "Section 1 - Hero" },
  { id: 2, text: "Section 2 - About" },
  { id: 3, text: "Section 3 - Services" },
  { id: 4, text: "Section 4 - Contact" },
];
function Animation() {
  return (
    <div>
       <div className="space-y-40 overflow-hidden">
            {sections.map((section, index) => (
              <motion.div
                key={section.id}
                className="h-[60vh] flex items-center justify-center bg-gray-200 rounded-lg shadow-xl"
                initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }} 
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ amount: 0.3 }} // ❌ no 'once', so it triggers every time
              >
                <h1 className="text-3xl font-bold">{section.text}</h1>
              </motion.div>
            ))}
          </div>
    </div>
  )
}

export default Animation
