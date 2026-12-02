/**
 * sr 포트폴리오
 * React + Tailwind CSS
 */

 const ACCENT = "#f2a65a";

 const PROFILE = {
   name: "Yoon Saerom",
   prompt: "yoon@flowcode:~$",
   role: "시니어 풀스택 개발자 · 14년차",
   intro:
     "예약·결제·정산 같은 서비스 핵심 로직과 금융기관 전문 연동, 운영 DB 튜닝을 해온 14년차 풀스택 개발자입니다. 기획부터 배포, 운영까지 맡은 서비스는 끝까지 책임집니다.",
   tags: ["spring-boot", "mysql", "oracle", "react", "php", "infra"],
   resumeUrl: "/resume_yoonsaerom.pdf",
   email: "dev.yoonsr@gmail.com",
   linkedin: "https://www.linkedin.com/in/your-id", // TODO
 };

 // 크몽·숨고처럼 외부 연락처를 올리면 안 되는 곳에 공유할 때 쓰는 값
 // 예) https://내도메인/?from=kmong  또는  ?from=soomgo
 const MARKET_SOURCES = ["kmong", "soomgo"];

 // 주소의 ?from= 값을 읽어서, 위 목록에 있으면 true
 function isMarketView() {
   if (typeof window === "undefined") return false;
   const from = new URLSearchParams(window.location.search).get("from");
   return MARKET_SOURCES.includes((from || "").toLowerCase());
 }

 const OWNERSHIP = {
   solo: { label: "전담 개발", highlight: true },
   lead: { label: "개발 리드", highlight: false },
   team: { label: "팀 참여", highlight: false },
 };

 // 주요 케이스 스터디 — "무엇을 만들었나"보다 "무엇을 어떻게 해결했나"
 // flow: 구조도(모노스페이스로 그대로 출력), points: 핵심 문제와 해결
 const CASES = [
   {
     title: "토글",
     subtitle: "언어 교육 티켓 플랫폼",
     role: "개발팀 리드",
     period: "2022 – 2025",
     ownership: "solo",
     status: "서비스 종료",
     stack: "mysql · 가비아 서버 2대", // TODO: 백엔드 언어/프레임워크 추가
     summary:
       "학생·튜터·관리자 세 주체가 얽힌 수업 예약·결제·정산 플랫폼을 처음부터 혼자 설계·개발하고 3년간 운영했습니다.",
     flow: [
       "학생  티켓 구매 → 수업 예약 → 수업 진행·티켓 차감 → (취소·환불)",
       "튜터  프로필·수업 등록 → 관리자 승인 → 결제 알림 → 수업 → 정산",
     ],
     points: [
       {
         title: "예약 중복 방지",
         body: "같은 튜터·같은 시간대에 예약이 두 건 잡히지 않도록 예약 로직을 설계했습니다.",
       },
       {
         title: "취소·환불 로직",
         body: "취소 시점별 티켓 차감·환불과 튜터 정산 반영까지 경우의 수가 많은 부분을, 운영 중 발생한 실제 케이스를 기준으로 팀과 함께 수정·검증을 반복하며 안정화했습니다.",
       },
       {
         title: "DB Job 자동 처리",
         body: "시간이 지나면 바뀌어야 하는 상태 변경 같은 반복 작업을 DB Job으로 자동화해 수작업 없이 처리되도록 했습니다.",
       },
       {
         title: "예약 사용성 개선",
         body: "실사용 피드백을 바탕으로 예약 화면 흐름을 여러 차례 개선했습니다.",
       },
       {
         title: "리드",
         body: "프론트엔드 개발자 합류 후 업무를 분담하고, 백엔드와 전체 설계를 담당했습니다.",
       },
     ],
   },
   {
     title: "KRG",
     subtitle: "금융기관(KCB) 본인인증 전문 연동",
     role: "백엔드 외주",
     period: "2023",
     ownership: "solo",
     stack: "php · tcp/ip socket",
     summary:
       "REST API가 아닌 TCP/IP 고정길이 전문 방식으로 KCB 본인인증을 연동했습니다. IP 오픈 후 개발·테스트까지 약 1개월에 완료했습니다.",
     flow: [
       "사용자 요청 → 고정길이 전문 생성(ASCII)",
       "→ KCB 소켓 연결(요청 단위) → 응답 수신",
       "→ 전문 파싱·검증 → 응답 코드별 처리 → 결과 반환",
       "             └ 타임아웃 처리 · 통신 로그 기록",
     ],
     points: [
       {
         title: "고정길이 전문 생성·파싱",
         body: "명세서의 필드 길이·패딩 규칙에 맞춰 요청 전문을 만들고, 응답을 위치 기준으로 잘라 검증했습니다. 키가 없는 형식이라 한 바이트만 어긋나도 이후 데이터가 모두 밀리기 때문에 필드 단위 검증을 두었습니다.",
       },
       {
         title: "장애 대비",
         body: "타임아웃 처리, 응답 코드별 분기, 요청·응답 통신 로그를 구현해 외부 기관 연동 문제를 추적할 수 있게 했습니다.",
       },
       {
         title: "연동 절차",
         body: "KCB 측 접속 IP 등록(화이트리스트) 후 개발·테스트를 거쳐 운영에 반영했습니다.",
       },
     ],
   },
   {
     title: "미트kg",
     subtitle: "정육 쇼핑몰 · 관리자",
     role: "전담 개발",
     period: "2025",
     ownership: "solo",
     stack: "spring-boot · react · mysql · 가비아 클라우드",
     href: "https://meatkg.co.kr/",
     summary:
       "쇼핑몰·관리자·결제·외부 연동까지 혼자 개발해 운영 중입니다.",
     flow: [
       "React (쇼핑몰 · 관리자)",
       "  → Spring Boot API → MySQL",
       "      ├ 포트원 → KG이니시스 (결제 · 웹훅)",
       "      ├ 카카오 로그인 · 알림톡",
       "      └ 채널톡",
       "  DB Job → 주문 상태 변경 · 포인트 적립",
     ],
     points: [
       {
         title: "서버 측 결제 확인",
         body: "포트원 웹훅으로 서버에서 결제 결과를 직접 확인한 뒤 주문을 확정하고, 결제완료 시점에 재고를 차감합니다.",
       },
       {
         title: "주문 상태 관리",
         body: "결제완료 → 배송준비 → 배송중 → 완료, 취소·환불까지 주문 상태 흐름을 관리합니다.",
       },
       {
         title: "DB Job 자동 처리",
         body: "주문 상태 변경과 포인트 적립을 DB Job으로 자동 처리해, 운영자가 건별로 손대지 않아도 정해진 시점에 일괄 반영되도록 했습니다.",
       },
     ],
   },
   {
     title: "넥솔위즈빌",
     subtitle: "자동차 정비 · CRM 시스템",
     role: "기업부설연구소 선임연구원",
     period: "2008 – 2018",
     ownership: "team",
     stack: "java · spring · oracle",
     summary:
       "전국 서비스센터가 사용하는 쉐보레·코오롱모터스 웹 정비·CRM 시스템을 10년간 개발·운영했습니다. 글로벌 GM 보증 시스템 연계, 대규모 배치 운영, 성능 튜닝을 담당했고, 후반에는 레거시 정비 시스템 '바로정비' 버전업을 리드했습니다.",
     flow: [
       "전국 서비스센터 (웹)",
       "  → 정비·CRM 시스템 (Java · Spring) → Oracle",
       "      ├ 글로벌 GM 보증 시스템 연계 (SOAP)",
       "      └ 배치: 데이터 집계 · GM 본사 고객/차량 데이터 정합 · 회계",
     ],
     points: [
       {
         title: "글로벌 GM 보증 시스템 연계",
         body: "정비 시스템과 글로벌 GM 보증 시스템을 SOAP 방식으로 연계해, 보증 관련 데이터를 본사 시스템과 주고받도록 했습니다.",
       },
       {
         title: "대규모 배치 운영",
         body: "데이터 집계, GM 본사와의 고객·차량 데이터 정합, 회계 등 다수의 배치를 운영했습니다. 팀원들과 매일 아침 배치 로그와 결과 데이터를 점검하고, 이상이 있으면 바로 조치했습니다.",
       },
       {
         title: "쿼리 튜닝 · 인덱스 설계",
         body: "데이터가 쌓이며 느려진 매출 화면 등의 쿼리를 분석해 튜닝하고 인덱스를 설계해 조회 속도를 개선했습니다.",
       },
       {
         title: "CRM 고객 지표",
         body: "고객별 정비 건수와 재방문율을 확인하는 CRM 기능을 개발·운영했습니다.",
       },
       {
         title: "지속적인 기능 개선 · 버전업",
         body: "운영 중인 정비 시스템을 계속 개선하면서, 캠페인·이벤트가 생길 때마다 기능을 추가하고 버전업했습니다.",
       },
       {
         title: "레거시 '바로정비' 버전업 리드",
         body: "운영 담당에서 개발 전담으로 역할이 바뀐 뒤, 팀 내 단독 담당자로 외주팀과 협업해 웹 정비 시스템 '바로정비'의 레거시 버전업을 진행했습니다.",
       },
     ],
   },
 ];

 // 기타 작업 — 홈페이지·사이드 프로젝트 (작게)
 const OTHER_WORKS = [
   {
     title: "부천시 리틀 야구단",
     desc: "팀 홈페이지 · 구글 시트 경기 일정 연동",
     stack: "react · tailwind · vercel",
     href: "https://bucheon-baseball.kr/",
   },
   {
     title: "지코리아",
     desc: "반도체 부품 기업 홈페이지",
     stack: "react · tailwind · mongodb",
     href: "https://www.g-korea.co.kr/",
   },
   {
     title: "포슬",
     desc: "소상공인용 AI SNS 콘텐츠 생성 서비스 (사이드 프로젝트)",
     stack: "react · node.js · ai",
     href: "https://posle.vercel.app/login",
   },
 ];

 // status: 서비스가 종료된 경우에만 적어주세요 (별도 '종료된 프로젝트' 섹션 대신)
 const EXPERIENCE = [
   {
     company: "플로우코드",
     role: "프리랜서 · 풀스택 개발",
     period: "2025 – 현재",
     ownership: "solo",
     highlight: "쇼핑몰(결제·주문·외부 API 연동)과 기업 홈페이지 설계부터 배포·운영까지",
   },
   {
     company: "토글",
     role: "개발팀 리드",
     period: "2022 – 2025",
     ownership: "solo",
     status: "서비스 종료",
     highlight: "언어 교육 티켓 플랫폼 초기 설계·개발, 예약·결제·정산 운영",
   },
   {
     company: "KRG",
     role: "백엔드 외주 개발",
     period: "2023",
     ownership: "solo",
     highlight: "KCB 본인인증 TCP/IP 전문 연동",
   },
   {
     company: "아이와트립",
     role: "개발팀 매니저",
     period: "2021 – 2022",
     ownership: "team",
     highlight: "키즈 체험 플랫폼 입점사 시스템 리뉴얼, 벤더사 주문 연동 API",
   },
   {
     company: "넥솔위즈빌",
     role: "기업부설연구소 선임연구원",
     period: "2008 – 2018",
     ownership: "team",
     highlight: "쉐보레, 코오롱모터스 정비·CRM 시스템 개발, 운영 · GM 보증 시스템 연계, 배치, 쿼리 튜닝",
   },
 ];

 const STACK = [
   { area: "Backend", items: "Spring Boot, Spring MVC, PHP / CodeIgniter" },
   { area: "Database", items: "MySQL, Oracle, MongoDB" },
   { area: "Integration", items: "PG 결제(포트원), TCP/IP 전문 통신, SOAP, 카카오 API" },
   { area: "Frontend", items: "React, Tailwind CSS, JavaScript, jQuery" },
   { area: "Infra", items: "Linux, Nginx, Vercel, Git" },
 ];

 const mono = "font-['JetBrains_Mono',ui-monospace,monospace]";
 const focus =
   "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f2a65a]";

 function SectionLabel({ children }) {
   return <h2 className={`${mono} text-[13px] font-normal text-[#a3a8ad]`}>// {children}</h2>;
 }

 function Tag({ children, filled = false }) {
   return (
     <span
       className={`${mono} whitespace-nowrap rounded px-1.5 py-0.5 text-[10px] ${
         filled ? "font-medium text-[#121416]" : "border border-[#3a3f44] text-[#c9c5be]"
       }`}
       style={filled ? { backgroundColor: ACCENT } : undefined}
     >
       {children}
     </span>
   );
 }

 function OwnershipBadge({ type }) {
   const o = OWNERSHIP[type];
   if (!o) return null;
   return <Tag filled={o.highlight}>{o.label}</Tag>;
 }

 function Panel({ label, children, className = "" }) {
   return (
     // [수정] min-w-0: 그리드 칸이 내용 때문에 화면 밖으로 늘어나지 않게
     // [수정] 모바일은 안쪽 여백을 조금 줄임 (p-5 → sm 이상 p-6)
     <section
       className={`flex min-w-0 flex-col gap-4 rounded-[10px] border border-[#2a2e32] bg-[#1f2327] p-5 sm:p-6 ${className}`}
     >
       <SectionLabel>{label}</SectionLabel>
       {children}
     </section>
   );
 }

 // 케이스 스터디 카드 — 요약은 항상 보이고, 구조·문제 해결은 펼쳐서 봄
 function CaseCard({ item, index, defaultOpen = false }) {
   return (
     <details
       open={defaultOpen}
       className="group min-w-0 rounded-[10px] border border-[#2a2e32] bg-[#1f2327] open:border-[#3a3f44]"
     >
       <summary
         className={`flex cursor-pointer list-none flex-col gap-2 p-5 sm:p-6 [&::-webkit-details-marker]:hidden ${focus} rounded-[10px]`}
       >
         <div className="flex flex-wrap items-center gap-1.5">
           <span className={`${mono} text-xs`} style={{ color: ACCENT }}>
             {String(index + 1).padStart(2, "0")}
           </span>
           <OwnershipBadge type={item.ownership} />
           {item.status && <Tag>{item.status}</Tag>}
           <span className={`${mono} ml-auto text-[11px] text-[#a3a8ad]`}>{item.period}</span>
         </div>
         <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
           <span className="text-lg font-medium text-[#ece8e1] group-hover:text-[#f2a65a]">
             {item.title}
           </span>
           <span className="text-sm text-[#a3a8ad]">
             {item.subtitle} · {item.role}
           </span>
         </div>
         <p className="break-keep text-[15px] leading-relaxed text-[#c9c5be]">{item.summary}</p>
         <div className="flex flex-wrap items-center justify-between gap-2">
           <span className={`${mono} text-[11px] text-[#a3a8ad]`}>{item.stack}</span>
           <span className={`${mono} text-xs`} style={{ color: ACCENT }}>
             <span className="group-open:hidden">+ 구조·문제 해결 보기</span>
             <span className="hidden group-open:inline">− 접기</span>
           </span>
         </div>
       </summary>

       <div className="flex flex-col gap-5 border-t border-[#2a2e32] px-5 pb-6 pt-5 sm:px-6">
         {item.flow && (
           <div className="flex flex-col gap-2">
             <span className={`${mono} text-[11px] text-[#a3a8ad]`}>구조</span>
             <pre
               className={`${mono} overflow-x-auto rounded-md border border-[#2a2e32] bg-[#16191c] p-4 text-[12px] leading-relaxed text-[#c9c5be]`}
             >
               {item.flow.join("\n")}
             </pre>
           </div>
         )}

         <div className="flex flex-col gap-2">
           <span className={`${mono} text-[11px] text-[#a3a8ad]`}>핵심 문제와 해결</span>
           <ul className="flex flex-col gap-3">
             {item.points.map((p) => (
               <li key={p.title} className="flex flex-col gap-0.5 border-l-2 border-[#3a3f44] pl-3">
                 <span className="text-sm font-medium text-[#ece8e1]">{p.title}</span>
                 <span className="break-keep text-sm leading-relaxed text-[#c9c5be]">{p.body}</span>
               </li>
             ))}
           </ul>
         </div>

         {item.href && (
           <a
             href={item.href}
             target="_blank"
             rel="noopener noreferrer"
             className={`${mono} self-start text-xs text-[#a3a8ad] hover:text-[#f2a65a] ${focus}`}
           >
             운영 사이트 보기 ↗
           </a>
         )}
       </div>
     </details>
   );
 }

 function OtherWorkRow({ work }) {
   return (
     <li className="border-t border-[#2a2e32] first:border-t-0">
       <a
         href={work.href}
         target="_blank"
         rel="noopener noreferrer"
         className={`group flex flex-col gap-0.5 py-3 sm:flex-row sm:items-baseline sm:gap-3 ${focus}`}
       >
         <span className="shrink-0 text-[15px] font-medium text-[#ece8e1] group-hover:text-[#f2a65a]">
           {work.title}
           <span className="ml-1 text-sm text-[#a3a8ad]">↗</span>
         </span>
         <span className="min-w-0 text-sm text-[#c9c5be]">{work.desc}</span>
         <span className={`${mono} text-[11px] text-[#a3a8ad] sm:ml-auto sm:shrink-0`}>{work.stack}</span>
       </a>
     </li>
   );
 }

 function ExperienceRow({ item }) {
   return (
     // [수정] 모바일: 기간을 회사명 위에 한 줄로, sm 이상: 기존 2열
     <li className="grid grid-cols-1 gap-y-1 border-t border-[#2a2e32] py-3 first:border-t-0 first:pt-0 last:pb-0 sm:grid-cols-[104px_minmax(0,1fr)] sm:gap-x-4">
       <span className={`${mono} pt-0.5 text-xs text-[#a3a8ad]`}>{item.period}</span>
       <div className="flex min-w-0 flex-col gap-1">
         <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
           <span className="text-[15px] font-medium text-[#ece8e1]">{item.company}</span>
           <span className="text-sm text-[#a3a8ad]">{item.role}</span>
           <OwnershipBadge type={item.ownership} />
           {item.status && <Tag>{item.status}</Tag>}
         </div>
         <p className="text-sm text-[#c9c5be]">{item.highlight}</p>
       </div>
     </li>
   );
 }

 export default function Portfolio() {
   // 크몽·숨고에서 들어온 경우 이력서 다운로드와 이메일을 숨김
   const hideContact = isMarketView();

   return (
     <div
       className="min-h-screen overflow-x-hidden bg-[#16191c] text-[#ece8e1] lg:flex lg:h-screen lg:overflow-hidden"
       style={{ fontFamily: "'Space Grotesk', 'Noto Sans KR', 'Apple SD Gothic Neo', sans-serif" }}
     >
       {/* Sidebar */}
       <aside className="flex flex-col gap-7 border-b border-[#2a2e32] bg-[#0f1113] px-5 py-10 sm:px-12 lg:w-[380px] lg:shrink-0 lg:border-b-0 lg:border-r lg:py-14">
         <span className={`${mono} text-sm`} style={{ color: ACCENT }}>
           {PROFILE.prompt}
         </span>

         <div className="flex flex-col gap-2.5 lg:pt-6">
           {/* [수정] 모바일 이름 크기 축소 (40px → sm 48px → lg 56px) */}
           <h1 className="text-[40px] font-bold leading-none tracking-tight sm:text-5xl lg:text-[56px]">
             {PROFILE.name}
             <span style={{ color: ACCENT }}>.</span>
           </h1>
           <p className={`${mono} text-sm text-[#a3a8ad]`}>{PROFILE.role}</p>
         </div>

         <p className="max-w-prose break-keep text-base leading-relaxed text-[#c9c5be] sm:text-[17px]">
           {PROFILE.intro}
         </p>

         <ul className={`${mono} flex flex-wrap gap-2 text-xs text-[#c9c5be]`}>
           {PROFILE.tags.map((t) => (
             <li key={t} className="rounded border border-[#3a3f44] px-2.5 py-1.5">
               {t}
             </li>
           ))}
         </ul>

         {!hideContact && (
           <div className={`${mono} flex flex-col gap-3 text-sm lg:mt-auto`}>
             <a
               href={PROFILE.resumeUrl}
               download="윤새롬_풀스택개발자_이력서.pdf"
               className={`flex min-h-[52px] items-center justify-center rounded-md font-medium text-[#121416] ${focus}`}
               style={{ backgroundColor: ACCENT }}
             >
               이력서 다운로드 ↓
             </a>
             {/* <a
               href="/skill"
               className={`flex min-h-[52px] items-center justify-center rounded-md border border-[#3a3f44] px-3 hover:border-[#6a7076] ${focus}`}
             >
               스킬 인벤토리 →
             </a> */}
             <a
               href={`mailto:${PROFILE.email}`}
               className={`flex min-h-[52px] items-center justify-center break-all rounded-md border border-[#3a3f44] px-3 hover:border-[#6a7076] ${focus}`}
             >
               {PROFILE.email}
             </a>
           </div>
         )}
       </aside>

       {/* Main */}
       <main className="flex min-w-0 flex-1 flex-col gap-8 px-5 py-10 sm:px-12 lg:overflow-y-auto lg:px-12 lg:py-12">
         <section className="flex flex-col gap-4">
           <SectionLabel>주요 케이스 스터디</SectionLabel>
           <div className="grid grid-cols-1 gap-3">
             {CASES.map((c, i) => (
               <CaseCard key={c.title} item={c} index={i} defaultOpen={i === 0} />
             ))}
           </div>
         </section>

         {/* [핵심 수정] grid-cols-1 = minmax(0, 1fr): 칸이 화면 폭을 넘지 않게 고정 */}
         <div className="grid grid-cols-1 gap-3 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
           <Panel label="경력">
             <ul className="flex flex-col">
               {EXPERIENCE.map((e) => (
                 <ExperienceRow key={e.company} item={e} />
               ))}
             </ul>
           </Panel>

           <Panel label="기술 스택">
             <dl className="flex flex-col gap-3.5">
               {STACK.map((s) => (
                 <div key={s.area} className="flex flex-col gap-0.5">
                   <dt className={`${mono} text-xs`} style={{ color: ACCENT }}>
                     {s.area}
                   </dt>
                   <dd className="text-sm leading-relaxed text-[#c9c5be]">{s.items}</dd>
                 </div>
               ))}
             </dl>
           </Panel>
         </div>

         <Panel label="기타 작업">
           <ul className="flex flex-col">
             {OTHER_WORKS.map((w) => (
               <OtherWorkRow key={w.title} work={w} />
             ))}
           </ul>
         </Panel>
       </main>
     </div>
   );
 }
