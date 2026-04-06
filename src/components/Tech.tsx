"use client";

import { motion } from "framer-motion";

const capabilities = [
  {
    category: "AI & 머신러닝",
    items: ["LLM / AI Agent", "Prompt Engineering", "RAG / Vector DB", "MCP Protocol"],
  },
  {
    category: "백엔드",
    items: ["Java 25 / Spring Boot", "MSA Architecture", "REST / GraphQL API", "PostgreSQL / Redis"],
  },
  {
    category: "프론트엔드",
    items: ["React / Next.js", "TypeScript", "Tailwind CSS", "반응형 설계"],
  },
  {
    category: "인프라",
    items: ["Docker / Kubernetes", "CI/CD Pipeline", "GitHub Actions", "AWS / GCP"],
  },
];

export default function Tech() {
  return (
    <section id="tech" className="py-20 sm:py-28 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p
            className="text-sm font-medium tracking-wide uppercase mb-3"
            style={{ color: "var(--accent)" }}
          >
            Capabilities
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">
            기술 역량
          </h2>
          <p
            className="text-sm max-w-lg"
            style={{ color: "var(--fg-muted)" }}
          >
            HERA를 설계하고 운영하는 데 사용되는 기술 스택입니다.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-8">
          {capabilities.map((cap, i) => (
            <motion.div
              key={cap.category}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <h3
                className="text-xs font-semibold uppercase tracking-wider mb-4 pb-2 border-b"
                style={{ color: "var(--accent)", borderColor: "var(--border)" }}
              >
                {cap.category}
              </h3>
              <ul className="space-y-2">
                {cap.items.map((item) => (
                  <li
                    key={item}
                    className="text-sm"
                    style={{ color: "var(--fg-muted)" }}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
