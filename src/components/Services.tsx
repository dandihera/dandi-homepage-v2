"use client";

import { motion } from "framer-motion";

const services = [
  {
    num: "01",
    title: "HERA 솔루션 구축",
    desc: "기업 환경을 분석하고 HERA 모듈을 맞춤 구성합니다. 기존 시스템과의 데이터 마이그레이션부터 운영 안정화까지 전 과정을 지원합니다.",
    details: ["요구사항 분석 → 모듈 구성 → 배포 → 운영 지원", "기존 시스템 데이터 마이그레이션 포함"],
  },
  {
    num: "02",
    title: "AI 에이전트 개발",
    desc: "업무 특화 AI 에이전트를 설계하고 개발합니다. 멀티 에이전트 오케스트레이션, 자연어 인터페이스, 한국 서비스 연동까지 실전 경험 기반으로 구현합니다.",
    details: ["LLM 기반 에이전트 설계 및 프롬프트 엔지니어링", "MCP 프로토콜을 통한 에이전트 간 통신"],
  },
  {
    num: "03",
    title: "데이터 컨설팅",
    desc: "기업 데이터를 분석하고 AI 활용 전략을 수립합니다. 데이터 정제, 구조화, AI 모델 적용까지 데이터 기반 의사결정을 지원합니다.",
    details: ["데이터 구조화 및 AI 활용 전략 수립", "RAG 파이프라인 설계 및 벡터 DB 구축"],
  },
  {
    num: "04",
    title: "기술 교육",
    desc: "AI 코딩, 에이전트 설계, 프롬프트 엔지니어링 등 실전 기반의 교육 프로그램을 제공합니다. 조직의 AI 활용 역량을 단계적으로 향상시킵니다.",
    details: ["AI 에이전트 개발 실습 워크숍", "조직 맞춤형 교육 커리큘럼"],
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="py-20 sm:py-28 px-6"
      style={{ background: "var(--bg-secondary)" }}
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <p
            className="text-sm font-medium tracking-wide uppercase mb-3"
            style={{ color: "var(--accent)" }}
          >
            Services
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold">
            솔루션 구축부터 교육까지
          </h2>
        </motion.div>

        <div className="space-y-0 border-t" style={{ borderColor: "var(--border)" }}>
          {services.map((service, i) => (
            <motion.div
              key={service.num}
              className="py-8 border-b"
              style={{ borderColor: "var(--border)" }}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <div className="grid sm:grid-cols-[80px_1fr] gap-4">
                <span
                  className="text-xs font-mono font-bold"
                  style={{ color: "var(--accent)" }}
                >
                  {service.num}
                </span>
                <div>
                  <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
                  <p className="text-sm leading-relaxed mb-3" style={{ color: "var(--fg-muted)" }}>
                    {service.desc}
                  </p>
                  <ul className="space-y-1">
                    {service.details.map((detail, j) => (
                      <li key={j} className="text-xs flex items-start gap-2" style={{ color: "var(--fg-subtle)" }}>
                        <span style={{ color: "var(--accent)" }}>—</span>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
