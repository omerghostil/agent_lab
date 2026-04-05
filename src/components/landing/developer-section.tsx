"use client";

import { Check } from "lucide-react";
import { motion } from "framer-motion";

const BULLETS = [
  "API REST לחיבור ערוצי מצלמות וניהול סוכנים",
  "SDK מוכן לאינטגרציה מהירה ב-JavaScript ו-Python",
  "ניהול ספקי מודלים — OpenAI, Gemini ועוד",
  "דשבורד אנליטיקס עם מעקב עלויות בזמן אמת",
];

function CodeBlock() {
  return (
    <div className="bg-neutral-950 rounded-2xl p-6 border border-neutral-800 overflow-x-auto">
      <pre className="font-mono text-xs text-neutral-300 leading-relaxed whitespace-pre" dir="ltr">
        <span className="text-neutral-500">{"// Connect a camera feed"}</span>
        {"\n"}
        <span className="text-white">{"const "}</span>
        {"camera = "}
        <span className="text-white">{"await "}</span>
        {"ghost."}
        <span className="text-white">{"cameras"}</span>
        {".connect({\n"}
        {"  name: "}
        <span className="text-green-400">{'"main-entrance"'}</span>
        {",\n"}
        {"  protocol: "}
        <span className="text-green-400">{'"rtsp"'}</span>
        {",\n"}
        {"  url: "}
        <span className="text-green-400">{'"rtsp://192.168.1.100/stream"'}</span>
        {"\n});\n\n"}
        <span className="text-neutral-500">{"// Send image to agent"}</span>
        {"\n"}
        <span className="text-white">{"const "}</span>
        {"response = "}
        <span className="text-white">{"await "}</span>
        {"ghost."}
        <span className="text-white">{"agents"}</span>
        {".chat({\n"}
        {"  agentId: "}
        <span className="text-green-400">{'"sadeh-security"'}</span>
        {",\n"}
        {"  message: "}
        <span className="text-green-400">{'"מה אתה רואה עכשיו?"'}</span>
        {",\n"}
        {"  image: camera."}
        <span className="text-white">{"capture"}</span>
        {"()\n});\n\n"}
        {"console.log(response."}
        <span className="text-white">{"text"}</span>
        {");"}
      </pre>
    </div>
  );
}

export function DeveloperSection() {
  return (
    <section className="border-t border-neutral-100 bg-neutral-50/50">
      <div className="max-w-6xl mx-auto px-6 py-24 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold border border-neutral-200 rounded-full px-3 py-1 mb-5">
            למפתחים
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-neutral-950">
            בנו את הפלטפורמה שלכם
            <br />
            <span className="text-neutral-400">עם Ghost Agent Lab.</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <CodeBlock />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="space-y-5"
          >
            {BULLETS.map((text) => (
              <div key={text} className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full border border-neutral-200 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 text-neutral-400" strokeWidth={2} />
                </div>
                <p className="text-sm text-neutral-700 leading-relaxed">
                  {text}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
