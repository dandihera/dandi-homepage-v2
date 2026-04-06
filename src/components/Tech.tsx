"use client";

import { motion } from "framer-motion";

const layers = [
  {
    label: "AI 레이어",
    desc: "멀티 에이전트 오케스트레이션과 사내 지식 검색을 담당하는 v4 핵심 계층",
    stack: ["LLM 멀티 에이전트", "RAG Pipeline", "Vector DB 검색", "MCP Protocol", "Prompt Engineering"],
    accent: true,
  },
  {
    label: "애플리케이션",
    desc: "도메인별 독립 배포가 가능한 MSA 기반 백엔드와 SSR/SSG 프론트엔드",
    stack: ["Java 25 · Spring Boot 3", "Event-Driven MSA", "REST · GraphQL API", "React · Next.js 14", "TypeScript · Tailwind", "PostgreSQL · Redis"],
    accent: false,
  },
  {
    label: "인프라",
    desc: "멀티테넌트 격리와 자동화된 배포 파이프라인으로 운영 안정성 확보",
    stack: ["Docker · Kubernetes", "CI/CD · GitHub Actions", "멀티테넌트 보안", "AWS · GCP"],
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
