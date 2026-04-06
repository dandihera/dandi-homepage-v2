"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="pt-32 pb-20 sm:pt-40 sm:pb-28 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p
            className="text-sm font-medium tracking-wide uppercase mb-4"
            style={{ color: "var(--accent)" }}
          >
            Enterprise Platform
          </p>

          <h1 className="text-3xl sm:text-5xl font-bold leading-tight mb-6">
            사내 시스템을 직접 구축하는 대신,
            <br />
            <span style={{ color: "var(--accent)" }}>HERA</span>로 시작하세요.
          </h1>

          <p
            className="text-base sm:text-lg leading-relaxed mb-10 max-w-2xl"
            style={{ color: "var(--fg-muted)" }}
          >
            게시판, 권한 관리, 공지 운영, 업무 자동화까지 — 기업 운영에 필요한 기능을
            하나의 플랫폼에서 관리합니다. HERA v4는 AI 에이전트 기반의 업무 처리와
            마이크로서비스 아키텍처로 규모에 맞게 확장됩니다.
          </p>
        </motion.div>

        <motion.div
          className="flex flex-col sm:flex-row gap-3"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          <a
            href="#solution"
            className="px-6 py-3 rounded-lg font-medium text-white text-sm transition-opacity hover:opacity-90 text-center"
            style={{ background: "var(--accent)" }}
          >
            HERA 기능 살펴보기
          </a>
          <a
            href="#contact"
            className="px-6 py-3 rounded-lg font-medium text-sm border text-center transition-colors"
            style={{
              borderColor: "var(--border)",
              color: "var(--fg)",
            }}
          >
            도입 상담 요청
          </a>
        </motion.div>

        <motion.div
          className="mt-16 grid grid-cols-3 gap-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {[
            { value: "v4", label: "현재 개발 버전" },
            { value: "MSA", label: "마이크로서비스 구조" },
            { value: "AI Agent", label: "자동화 엔진" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-xl sm:text-2xl font-bold" style={{ color: "var(--accent)" }}>
                {stat.value}
              </div>
              <div className="text-xs mt-1" style={{ color: "var(--fg-subtle)" }}>
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
