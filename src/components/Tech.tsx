"use client";

import { motion } from "framer-motion";

const layers = [
  {
    label: "AI 레이어",
    desc: "업무 자동화와 지식 검색을 담당하는 최상위 계층",
    stack: ["LLM / AI Agent", "Prompt Engineering", "RAG · Vector DB", "MCP Protocol"],
    accent: true,
  },
  {
    label: "애플리케이션",
    desc: "HERA 모듈을 구성하는 백엔드와 프론트엔드 기술 스택",
    stack: ["Java 25 · Spring Boot 3", "MSA · Event-Driven", "React · Next.js 14", "TypeScript · Tailwind CSS", "PostgreSQL · Redis"],
    accent: false,
  },
  {
    label: "인프라",
    desc: "확장성과 운영 안정성을 보장하는 배포 및 자동화 기반",
    stack: ["Docker · Kubernetes", "CI/CD · GitHub Actions", "AWS · GCP"],
    accent: false,
  },
];

export default function Tech() {
  return (
    <section id="tech" className="py-16 sm:py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">
            기술 역량
          </h2>
          <p className="text-sm" style={{ color: "var(--fg-muted)" }}>
            HERA를 설계하고 운영하는 전체 기술 스택입니다.
          </p>
        </motion.div>

        <div className="space-y-px rounded-xl overflow-hidden border" style={{ borderColor: "var(--border)" }}>
          {layers.map((layer, i) => (
            <motion.div
              key={layer.label}
              className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-8 px-6 py-5"
              style={{ background: "var(--surface)" }}
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <div className="sm:w-44 flex-shrink-0">
                <span
                  className="text-xs font-semibold"
                  style={{ color: layer.accent ? "var(--accent)" : "var(--fg)" }}
                >
                  {layer.label}
                </span>
                <p className="text-xs mt-1 leading-snug" style={{ color: "var(--fg-subtle)" }}>
                  {layer.desc}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {layer.stack.map((item) => (
                  <span
                    key={item}
                    className="text-xs px-2.5 py-1 rounded-md border"
                    style={{
                      borderColor: layer.accent ? "color-mix(in srgb, var(--accent) 30%, transparent)" : "var(--border)",
                      color: layer.accent ? "var(--accent)" : "var(--fg-muted)",
                      background: layer.accent ? "color-mix(in srgb, var(--accent) 6%, transparent)" : "transparent",
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
