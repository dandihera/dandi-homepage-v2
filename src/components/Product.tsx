"use client";

import { motion } from "framer-motion";

const modules = [
  {
    name: "통합 게시판 시스템",
    desc: "카테고리별 게시판 생성, AI 기반 콘텐츠 자동 분류·태깅, 첨부파일 관리, 전문 검색(Full-text Search)을 하나의 모듈로 제공합니다. 구조화·비구조화 데이터를 통합 관리합니다.",
    tag: "Core",
  },
  {
    name: "권한 및 조직 관리",
    desc: "부서·직급·역할 기반의 RBAC 권한 제어. 조직도에 따라 메뉴·데이터 접근 범위가 자동 설정되며, 멀티테넌트 환경에서도 완전한 데이터 격리를 보장합니다.",
    tag: "Core",
  },
  {
    name: "AI 업무 에이전트",
    desc: "LLM 기반 멀티 에이전트가 반복 업무를 자동 처리합니다. 승인 요청, 보고서 생성, 데이터 입력을 자연어 명령으로 수행하며 RAG를 통해 사내 문서를 참조합니다.",
    tag: "v4 New",
  },
  {
    name: "워크플로 엔진",
    desc: "승인 프로세스, 알림 트리거, 상태 전이를 시각적 편집기로 설계합니다. Event-Driven 아키텍처 기반으로 코드 없이 복잡한 업무 흐름을 자동화하고 모니터링합니다.",
    tag: "v4 New",
  },
  {
    name: "커뮤니티 플랫폼",
    desc: "사내 소통, 공지사항, Q&A를 통합 관리합니다. AI가 게시글을 자동 분류하고 Vector DB 기반 유사 콘텐츠를 추천하여 사용자 참여도를 높입니다.",
    tag: "Enhanced",
  },
  {
    name: "API & 연동",
    desc: "REST·GraphQL 이중 API로 외부 시스템과 연동합니다. MCP(Model Context Protocol)를 통한 AI 에이전트 간 통신과 웹훅 기반 실시간 이벤트 전달을 지원합니다.",
    tag: "v4 New",
  },
];

export default function Product() {
  return (
    <section id="solution" className="py-20 sm:py-28 px-6">
      <div className="max-w-5xl mx-auto">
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
            HERA v4
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">
            구축형 엔터프라이즈 플랫폼
          </h2>
          <p
            className="max-w-xl text-sm leading-relaxed"
            style={{ color: "var(--fg-muted)" }}
          >
            HERA는 기업 운영에 필요한 핵심 모듈을 MSA 구조로 제공합니다.
            필요한 기능만 선택하여 배포하고, 조직 규모에 맞게 독립적으로 확장할 수 있습니다.
            v3에서 검증된 안정성 위에 AI 에이전트와 워크플로 자동화를 더했습니다.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px" style={{ background: "var(--border)", borderRadius: "12px", overflow: "hidden" }}>
          {modules.map((mod, i) => (
            <motion.div
              key={mod.name}
              className="p-6"
              style={{ background: "var(--surface)" }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
            >
              <div className="flex items-center gap-2 mb-3">
                <span
                  className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded"
                  style={{
                    background: mod.tag === "v4 New" ? "var(--accent)" : "var(--border)",
                    color: mod.tag === "v4 New" ? "white" : "var(--fg-muted)",
                  }}
                >
                  {mod.tag}
                </span>
              </div>
              <h3 className="text-base font-semibold mb-2">{mod.name}</h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--fg-muted)" }}>
                {mod.desc}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-10 rounded-lg p-6 border"
          style={{
            background: "var(--bg-secondary)",
            borderColor: "var(--border)",
          }}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <h3 className="text-sm font-semibold mb-3">HERA v4 아키텍처</h3>
          <div className="grid sm:grid-cols-4 gap-4 text-xs" style={{ color: "var(--fg-muted)" }}>
            <div>
              <div className="font-medium mb-1" style={{ color: "var(--fg)" }}>백엔드</div>
              Java 25 · Spring Boot 3<br />
              MSA · Event-Driven<br />
              도메인별 독립 배포
            </div>
            <div>
              <div className="font-medium mb-1" style={{ color: "var(--fg)" }}>프론트엔드</div>
              React · Next.js 14<br />
              TypeScript · Tailwind<br />
              SSR · 정적 생성
            </div>
            <div>
              <div className="font-medium mb-1" style={{ color: "var(--fg)" }}>AI & 데이터</div>
              LLM · RAG Pipeline<br />
              PostgreSQL · Redis<br />
              Vector DB · MCP
            </div>
            <div>
              <div className="font-medium mb-1" style={{ color: "var(--fg)" }}>인프라</div>
              Docker · Kubernetes<br />
              CI/CD · GitHub Actions<br />
              멀티테넌트 격리
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
