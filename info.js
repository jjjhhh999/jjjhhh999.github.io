const assetModules = import.meta.glob("./src/assets/**/*", {
  eager: true,
  query: "?url",
  import: "default",
});

const require = (path) => {
  const asset = assetModules[path];

  if (typeof asset !== "string") {
    throw new Error(`Asset not found: ${path}`);
  }

  return asset;
};

let info = {
  name: "구 시 완",
  logo_name: "Siwan",
  //flat_picture: require("./src/assets/potrait.jpg"),
  flat_picture: require("./src/assets/profile-view.jpg"),
  config: {
    use_cookies: true,
    navbar: {
      blur: false
    }
  },
  description:
      "<p><strong>11년 경력 · Java/Spring 백엔드 개발 · Application Architect</strong><br>" +
      "HR·ERP·전자전표 솔루션 설계·구축·제품화·배포·운영<br>" +
      "팀장·개발 PL 경험 · 기술 설계·개발 표준·협업·일정 관리<br>" +
      "기업용 AI 챗봇 Dorothy 개발 · 문서 수집·검색·답변 생성·출처 확인</p>",
    email: "<strong>문의</strong><br>협업 및 채용 관련 문의는 하단의 문의하기를 통해 이메일로 보내주세요.",
  links: {
    //linkedin: "https://www.linkedin.com/in/hrishikeshpaul/",
    github: "https://github.com/jjjhhh999",
    //angellist: "https://angel.co/u/hrishikesh-paul",
    //resume: "https://github.com/hrishikeshpaul/portfolio-template/blob/master/src/assets/pdfs/Resume.pdf"
  },
  certification: [
    {
      name: "AWS Certified Solutions Architect",
      date: "2025.01"
    },
    {
      name: "AWS Certified Cloud Practitioner",
      date: "2024.09"
    },
    {
      name: "정보처리기사",
      date: "2013.11"
    },
    {
      name: "SQLD",
      date: "2019.12"
    }
  ],
  experience: [
      {
          name: "[GS] 지에스 비즈플",
          //place: "서울 마포구 마포대로 45 일진빌딩 14층",
          date: "2025.06 ~ 현재",
          sections: [
              {
                  title: "USTRA AI 챗봇 | Back-end Developer",
                  items: [
                      "파일과 그룹웨어 게시물을 수집해 검토·승인하고 테스트·운영에 반영하는 관리자 기능 개발",
                      "벡터 검색과 BM25 검색 결과를 RRF로 합치고 Reranker로 순서를 조정하는 RAG 검색 기능 개발",
                      "Claude·OpenAI·Gemini·Ollama 연동과 관련 문서가 부족할 때 답변을 제한하는 처리 개발",
                      "React 챗봇 화면과 JWT 인증, 대화 이력, PDF·Word 원문 보기 기능 연계"
                  ]
              },
              {
                  title: "USTRA HR 인사시스템 | Application Architect · PL",
                  items: [
                      "인사시스템 애플리케이션 구조 설계 및 개발·운영 서버 환경 구성",
                      "인사·조직·평가·교육·채용·급여 모듈 설계·개발",
                      "AWS·Azure 기반 개발·배포 환경 구성 및 프로젝트 일정·품질 관리"
                  ]
              }
          ],
          skills: ["Application Architecture (AA)", "HR Solution", "Java 17/21", "Spring Boot", "AI Chatbot Enhancement", "Hybrid RAG", "EmbeddingGemma", "FAISS", "BM25", "RRF", "BGE Reranker", "React", "Docker", "CI/CD"]
      },
    {
      name: "일진C&S",
      //place: "서울 마포구 마포대로 45 일진빌딩 14층",
      date: "2020.01 ~ 2025.05",
      position: "R&D 팀장 · Back-end Developer",
      highlights: [
          "전자전표·경비관리 솔루션 설계·개발 및 제품화 주도",
          "백엔드 3명, 프론트엔드 3명, 디자이너 1명으로 구성된 7인 프로젝트 팀 리딩",
          "백엔드 아키텍처와 데이터 모델 설계 및 인증·조회 핵심 기능 개발",
          "ERP·카드사·SSO·OCR 등 외부 시스템 인터페이스 개발",
          "AWS·온프레미스 인프라 구성 및 CI/CD 기반 배포 자동화"
      ],
      skills: ["Java 21", "Spring Boot", "JPA", "AWS", "Docker", "JWT", "JUnit 5", "Vue", "Git", "GitHub Actions", "GitLab Runner", "MariaDB", "Docker Hub", "CI/CD", "Nginx", "REST API"]
    },
    {
      name: "Inbus",
      date: "2015.06 ~ 2020.01",
      position: "Full Stack Developer · 개발 PL",
      highlights: [
          "인사·급여·채용·근태·평가 시스템 설계·개발",
          "데이터 모델 설계, 데이터 이행 및 시스템 간 인터페이스 개발",
          "SAP·카드사 및 외부 업무 시스템 연계",
          "요구사항·일정·개발 품질 관리",
          "고객사 요구사항과 제도 변경에 따른 기능 개선·운영 지원"
      ],
      skills: ["Java", "Spring Framework", "JavaScript", "RDBMS (Oracle, SQL Server)", "DB Modeling", "JSP", "ERwin"]
    },
  ],
  skills: [
    {
      title: "백엔드 & 아키텍처",
      info: ["Java 17/21", "Spring Boot", "JPA", "QueryDSL", "MyBatis", "REST API", "도메인·데이터 설계"],
      icon: "fas fa-project-diagram"
    },
    {
      title: "인증·인가 & SSO",
      info: ["Spring Security", "인증·인가 설계", "SSO", "OAuth 2.0", "JWT", "외부 인증 시스템 연계"],
      icon: "fas fa-shield-alt"
    },
    {
      title: "데이터 & 성능",
      info: ["MariaDB", "Oracle", "SQL Server", "데이터 모델링", "SQL 튜닝", "인덱스", "실행계획", "트랜잭션"],
      icon: "fa fa-database"
    },
    {
      title: "AI & 시스템 연계",
      info: ["FastAPI", "RAG", "EmbeddingGemma", "FAISS", "OCR", "LLM", "업무 시스템 API 연계"],
      icon: "fas fa-brain"
    },
    {
      title: "클라우드 & 배포",
      info: ["AWS", "Azure", "Docker", "GitHub Actions", "GitLab Runner", "Jenkins", "Nginx", "CI/CD"],
      icon: "fas fa-cloud"
    },
    {
      title: "리더십 & 품질",
      info: ["Application Architect", "Tech Lead", "개발 PL", "개발 표준", "코드 리뷰", "JUnit 5", "모니터링"],
      icon: "fas fa-users"
    },
    {
      title: "프론트엔드",
      info: ["Vue 3", "TypeScript", "JavaScript", "Thymeleaf", "JSP", "AG Grid", "RealGrid"],
      icon: "fas fa-laptop-code"
    }
  ],
  portfolio: [
      {
          name: "다우데이타 — 인사시스템 고도화 및 대외 연계",
          displayOrder: 2,
          cover: {img: require("./src/assets/portfolio/daoudata/daoudata-ci-official.png")},
          pictures: [
              {
                  img: require("./src/assets/portfolio/daoudata/daoudata-ci-official.png"),
                  title: "다우데이타 CI"
              }
          ],
          technologies: ["Java 21", "Spring Boot 3.4", "Spring Security", "JWT", "MyBatis", "MariaDB", "REST API", "Swagger/OpenAPI", "Gradle", "Jenkins", "Nginx", "Log4j2", "Blue-Green Deployment", "Linux"],
          category: "HR Platform Modernization · API Integration · CI/CD",
          date: "2026. 11. 01 ~ 현재",
          github: "",
          visit: "",
          description: `
              <p>다우데이타 인사시스템에서 HR 업무 API를 정비하고, PC OFF·다우오피스·세콤 연계와 배포 환경 구성을 맡았습니다.</p>

              <h4>근태·그룹웨어 연계</h4>
              <p>PC OFF의 근태 데이터와 다우오피스의 HR 데이터를 REST API로 연계했습니다. 세콤 출퇴근 기록은 여러 건을 한 번에 받아 검증하고, 건별 처리 결과를 돌려주도록 만들었습니다. 수신한 기록을 인사시스템 근태 데이터에 반영하는 배치도 구성했습니다.</p>

              <h4>API 인증과 처리 이력</h4>
              <p>Spring Security와 JWT로 인증하고, 시스템마다 달랐던 요청값 검증과 성공·실패 응답 형식을 맞췄습니다. 연계 오류가 났을 때 요청부터 처리 결과까지 따라갈 수 있도록 Trace ID를 로그에 남겼고, 연계할 때 참고할 API 명세는 Swagger로 제공했습니다.</p>

              <h4>배포 중에도 기존 서비스 유지</h4>
              <p>화면 애플리케이션과 대외 API를 각각 빌드·배포하도록 Jenkins 작업을 나눴습니다. 새 버전은 대기 인스턴스에 먼저 올리고, 기동을 확인한 뒤 Nginx 연결을 바꾸도록 구성했습니다. 개발·운영 설정과 인스턴스별 로그를 나눠 어느 쪽에서 문제가 났는지 확인할 수 있게 했습니다.</p>`
      },
      {
          name: "Dorothy — 기업용 AI 챗봇 플랫폼",
          displayOrder: 1,
          cover: {img: require("./src/assets/portfolio/dorothy/0_chatbotIcon.png")},
          pictures: [
              {img: require("./src/assets/portfolio/dorothy/1_메인.png")},
              {img: require("./src/assets/portfolio/dorothy/2_대시보드.png")},
              {img: require("./src/assets/portfolio/dorothy/3_의도관리.png")},
              {img: require("./src/assets/portfolio/dorothy/4_Q&A.png")},
              {img: require("./src/assets/portfolio/dorothy/5_키워드관리.png")},
              {img: require("./src/assets/portfolio/dorothy/6_연계관리.png")},
              {img: require("./src/assets/portfolio/dorothy/7_연계대상이력.png")},
              {img: require("./src/assets/portfolio/dorothy/8_연계대상추가.png")},
              {img: require("./src/assets/portfolio/dorothy/9_파일관리.png")},
              {img: require("./src/assets/portfolio/dorothy/10_파일상세.png")},
              {img: require("./src/assets/portfolio/dorothy/11_챗봇화면.png")},
              {img: require("./src/assets/portfolio/dorothy/12_질문답변.png")},
              {img: require("./src/assets/portfolio/dorothy/12_참고자료.png")},
              {img: require("./src/assets/portfolio/dorothy/13_챗봇pdf.png")},
              {img: require("./src/assets/portfolio/dorothy/14_교육훈련신청서 작성가이드.png")},
              {img: require("./src/assets/portfolio/dorothy/15_챗봇시작화면.png")}
          ],
          technologies: ["Java 17", "Spring Boot 3.5", "Spring Security", "Spring Data JPA", "QueryDSL", "MariaDB", "Python 3.11", "FastAPI", "React 19", "TypeScript", "Vite", "JWT/JWKS", "EmbeddingGemma", "FAISS", "BM25", "RRF", "BGE Reranker", "Claude", "OpenAI", "Gemini", "Ollama", "OCR", "Docker", "Docker Compose"],
          category: "기업용 AI 챗봇 · RAG 검색",
          date: "2026. 07 ~ 현재",
          github: "",
          visit: "",
          description: `
              <p>기존 Dorothy 챗봇에 사내 문서를 찾아 답변하는 기능을 추가하고 있습니다. 저는 관리자 문서 등록부터 검색·답변 서버, 챗봇 화면에서 출처를 확인하는 기능까지 개발했습니다.</p>

              <h4>문서 수집과 운영 반영</h4>
              <p>파일을 직접 올리거나 그룹웨어 게시물과 첨부파일을 가져오도록 만들었습니다. PDF·Word 문서는 텍스트를 추출하고 스캔 문서는 OCR로 읽은 뒤, 검색에 쓸 단위로 나눠 임베딩을 생성했습니다. 수집한 문서가 바로 운영에 노출되지 않도록 검토·승인 후 테스트와 운영에 반영하도록 했습니다.</p>

              <h4>문서를 찾아 답변하는 기능</h4>
              <p>FAISS 벡터 검색과 BM25 키워드 검색 결과를 RRF로 합치고 Reranker로 순서를 다시 매겼습니다. 질문과 관련된 문서가 부족하면 답변을 생성하지 않도록 했습니다. Claude·OpenAI·Gemini·Ollama를 연동했고, 관리자에서 모델을 바꿀 수 있게 하고 API 키는 암호화해 저장했습니다.</p>

              <h4>챗봇 화면과 원문 확인</h4>
              <p>React·TypeScript 챗봇 화면을 검색·답변 API와 연결하고, JWT 인증과 회사별 서비스 조회를 구현했습니다. 대화방을 만들거나 이름을 바꾸고, 이전 대화를 다시 열어볼 수 있도록 했습니다. 답변에 사용한 문서와 페이지를 함께 표시해 PDF나 Word 원문을 화면에서 바로 확인할 수 있게 했습니다. 응답이 지연되거나 오류가 난 경우에는 상태를 안내하고 다시 시도할 수 있게 했습니다.</p>`
      },
      {
          name: "IM금융지주(대구은행) 인사시스템 구축(AA)",
          pictures: [
              {img: require("./src/assets/portfolio/imbank/im-financial-group-ci-official.png")}
          ],
          technologies: ["Java 21", "Spring Boot 3.4", "Spring Security", "JWT", "Spring Data JPA", "Hibernate", "QueryDSL", "Thymeleaf", "WebtoB", "JEUS", "GitLab", "GitHub", "GitHub Actions", "Jenkins", "Docker Compose", "Docker Hub"],
          category: "Application Architecture · HR System",
          date: "2026. 06 ~",
          github: "",
          visit: "",
          description: `
              <p>iM금융지주 인사시스템 구축에서 Application Architect(AA)를 맡았습니다. 서비스 구조와 인증 방식부터 개발·운영 서버 구성, 배포 자동화까지 담당하고 있습니다.</p>

              <h4>애플리케이션과 인증 설계</h4>
              <p>Java 21·Spring Boot 3.4 기반으로 애플리케이션 구조를 설계했습니다. Spring Security와 JWT를 적용하고, JPA·QueryDSL로 데이터를 조회하는 개발 환경을 구성했습니다.</p>

              <h4>운영 서버 구성과 배포</h4>
              <p>WebtoB와 JEUS를 연계해 개발·운영 환경을 구성했습니다. 운영 서버와 대기 서버는 Active-Standby로 두고, 두 환경에서 애플리케이션을 배포할 수 있도록 지원했습니다. 소스는 GitHub에서 관리하고 GitHub Actions·Jenkins·Docker Compose·Docker Hub를 연결해 환경 설정과 배포를 자동화했습니다.</p>`
      },
      {
          name: "현대하이라이프손해사정 인사시스템 솔루션 구축",
          pictures: [
              {img: require("./src/assets/portfolio/hilife/hilife-ci.png")}
          ],
          technologies: ["Java 17", "Spring Boot", "Spring Security", "JWT", "Spring Data JPA", "Hibernate", "QueryDSL", "Thymeleaf", "GitLab", "GitHub", "GitHub Actions", "Jenkins", "Docker Compose", "Docker Hub", "Microsoft Azure"],
          category: "HR System · Web Application",
          date: "2025. 06 ~ 2026. 05",
          github: "",
          visit: "",
          description: `
              <p>현대하이라이프손해사정 인사시스템을 구축하면서 담당 인사 기능을 개발하고, 프로젝트 초기에 팀이 함께 쓸 개발 기준을 정리했습니다.</p>

              <h4>기존 솔루션 파악과 기능 개발</h4>
              <p>먼저 기존 솔루션 구조와 인사 업무 흐름을 파악했습니다. 이를 바탕으로 초기 환경을 안정화하고 담당 기능을 개선했습니다. Java 17·Spring Boot 환경에서 Spring Security·JWT 인증과 JPA·QueryDSL을 활용했습니다.</p>

              <h4>개발 기준과 배포 환경 정리</h4>
              <p>팀에서 맞춰야 할 코드 컨벤션과 개발 가이드를 정리하고, 스크럼에서 일정과 이슈를 공유했습니다. 주요 작업을 일정에 앞서 마무리해 검증 시간을 확보했고, GitHub Actions·Jenkins·Docker를 연결한 Azure 개발·배포 환경을 운영했습니다.</p>`
      },
    {
      name: "기업형 경비관리 전자전표 솔루션 제품화",
      pictures: [
        {img: require("./src/assets/portfolio/iljin-steel/basic_jpg.jpg")},
        {img: require("./src/assets/portfolio/subscription/1.png")},
        {img: require("./src/assets/portfolio/subscription/2.png")},
        {img: require("./src/assets/portfolio/subscription/3.png")},
        {img: require("./src/assets/portfolio/subscription/4.png")},
        {img: require("./src/assets/portfolio/subscription/5.png")},
        {img: require("./src/assets/portfolio/subscription/6.png")}
      ],
      technologies: ["Java 21", "Spring Boot", "Spring Security", "JWT", "Spring Data JPA", "Hibernate", "QueryDSL", "DDD", "GitHub", "GitHub Actions", "Docker", "Docker Compose", "Docker Hub", "AWS EC2", "AWS RDS", "AWS S3", "NAVER CLOVA OCR", "Kakao Maps API"],
      category: "Productization · Expense Management",
      date: "2024. 03 ~ 2025. 05",
      github: "",
      visit: "",
      description: `
          <p>기업의 증빙 관리, 전표 처리, 경비 업무를 한 시스템에서 지원하는 전자전표 솔루션을 제품으로 만든 프로젝트입니다. 백엔드 3명, 프론트엔드 3명, 디자이너 1명으로 구성된 7인 팀에서 팀장을 맡았습니다. 24개 업무 도메인, 104개 엔티티, 636개 API 규모의 백엔드를 도메인 단위 패키지와 4계층 구조로 설계했습니다.</p>

          <h4>팀 리딩과 담당 영역</h4>
          <p>Jira, Confluence, Slack으로 업무와 일정을 관리하고 백엔드·프론트엔드·디자인 간 협업을 조율했습니다. 프로젝트 전체 기여도는 40%이며, 백엔드 아키텍처·인증·조회 기능·CI/CD·인프라·파일 저장소는 설계부터 구현까지 직접 맡았습니다. 기능 중에서는 전표 작성, 법인카드, 기준정보, 결재선, 채번을 개발했습니다.</p>

          <h4>고객사마다 다른 규정을 설정으로</h4>
          <p>고객사를 구축할 때마다 코드를 고치지 않도록, 경비·결재 규정을 회사별 설정 데이터로 분리했습니다. 업무 로직은 규정을 코드에 고정하지 않고, 상신·결재 시점에 해당 회사의 규정을 조회해 검증합니다.</p>
          <div class="architecture-grid">
            <div class="architecture-module">
              <h5>경비규정</h5>
              <p class="module-purpose">약 50개 옵션</p>
              <ul>
                <li>상신 마감 기간, 영수증·거래처 필수 여부</li>
                <li>지급월·지급일, 공휴일 지급일 조정</li>
                <li>불공제 업종, 유류비·출장·경조금 사용 여부</li>
              </ul>
            </div>
            <div class="architecture-module">
              <h5>결재규정</h5>
              <p class="module-purpose">합의·전결·대결</p>
              <ul>
                <li>순차·병렬 합의 선택</li>
                <li>전결·후결·대결 허용 여부</li>
                <li>결재자 필수 포함, 결재 지연일</li>
              </ul>
            </div>
            <div class="architecture-module">
              <h5>검인라인</h5>
              <p class="module-purpose">조건별 자동 지정</p>
              <ul>
                <li>결재양식 × 코스트센터 × 금액 구간</li>
                <li>조건에 맞는 검인자를 결재선 뒤에 자동 추가</li>
              </ul>
            </div>
          </div>
          <p class="architecture-note">회사·사업장별 월 마감(회계기간)과 회사·일자·유형별 문서번호 채번도 설정으로 관리했습니다. 모든 업무 데이터에 회사코드를 두어 한 시스템에서 여러 법인을 운영할 수 있게 했고, 기준정보마다 Validator를 두어 잘못된 설정이 저장되지 않도록 했습니다.</p>

          <h4>상신부터 확정까지</h4>
          <p>결재 문서와 전표의 상태가 함께 움직이도록 흐름을 설계했습니다.</p>
          <ol class="process-list">
            <li><div><strong>상신 검증</strong>경비규정의 상신 기간과 결재선을 확인하고, 계정·코스트센터별 잔여 예산을 넘으면 상신을 막습니다.</div></li>
            <li><div><strong>결재와 합의</strong>합의는 순차·병렬 중 고를 수 있고, 병렬은 같은 단계가 모두 승인해야 다음 단계로 넘어갑니다. 대결은 설정한 기간 안에서만 인정합니다.</div></li>
            <li><div><strong>검인과 확정</strong>결재가 끝나면 조건에 맞는 검인자를 자동으로 붙이고, 검인을 마치면 전표가 확정됩니다.</div></li>
            <li><div><strong>반려와 재기안</strong>반려·회수되면 그 시점의 전표를 이력으로 남기고 사용한 예산을 되돌립니다. 재기안하면 새 결재번호로 문서를 다시 올립니다.</div></li>
          </ol>

          <h4>클라우드 인프라와 배포 자동화</h4>
          <p>GitHub Actions, Docker Compose, Docker Hub로 CI/CD 파이프라인을 구축했습니다. AWS와 온프레미스에 개발·운영·데모 환경을 구성했고, AWS S3 저장소를 운영용과 데모용으로 나눠 환경 간 파일을 분리했습니다. 회사와 저 모두 AWS 도입 경험이 부족한 상황이어서, 자격증 공부를 병행하면서 데모 시스템을 직접 구축하고 운영했습니다.</p>

          <h4>외부 서비스 연동</h4>
          <p>NAVER CLOVA OCR로 증빙을 인식하고, Kakao Maps API로 위치 정보를 연동했으며, 환율 정보를 수집하는 기능을 개발해 경비 입력과 조회를 줄였습니다.</p>`
    },
    {
      name: "일진전기 전자전표 시스템 구축",
      pictures: [
        {img: require("./src/assets/portfolio/iljin-steel/basic_jpg.jpg")}
      ],
      technologies: ["Java", "Spring Boot", "JPA", "MariaDB", "Vue", "AG Grid", "Git", "CI/CD"],
      category: "Web App",
      date: "2023. 08 ~ 2024. 02",
      github:"",
      visit: "",
      description: "일진전기의 경비 증빙을 관리하고 전자전표를 처리하는 시스템을 구축했습니다. 증빙 확인부터 전표 처리까지 경비 업무를 한 시스템에서 진행할 수 있도록 구성했습니다."
    },
    {
      name: "대우루컴즈 - AS시스템 구축",
      pictures: [
        {img: require("./src/assets/portfolio/lucoms/0.png")}
      ],
      technologies: ["Java", "Spring Boot", "JPA", "Oracle", "Vue", "AG Grid", "Git", "CI/CD"],
      category: "Web App",
      date: "2023. 03 ~ 2023. 07",
      github:"",
      visit: "",
      description: "고객의 AS 요청을 접수하고 처리 현황을 조회하는 기능을 개발했습니다. 처리 과정에서 필요한 알림은 자동으로 전달되도록 구현했습니다."
    },
    {
      name: "포스코MC머티리얼즈 - 전자전표시스템 구축",
      pictures: [
        {img: require("./src/assets/portfolio/pmctech/0.png")}
      ],
      technologies: ["Java", "Spring Boot", "JPA", "MariaDB", "Vue", "AG Grid", "Git", "CI/CD"],
      category: "Web App",
      date: "2022. 09 ~ 2023. 01",
      github:"",
      visit: "",
      description: "포스코MC머티리얼즈의 경비 증빙 관리와 전표 처리 업무를 전자전표 시스템에 적용했습니다."
    },
    {
      name: "일진전기 - 견적관리시스템 구축",
      pictures: [
        {img: require("./src/assets/portfolio/iljin-steel/basic_jpg.jpg")},
        {img: require("./src/assets/portfolio/elec/1.png")},
        {img: require("./src/assets/portfolio/elec/2.png")},
        {img: require("./src/assets/portfolio/elec/3.png")},
        {img: require("./src/assets/portfolio/elec/4.png")},
        {img: require("./src/assets/portfolio/elec/5.png")},
        {img: require("./src/assets/portfolio/elec/6.png")},
      ],
      technologies: ["Java", "Spring Boot", "JPA", "Oracle", "Vue", "AG Grid", "Git", "CI/CD"],
      category: "Web App",
      date: "2022. 04 ~ 2022. 08",
      github:"",
      visit: "",
      description: "일진전기의 견적관리 시스템을 구축했습니다. 설계와 제조원가 산정뿐 아니라 물류 입찰, 운송 관리, 정산 업무를 지원하도록 구성했습니다."
    },
    {
      name: "알피니언메디칼 - 전자전표시스템 구축",
      pictures: [
        {img: require("./src/assets/portfolio/alpinion/0.png")},
        {img: require("./src/assets/portfolio/alpinion/1.png")},
        {img: require("./src/assets/portfolio/alpinion/2.png")},
        {img: require("./src/assets/portfolio/alpinion/3.png")},
        {img: require("./src/assets/portfolio/alpinion/4.png")},
        {img: require("./src/assets/portfolio/alpinion/5.png")},
        {img: require("./src/assets/portfolio/alpinion/6.png")},
        {img: require("./src/assets/portfolio/alpinion/7.png")},
        {img: require("./src/assets/portfolio/alpinion/8.png")},
        {img: require("./src/assets/portfolio/alpinion/9.png")}
      ],
      technologies: ["Java", "Spring Boot", "JPA", "MariaDB", "Vue", "AG Grid", "Git", "CI/CD"],
      category: "Web App",
      date: "2021. 08 ~ 2022. 03",
      github: "",
      visit: "",
      description: "알피니언메디칼의 경비 증빙과 전자전표를 한곳에서 관리하는 시스템을 구축했습니다."
    },
    {
      name: "일진제강 - 통합생산관리 시스템 구축",
      pictures: [
        {img: require("./src/assets/portfolio/iljin-steel/basic_jpg.jpg")},
        {img: require("./src/assets/portfolio/steel/1.png")},
        {img: require("./src/assets/portfolio/steel/2.png")},
        {img: require("./src/assets/portfolio/steel/3.png")},
        {img: require("./src/assets/portfolio/steel/4.png")}
      ],
      technologies: ["Java", "Spring Framework", "JavaScript", "Oracle SQL"],
      category: "Web App",
      github: "",
      date: "2021. 06 ~ 2021. 08",
      visit: "",
      description: "영업수주에서 생산계획·생산지시·실적 분석까지 이어지는 통합생산관리 시스템을 구축했습니다. 단계별 정보를 한곳에 모아 진행 현황을 조회하고 처리할 수 있도록 했습니다."
    },
    {
      name: "HK글로벌 - 경영자정보시스템(EIS) 구축",
      pictures: [
        {img: require("./src/assets/portfolio/eis/0.png")},
        {img: require("./src/assets/portfolio/eis/1.png")},
        {img: require("./src/assets/portfolio/eis/2.png")},
        {img: require("./src/assets/portfolio/eis/3.png")},
        {img: require("./src/assets/portfolio/eis/4.png")},
        {img: require("./src/assets/portfolio/eis/5.png")}
      ],
      technologies: ["Java", "Spring Boot", "JPA", "MariaDB", "Vue", "AG Grid", "Git", "CI/CD"],
      category: "Web App",
      date: "2021. 01 ~ 2021. 05",
      github: "",
      visit: "",
      description: "경영 정보를 실시간으로 확인하는 클라우드 기반 EIS를 구축했습니다. 데이터 시각화에는 Billboard 차트 라이브러리를 적용했습니다."
    },
    {
      name: "HK글로벌 - e-Po시스템 구축",
      pictures: [
        {img: require("./src/assets/portfolio/epo/0.png")},
        {img: require("./src/assets/portfolio/epo/1.png")},
        {img: require("./src/assets/portfolio/epo/2.png")},
        {img: require("./src/assets/portfolio/epo/3.png")},
        {img: require("./src/assets/portfolio/epo/4.png")},
        {img: require("./src/assets/portfolio/epo/5.png")}
      ],
      technologies: ["Java", "Spring Boot", "JPA", "MariaDB", "Vue", "AG Grid", "Git", "CI/CD"],
      category: "Website",
      date: "2020. 11 ~ 2021. 02",
      github: "",
      visit: "",
      description: "HK글로벌의 e-Po 시스템을 클라우드 환경에 구축해 업무 현황을 실시간으로 확인할 수 있도록 했습니다."
    },
    {
      name: "일진제강 - 물류비정산관리 개발",
      pictures: [
        {img: require("./src/assets/portfolio/iljin-steel/basic_jpg.jpg")},
        {img: require("./src/assets/portfolio/bms/1.png")},
        {img: require("./src/assets/portfolio/bms/2.png")},
        {img: require("./src/assets/portfolio/bms/3.png")},
        {img: require("./src/assets/portfolio/bms/4.png")}
      ],
      technologies: ["Java", "Spring Boot", "JPA", "MariaDB", "Vue", "AG Grid", "Git", "CI/CD"],
      category: "Web App",
      date: "2020. 07 ~ 2020. 11",
      github: "",
      visit: "",
      description: "사내 담당자와 물류 실행사가 정산 정보를 공유하는 웹 시스템을 개발했습니다. 확정된 정산 결과를 ERP와 연계할 수 있도록 인터페이스를 구축했습니다."
    },
    {
      name: "해양환경공단 - E방제증서 시스템 고도화 및 정보처리 의뢰서 등 구축",
      pictures: [
        {img: require("./src/assets/portfolio/koem/0.png")},
        {img: require("./src/assets/portfolio/koem/1.png")}
      ],
      technologies: ["Java", "Spring Framework", "JavaScript", "Oracle SQL", "JSP"],
      category: "Website",
      date: "2020. 02 ~ 2020. 06",
      github: "",
      visit: "",
      description: "해양환경공단의 대국민 E방제증서 서비스를 개선하고, 정보처리 의뢰서 업무를 시스템에 추가했습니다."
    },
    {
      name: "연말정산 버전 업데이트",
      pictures: [
        {img: require("./src/assets/portfolio/thek/0.png")}
      ],
      technologies: ["Java", "JavaScript", "Spring Framework", "Oracle SQL", "jQuery", "iBATIS"],
      category: "Alogrithm",
      date: "2019. 10 ~ 2020. 01",
      github: "",
      visit: "",
      description: "개정된 연말정산 세법을 제품 버전별로 반영했습니다."
    },
    {
      name: "롯데글로벌로지스 - 통합인사시스템 구축",
      pictures: [
        {img: require("./src/assets/portfolio/lotteglogis/0.png")},
        {img: require("./src/assets/portfolio/lotteglogis/1.png")},
        {img: require("./src/assets/portfolio/lotteglogis/2.png")},
        {img: require("./src/assets/portfolio/lotteglogis/3.png")},
        {img: require("./src/assets/portfolio/lotteglogis/4.png")},
        {img: require("./src/assets/portfolio/lotteglogis/5.png")},
        {img: require("./src/assets/portfolio/lotteglogis/6.png")},
        {img: require("./src/assets/portfolio/lotteglogis/7.png")},
        {img: require("./src/assets/portfolio/lotteglogis/8.png")},
        {img: require("./src/assets/portfolio/lotteglogis/9.png")},
        {img: require("./src/assets/portfolio/lotteglogis/10.png")},
        {img: require("./src/assets/portfolio/lotteglogis/11.png")}
      ],
      technologies: ["Java", "JavaScript", "Spring Framework", "Oracle SQL", "jQuery", "iBATIS", "ERwin"],
      category: "Web App",
      date: "2018. 10 ~ 2019. 08",
      github: "",
      visit: "",
      description: "통합인사시스템 구축에서 개발 PL을 맡았습니다. 인사관리·채용관리·교육관리 모듈의 설계와 개발을 담당했습니다."
    },
    {
      name: "우리신용정보 - 법인카드 연동시스템 구축",
      pictures: [
        {img: require("./src/assets/portfolio/woori/우리금융그룹.png")}
      ],
      technologies: ["Java", "JavaScript", "Oracle SQL", "JSP"],
      category: "Web App",
      github: "",
      date: "2018. 06 ~ 2018. 10",
      visit: "",
      description: "법인카드 연동시스템에서 BC카드 데이터를 연계하는 기능을 개발했습니다."
    },
    {
      name: "국제교류재단 - 인사시스템(급여, 채용) 고도화",
      pictures: [
        {img: require("./src/assets/portfolio/kf/0.png")},
        {img: require("./src/assets/portfolio/kf/1.png")},
        {img: require("./src/assets/portfolio/kf/2.png")}
      ],
      technologies: ["Java", "JavaScript", "Spring Framework", "Oracle SQL", "jQuery", "iBATIS", "ERwin"],
      category: "Web App",
      github: "",
      date: "2018. 03 - 2018. 05",
      visit: "https://www.kf.or.kr/recruit/",
      description: "블라인드 채용 절차에 맞게 채용 기능을 개선했습니다. 웹 접근성 품질인증에 필요한 사항과 지원서 추가 입력 항목도 반영했습니다."
    },
    {
      name: "연말정산 업데이트",
      pictures: [
        {img: require("./src/assets/portfolio/thek/0.png")},
      ],
      technologies: ["Java", "JavaScript", "Spring Framework", "Oracle SQL", "jQuery", "iBATIS", "ERwin"],
      category: "Web App",
      github: "",
      date: "2017. 12  ~ 2018.03",
      visit: "",
      description: "연말정산 세법 개정 사항을 시스템 버전에 맞춰 반영했습니다."
    },
    {
      name: "한국조폐공사 - 근무평정(평가)시스템 구축",
      pictures: [
        {img: require("./src/assets/portfolio/komsco/0.png")}
      ],
      technologies: ["Java", "JavaScript", "Spring Framework", "Oracle SQL", "jQuery", "iBATIS", "ERwin"],
      category: "Web App",
      github: "",
      date: "2017. 07 - 2017. 12",
      visit: "",
      description: "직원의 근무평정 결과를 관리하는 평가 시스템을 구축했습니다."
    },
    {
      name: "국가식품클러스터 - 전자세금계산서 스마일빌 연계",
      pictures: [
        {img: require("./src/assets/portfolio/foodpolis/0.png")},
        {img: require("./src/assets/portfolio/foodpolis/1.png")}
      ],
      technologies: ["Java", "JavaScript", "Oracle SQL", "JSP"],
      category: "Website",
      github: "",
      date: "2017. 01 ~ 2017. 06",
      visit: "",
      description: "전자세금계산서 데이터를 스마일빌(SmileEDI)과 연계하는 기능을 개발했습니다."
    },
    {
      name: "국제교류재단 - 인사시스템(급여, 채용) 고도화",
      pictures: [
        {img: require("./src/assets/portfolio/kf/0.png")},
        {img: require("./src/assets/portfolio/kf/3.png")},
        {img: require("./src/assets/portfolio/kf/4.png")},
        {img: require("./src/assets/portfolio/kf/5.png")},
        {img: require("./src/assets/portfolio/kf/6.png")},
        {img: require("./src/assets/portfolio/kf/7.png")},
        {img: require("./src/assets/portfolio/kf/8.png")},
        {img: require("./src/assets/portfolio/kf/9.png")},
        {img: require("./src/assets/portfolio/kf/10.png")}
      ],
      technologies: ["Java", "JavaScript", "Spring Framework", "Oracle SQL", "jQuery", "iBATIS", "ERwin"],
      category: "Web App",
      github: "",
      date: "2016. 06 - 2016. 12",
      visit: "https://www.kf.or.kr/recruit/",
      description: "국제교류재단의 급여관리와 채용 업무를 지원하는 기능을 구축하고 기존 기능을 개선했습니다."
    },
    {
      name: "ZARA - 인사시스템 근태관리 고도화",
      pictures: [
        {img: require("./src/assets/portfolio/zara/0.png")},
        {img: require("./src/assets/portfolio/zara/1.png")},
        {img: require("./src/assets/portfolio/zara/2.png")},
        {img: require("./src/assets/portfolio/zara/3.png")},
        {img: require("./src/assets/portfolio/zara/4.png")}
      ],
      technologies: ["Java", "Spring Framework", "JavaScript", "SQL Server", "JSP"],
      category: "Website",
      github: "",
      date: "2016. 01 ~ 2016. 06",
      visit: "",
      description: "정직원과 파트타이머의 근무 일정을 각각 관리할 수 있도록 근태 기능을 개선했습니다."
    },
    {
      name: "롯데칠성음료 - 통합인사시스템 구축",
      pictures: [
        {img: require("./src/assets/portfolio/chilsung/0.png")},
        {img: require("./src/assets/portfolio/chilsung/1.png")},
        {img: require("./src/assets/portfolio/chilsung/2.png")},
        {img: require("./src/assets/portfolio/chilsung/3.png")},
        {img: require("./src/assets/portfolio/chilsung/4.png")},
        {img: require("./src/assets/portfolio/chilsung/5.png")}
      ],
      technologies: ["Java", "JavaScript", "Spring Framework", "Oracle SQL", "jQuery", "iBATIS", "ERwin"],
      category: "Web App",
      github: "",
      date: "2015. 07 ~ 2016. 01",
      visit: "",
      description: "통합인사시스템 구축에 참여해 문화복지, 4대보험, 학자금 등 인사 업무 기능을 개발했습니다."
    }
  ],
  portfolio_design: [
    {
      name: "일진C&S, 2025년도 R&D팀 팀장 발령",
      title: "일진C&S, 2025년도 R&D팀 팀장 발령",
      pictures: [
        {
          img: require("./src/assets/awards/iljin/2.png"),
          title: "인사발령"
        }
      ],
      github: "",
      date: "2025. 01" ,
      visit: "",
      description: "2025년도 인사발령"
    },
    {
      name: "AWS Certified Solutions Architect – Associate",
      title: "AWS Certified Solutions Architect – Associate",
      pictures: [
        {
          img: require("./src/assets/awards/aws/saa.png"),
          title: "AWS Certified Solutions Architect – Associate"
        }
      ],
      github: "",
      date: "2025. 01" ,
      visit: "",
      description: "AWS Certified Solutions Architect – Associate"
    },
    {
      name: "AWS Certified Cloud Practitioner",
      title: "AWS Certified Cloud Practitioner",
      pictures: [
        {
          img: require("./src/assets/awards/aws/acp.png"),
          title: "AWS Certified Cloud Practitioner"
        }
      ],
      github: "",
      date: "2024. 09" ,
      visit: "",
      description: "AWS Certified Cloud Practitioner"
    },
    {
      name: "Saas Boot Camp",
      title: "Saas Boot Camp",
      pictures: [
        {
          img: require("./src/assets/awards/aws/saas_boot_camp.png"),
          title: "Saas Boot Camp"
        }
      ],
      github: "",
      date: "2024. 03" ,
      visit: "",
      description: "Saas Boot Camp"
    },
    {
      name: "일진C&S, 2021년도 개인 KPI 평가",
      title: "일진C&S, 2021년도 개인 KPI 평가",
      pictures: [
        {
          img: require("./src/assets/awards/iljin/1.png"),
          title: "KPI 평가"
        }
      ],
      github: "",
      date: "2022. 02" ,
      visit: "",
      description: "2021년도 개인 KPI 평가"
    },
    {
      name: "일진C&S, 2021년도 우수직원 포상",
      title: "일진C&S, 2021년도 우수직원 포상",
      pictures: [
        {
          img: require("./src/assets/awards/iljin/0.png"),
          title: "우수직원 포상"
        }
      ],
      github: "",
      date: "Dec, 2021" ,
      visit: "",
      description: "2021년 12월 우수직원 포상"
    },
    {
      name: "Inbus, 2016년도 우수직원 포상",
      title: "Inbus, 2016년도 우수직원 포상",
      pictures: [
        {
          img: require("./src/assets/awards/inbus/0.png"),
          title: "2016년도 우수직원 포상"
        }
      ],
      github: "",
      date: "Jun, 2016",
      visit: "",
      description: "2016년 우수직원 포상"
    }
  ],
  portfolio_education:[
    {
      name: "챗봇 자동화 실무 과정 (8개 과정)",
      pictures: [
        {
          img: require("./src/assets/education/getsmart/chatbot-automation/01-rag-framework.png"),
          title: "1/8 검색 증강 생성(RAG) 프레임워크 구조 이해"
        },
        {
          img: require("./src/assets/education/getsmart/chatbot-automation/02-vector-db-embedding.png"),
          title: "2/8 벡터 데이터베이스(Vector DB) 및 임베딩 개념"
        },
        {
          img: require("./src/assets/education/getsmart/chatbot-automation/03-tool-calling.png"),
          title: "3/8 AI 에이전트의 판단 로직과 도구 활용(Tool Calling)"
        },
        {
          img: require("./src/assets/education/getsmart/chatbot-automation/04-langchain-workflow.png"),
          title: "4/8 랭체인(LangChain) 아키텍처 및 워크플로우 설계"
        },
        {
          img: require("./src/assets/education/getsmart/chatbot-automation/05-knowledge-chatbot.png"),
          title: "5/8 내부 문서를 활용한 지식 기반 챗봇 구축"
        },
        {
          img: require("./src/assets/education/getsmart/chatbot-automation/06-api-agent.png"),
          title: "6/8 외부 API 연동을 통한 액션 수행 에이전트 개발"
        },
        {
          img: require("./src/assets/education/getsmart/chatbot-automation/07-multi-agent.png"),
          title: "7/8 멀티 에이전트 협업 시스템(Multi-Agent) 구현"
        },
        {
          img: require("./src/assets/education/getsmart/chatbot-automation/08-evaluation-deployment.png"),
          title: "8/8 챗봇 성능 평가 및 웹 서비스 배포"
        }
      ],
      technologies: ["RAG", "Vector DB", "Tool Calling", "LangChain", "Multi-Agent"],
      category: "AI · Chatbot",
      date: "2026.10",
      visit: "",
      description: "GetSmart Academy의 챗봇 자동화 8개 과정을 수료했습니다.<br><br>" +
          "<strong>교육 과정</strong><br>" +
          "검색 증강 생성(RAG) 프레임워크 구조 이해<br>" +
          "벡터 데이터베이스 및 임베딩 개념<br>" +
          "AI 에이전트의 판단 로직과 도구 활용(Tool Calling)<br>" +
          "랭체인 아키텍처 및 워크플로우 설계<br>" +
          "내부 문서를 활용한 지식 기반 챗봇 구축<br>" +
          "외부 API 연동을 통한 액션 수행 에이전트 개발<br>" +
          "멀티 에이전트 협업 시스템 구현<br>" +
          "챗봇 성능 평가 및 웹 서비스 배포<br><br>" +
          "<strong>수료 정보</strong><br>수료일: 2026.10.26 · 총 교육시간: 4시간 2분"
    },
    {
      name: "처음 배우는 생성형 AI 프로그램 개발 (LLM)",
      pictures: [
        {
          img: require("./src/assets/education/getsmart/generative-ai-llm.png"),
          title: "처음 배우는 생성형 AI 프로그램 개발 (LLM) 수료증"
        }
      ],
      technologies: ["Generative AI", "LLM"],
      category: "AI · LLM",
      date: "2026.10",
      visit: "",
      description: "GetSmart Academy의 생성형 AI 프로그램 개발 입문 과정을 수료했습니다.<br><br>" +
          "<strong>수료 정보</strong><br>수료일: 2026.10.27 · 교육시간: 2시간 53분"
    },
    {
      name: "New! ChatGPT 활용법 완벽 가이드",
      pictures: [
        {
          img: require("./src/assets/education/getsmart/chatgpt-guide.png"),
          title: "New! ChatGPT 활용법 완벽 가이드 수료증"
        }
      ],
      technologies: ["ChatGPT", "Generative AI"],
      category: "AI · ChatGPT",
      date: "2026.10",
      visit: "",
      description: "GetSmart Academy의 ChatGPT 활용 교육 과정을 수료했습니다.<br><br>" +
          "<strong>수료 정보</strong><br>수료일: 2026.10.26 · 교육시간: 8시간 40분"
    },
    {
      name: "RAG를 활용한 LLM Application 개발 (feat. LangChain)",
      pictures: [
        {img: require("./src/assets/education/getsmart/rag-llm-certificate-redacted.png")}
      ],
      technologies: ["RAG", "LLM Application", "LangChain"],
      category: "AI · RAG",
      date: "Aug, 2026",
      visit: "",
      description: "GetSmart Academy에서 RAG를 활용한 LLM Application 개발 과정을 수료했습니다.<br><br>" +
          "<strong>교육 과정</strong><br>LangChain을 활용한 RAG 기반 LLM Application 개발<br><br>" +
          "<strong>수료 정보</strong><br>수료일: 2026.08.11 · 교육시간: 3시간 36분"
    },
    {
      name: "스스로 구축하는 AWS 클라우드 인프라 - 기본편",
      pictures: [
        {img: require("./src/assets/education/inflearn/10.png")}
      ],
      technologies: ["AWS", "Cloud"],
      category: "AWS",
      date: "Jan, 2025 - Jan, 2025",
      visit: "https://www.inflearn.com/",
      description: "AWS 아키텍처 구현을 위한 기술과 관련 서비스, AWS의 핵심적인 주요 서비스들의 사용 방법과 세부 기능 및 옵션"
    },
    {
      name: "AWS Certified Solutions Architect - Associate 자격증 준비하기",
      pictures: [
        {img: require("./src/assets/education/inflearn/9.png")}
      ],
      technologies: ["AWS", "Cloud"],
      category: "AWS",
      date: "Oct, 2024 - Oct, 2024",
      visit: "https://www.inflearn.com/",
      description: "AWS Certified Solutions Architect - Associate 자격증 준비"
    },
    {
      name: "개발자를 위한 쉬운 도커",
      pictures: [
        {img: require("./src/assets/education/inflearn/8.png")}
      ],
      technologies: ["Docker", "Container", "Image", "Iac", "MSA", "Cloud"],
      category: "Docker",
      date: "Apr, 2024 - Apr, 2024",
      visit: "https://www.inflearn.com/",
      description: "3Tier 아키텍처 애플리케이션 컨테이너화, 도커 컴포즈 및 깃허브 액션 파이프라인 사용법"
    },
    {
      name: "더 자바, 애플리케이션을 테스트하는 다양한 방법",
      pictures: [
        {img: require("./src/assets/education/inflearn/7.png")}
      ],
      technologies: ["JUnit 5", "Mockito", "Testcontainers", "Chaos Monkey for Spring Boot", "JMeter", "ArchUnit"],
      category: "TEST",
      date: "Jan, 2024 - Jan, 2024",
      visit: "https://www.inflearn.com/",
      description: "자바 애플리케이션에서 테스트를 작성하는 방법, 자바 애플리케이션 성능을 테스트하는 방법"
    },
    {
      name: "따라하며 배우는 도커와 CI환경",
      pictures: [
        {img: require("./src/assets/education/inflearn/6.png")}
      ],
      technologies: ["Docker", "CI/CD"],
      category: "Docker",
      date: "Dec, 2023 - Dec, 2023",
      visit: "https://www.inflearn.com/",
      description: "AWS Cloud Services, Travis CI, Docker, ReactJS NodeJS Mysql"
    },
    {
      name: "코딩으로 학습하는 GoF의 디자인 패턴",
      pictures: [
        {img: require("./src/assets/education/inflearn/5.png")}
      ],
      technologies: ["JAVA", "Design Pattern"],
      category: "JAVA",
      date: "Oct, 2023 - Oct, 2023",
      visit: "https://www.inflearn.com/",
      description: "디자인 패턴 코딩하기, GoF의 총 23개 디자인 패턴, 자바와 스프링에 적용된 디자인 패턴"
    },
    {
      name: "실전! Querydsl",
      pictures: [
        {img: require("./src/assets/education/inflearn/4.png")}
      ],
      technologies: ["JPA", "JAVA", "API"],
      category: "JAVA",
      date: "May, 2023 - May, 2023",
      visit: "https://www.inflearn.com/",
      description: "Querydsl을 기초부터 실무활용, JPA를 사용할 때 동적 쿼리와 복잡한 쿼리 문제 활용 "
    },
    {
      name: "실전! 스프링 데이터 JPA",
      pictures: [
        {img: require("./src/assets/education/inflearn/3.png")}
      ],
      technologies: ["JPA", "JAVA", "API"],
      category: "JAVA",
      date: "Apr, 2023 - Apr, 2023",
      visit: "https://www.inflearn.com/",
      description: "JPA와 스프링 데이터 JPA의 차이를 명확하게 이해"
    },
    {
      name: "실전! 스프링 부트와 JPA 활용1 - 웹 애플리케이션 개발",
      pictures: [
        {img: require("./src/assets/education/inflearn/2.png")}
      ],
      technologies: ["JPA", "JAVA", "API"],
      category: "JAVA",
      date: "Mar, 2023 - Mar, 2023",
      visit: "https://www.inflearn.com/",
      description: "스프링 부트와 JPA를 활용해서 자바 웹 애플리케이션을 개발 <br>" +
          "스프링 부트와 JPA를 활용하는 최적의 방법을 이해 <br> "+
          "도메인 모델을 이해하고 주도적으로 설계 "
    },
    {
      name: "실전! 스프링 부트와 JPA 활용2 - API 개발과 성능 최적화",
      pictures: [
        {img: require("./src/assets/education/inflearn/1.png")}
      ],
      technologies: ["JPA", "JAVA", "API"],
      category: "JAVA",
      date: "Feb, 2023 - Feb, 2023",
      visit: "https://www.inflearn.com/",
      description: "JPA의 기본기, JPA의 내부 동작 방식, 객체와 DB 테이블을 올바르게 설계하고 매핑"
    },
    {
      name: "실전! 스프링 부트와 JPA 활용2 - API 개발과 성능 최적화",
      pictures: [
        {img: require("./src/assets/education/inflearn/0.png")}
      ],
      technologies: ["JPA", "JAVA", "API"],
      category: "JAVA",
      date: "Dec, 2022 - Dec, 2022",
      visit: "https://www.inflearn.com/",
      description: "스프링 부트와 JPA를 활용해서 API를 개발하는 올바른 방법, API 조회 성능을 튜닝하는 방법, 실무 성능 최적화 방법"
    },
    {
      name: "업무에 바로쓰는 SQL튜닝",
      pictures: [
        {img: require("./src/assets/education/tuning/tuning.png")}
      ],
      technologies: ["tuning", "sql", "Optimizer"],
      category: "Database",
      date: "Mar, 2022 - Mar, 2022",
      visit: "https://www.multicampus.com/kr/index.html",
      description: "SQL 튜닝의 개념 이해, 적절한 튜닝계획을 수립, SQL 문장의 속도 향상, 복잡한 SQL문을 고급함수를 이용하여 단순/명료한 SQL문을 작성"
    },
    {
      name: "git",
      pictures: [
        {img: require("./src/assets/education/git/git.png")}
      ],
      technologies: ["git", "github", "형상관리"],
      category: "Git",
      date: "Aug, 2021 - Mar, 2022",
      visit: "https://hrd.hunet.co.kr/Contents/HunetContents",
      description: "Git과 GitHub의 개념 이해와 실습을 통한 활용"
    },
    {
      name: "SQL Tuning for Optimizing SW Performance",
      pictures: [
        {img: require("./src/assets/education/sqlTuning/sqlTuning.png")}
      ],
      technologies: ["sql", "Tuning", "Optimizing", "Performance"],
      category: "Web App",
      date: "Aug, 2021 - Mar, 2022",
      visit: "http://estudy.kitri.re.kr/usrs/eduRegMgnt/eduCrsScheduleByMonth.do?",
      description:"데이터베이스 및 조작프로시저의 성능 상의 문제점 분석 및 개선, 개선 수행 방법의 정의, 성능개선 수행, 성능개선 결과를 정량적으로 평가, 각 단계별 산출물 및 수행 활동을 규정 하는 능력을 함양"
    },
    {
      name: "Advanced Java Functional & Reactive Programming",
      pictures: [
        {img: require("./src/assets/education/reactiveProgramming/Advanced Java Functional & Reactive Programming.png")}
      ],
      technologies: ["Java", "Spring Boot", "JPA"],
      category: "Web App",
      date: "Aug, 2021 - Mar, 2022",
      visit: "http://estudy.kitri.re.kr/usrs/eduRegMgnt/eduCrsScheduleByMonth.do?",
      description: "소프트웨어 개발의 새로운 패러다임으로 부각되는 함수형 프로그래밍과 리액티브 프로그래밍 기법을 Java8+ 과 RxJava 라이브러리를 활용하여 프로그래밍 활용력 향상"
    },
    {
      name: "Spring Framework를 활용한 OpenAPI 서비스 개발",
      pictures: [
        {img: require("./src/assets/education/openAPI/openAPI.png")}
      ],
      technologies: ["Java", "Spring Boot", "JPA"],
      category: "Web App",
      date: "Aug, 2021 - Mar, 2022",
      visit: "https://www.multicampus.com/kr/index.html",
      description:"java기반의 RESTful Web Service 작성, Open API 서비스를 작성하고, 이를 이용하는 클라이언트를 작성, OAuth 인증 기법을 이해하고 OAuth 인증이 적용된 Service Provider를 구축"
    },
    {
      name: "Vue.js 실전 프로젝트",
      pictures: [
        {img: require("./src/assets/education/vueJs/vueJs.png")}
      ],
      technologies: ["Vue"],
      category: "Web App",
      date: "Aug, 2021 - Mar, 2022",
      visit: "http://estudy.kitri.re.kr/usrs/eduRegMgnt/eduCrsScheduleByMonth.do?",
      description:"자바스크립트 컴포넌트 구조기반 프론트엔드 프레임워크 개발기법을 습득하고 현실적 프로젝트를 통해 Vue.js 학습"
    },
    {
      name: "모던웹 개발을 위한 JAVA9 프로그래밍",
      pictures: [
        {img: require("./src/assets/education/java9/java9.png")}
      ],
      technologies: ["Java", "Spring Boot", "JPA", "MariaDB", "Vue"],
      category: "Web App",
      date: "Aug, 2021 - Mar, 2022",
      visit: "https://hrd.hunet.co.kr/Contents/HunetContents",
      description: ""
    },
    {
      name: "HTML5&JavaScript",
      pictures: [
        {img: require("./src/assets/education/HTML5&JavaScript/HTML5&JavaScript.png")}
      ],
      technologies: ["JavaScript", "HTML5", "CSS"],
      category: "Web App",
      date: "Aug, 2021 - Mar, 2022",
      visit: "https://hrd.hunet.co.kr/Contents/HunetContents",
      description: ""
    }
  ],
  recommendations: [
      /*
    {
      title:
        "",
      author: "",
      position: "",
      company: "",
      location: ""
    },
    {
      title:
        "",
      author: "",
      position: "",
      company: "",
      location: ""
    },
    {
      title:
          "",
      author: "",
      position: "",
      company: "",
      location: ""
    },
    {
      title:
          "",
      author: "",
      position: "",
      company: "",
      location: ""
    }
       */
  ]
};

export default info;
