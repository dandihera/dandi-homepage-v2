"use client";

import { motion } from "framer-motion";

const problems = [
  {
    before: "게시판은 외주, 권한 관리는 별도 시스템, 공지는 이메일",
    after: "하나의 플랫폼에서 게시판·권한·공지를 통합 관리",
  },
  {
    before: "반복 업무를 사람이 직접 처리하고 승인 요청을 수동으로 전달",
    after: "AI 에이전트가 업무 흐름을 학습하고 자동으로 처리",
  },
  {
    before: "시스템 확장 시 전체 재구축이 필요한 모놀리식 구조",
    after: "MSA 기반으로 필요한 모듈만 독립적으로 확장",
  },
];

export default function Problem() {
  return (
    <section
      className="py-20 sm:py-28 px-6"
      style={{ background: "var(--bg-secondary)" }}
    >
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
            Why HERA
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold">
            기업 운영 시스템, 이렇게 바뀝니다
          </h2>
        </motion.div>

        <div className="space-y-6">
          {problems.map((item, i) => (
            <motion.div
              key={i}
              className="grid sm:grid-cols-2 gap-4 sm:gap-8"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <div
                className="rounded-lg p-5 border"
                style={{
                  background: "var(--surface)",
                  borderColor: "var(--border)",
                }}
              >
                <span
                  className="text-xs font-medium uppercase tracking-wider"
                  style={{ color: "var(--fg-subtle)" }}
                >
                  기존
                </span>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--fg-muted)" }}>
                  {item.before}
                </p>
              </div>
              <div
                className="rounded-lg p-5 border"
                style={{
                  background: "var(--surface)",
                  borderColor: "var(--accent)",
                  borderLeftWidth: "3px",
                }}
              >
                <span
                  className="text-xs font-medium uppercase tracking-wider"
                  style={{ color: "var(--accent)" }}
                >
                  HERA 적용 후
                </span>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--fg)" }}>
                  {item.after}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
