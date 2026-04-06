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
          className="mt-14"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <p className="text-xs mb-3" style={{ color: "var(--fg-subtle)" }}>포함 모듈</p>
          <div className="flex flex-wrap gap-2">
            {["통합 게시판", "권한·조직 관리", "AI 업무 에이전트", "워크플로 엔진", "커뮤니티", "API 연동"].map((tag) => (
              <span
                key={tag}
                className="text-xs px-3 py-1.5 rounded-full border"
                style={{ borderColor: "var(--border)", color: "var(--fg-muted)" }}
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
