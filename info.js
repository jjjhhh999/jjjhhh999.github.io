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
              <p>다우데이타 인사시스템의 백엔드 고도화와 대외 시스템 연계, 안정적인 배포 체계 구축을 담당했습니다. Java 21·Spring Boot 3.4 기반으로 HR 업무 API를 정비하고 PC OFF·다우오피스·세콤 연계를 REST API로 표준화했으며, Jenkins와 Nginx 이중 인스턴스를 이용한 블루그린 배포 구조를 적용했습니다.</p>

              <h4>담당 역할과 핵심 구현</h4>
              <div class="architecture-grid">
                <section class="architecture-module">
                  <h5>배포 아키텍처</h5>
                  <p class="module-purpose">서비스 연속성을 고려한 CI/CD</p>
                  <ul>
                    <li>Jenkins에서 인사시스템과 REST API를 분리 빌드·배포</li>
                    <li>대기 인스턴스 배포와 기동 확인 후 Nginx 라우팅 전환</li>
                    <li>두 인스턴스를 교대 운영하는 블루그린 배포 구성</li>
                    <li>개발·운영 프로파일과 인스턴스 식별 로그 체계 정비</li>
                  </ul>
                </section>
                <section class="architecture-module">
                  <h5>대외 시스템 연계</h5>
                  <p class="module-purpose">근태·조직 정보의 일관된 인터페이스</p>
                  <ul>
                    <li>PC OFF 시스템과 인사시스템 간 근태 데이터 연계</li>
                    <li>다우오피스 그룹웨어와 HR 데이터 연계</li>
                    <li>세콤 출퇴근 기록의 대량 수신·검증·건별 결과 처리</li>
                    <li>수신한 세콤 데이터를 근태 기록으로 반영하는 배치 구성</li>
                  </ul>
                </section>
                <section class="architecture-module">
                  <h5>API 운영 품질</h5>
                  <p class="module-purpose">보안·추적성·장애 대응 기준</p>
                  <ul>
                    <li>Spring Security와 JWT 기반 API 인증 적용</li>
                    <li>요청값 검증과 성공·실패 공통 응답 구조 적용</li>
                    <li>Trace ID 기반 수신·처리 결과 로그와 예외 처리</li>
                    <li>Swagger/OpenAPI 기반 인터페이스 명세 제공</li>
                  </ul>
                </section>
              </div>

              <h4>배포와 연계 처리 흐름</h4>
              <ol class="process-list">
                <li><span><strong>분리 빌드</strong>Jenkins에서 화면 애플리케이션과 대외 REST API 산출물을 각각 생성</span></li>
                <li><span><strong>대기계 배포</strong>현재 서비스 중인 인스턴스는 유지하고 대기 인스턴스에 신규 버전을 배포</span></li>
                <li><span><strong>상태 확인과 전환</strong>신규 인스턴스의 기동 상태를 확인한 뒤 Nginx 연결 대상을 전환</span></li>
                <li><span><strong>API 수신</strong>외부 시스템 요청을 인증하고 필수값과 업무 규칙을 검증</span></li>
                <li><span><strong>업무 반영과 추적</strong>검증된 데이터를 HR 도메인에 반영하고 건별 결과와 처리 이력을 기록</span></li>
              </ol>

              <p class="architecture-note"><strong>설계 기준</strong> 화면 서비스와 대외 연계 프로세스를 분리해 장애 영향을 제한하고, 배포 중에도 기존 인스턴스가 요청을 처리하도록 구성했습니다. 외부 시스템별 차이는 API 경계에서 흡수하고 인증·검증·응답·로그 형식을 공통화해 연계 기능의 유지보수성과 운영 추적성을 높였습니다.</p>`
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
              {img: require("./src/assets/portfolio/dorothy/12_교육훈련신청서.png")},
              {img: require("./src/assets/portfolio/dorothy/13_챗봇pdf.png")},
              {img: require("./src/assets/portfolio/dorothy/14_교육훈련신청서 작성가이드.png")}
          ],
          technologies: ["Java 17", "Spring Boot 3.5", "Spring Security", "Spring Data JPA", "QueryDSL", "MariaDB", "Python 3.11", "FastAPI", "React 19", "TypeScript", "Vite", "JWT/JWKS", "EmbeddingGemma", "FAISS", "BM25", "RRF", "BGE Reranker", "Claude", "OpenAI", "Gemini", "Ollama", "OCR", "Docker", "Docker Compose"],
          category: "기업용 AI 챗봇 · RAG 검색",
          date: "2026. 07 ~ 현재",
          github: "",
          visit: "",
          description: `
              <p>기존 챗봇에 사내 문서를 검색해 답변하는 기능을 추가하고 있습니다. 관리자가 파일이나 그룹웨어 게시물을 등록하면 문서 내용을 읽어 검색할 수 있는 형태로 저장하고, 검토가 끝난 자료만 테스트와 운영에 반영하도록 만들었습니다. 사용자가 질문하면 의미가 비슷한 문서와 키워드가 포함된 문서를 함께 찾고, 검색된 내용을 바탕으로 LLM이 답변합니다. 답변만 보여주는 데 그치지 않고 참고한 문서와 원문도 바로 확인할 수 있도록 개발했습니다.</p>

              <h4>주요 개발 내용</h4>
              <div class="architecture-grid">
                <section class="architecture-module">
                  <h5>관리자 화면</h5>
                  <p class="module-purpose">문서 등록부터 운영 반영까지 관리</p>
                  <ul>
                    <li>파일 업로드와 그룹웨어 게시물·첨부파일 수집</li>
                    <li>PDF·DOCX 내용 추출과 이미지 문서 OCR 처리</li>
                    <li>문서를 검색 단위로 나누고 임베딩 데이터 생성</li>
                    <li>자료 검토·승인, 사전 테스트와 운영 반영</li>
                    <li>LLM 종류와 모델, 암호화된 API Key 관리</li>
                  </ul>
                </section>
                <section class="architecture-module">
                  <h5>검색·답변 서버</h5>
                  <p class="module-purpose">관련 문서를 찾고 답변 생성</p>
                  <ul>
                    <li>FAISS 벡터 검색과 BM25 키워드 검색</li>
                    <li>두 검색 결과를 RRF로 합치고 Reranker로 재정렬</li>
                    <li>질문과 관련된 문서가 부족하면 답변 생성을 중단</li>
                    <li>Claude·OpenAI·Gemini·Ollama 연동</li>
                    <li>대화 내용 저장과 답변에 사용한 출처 생성</li>
                  </ul>
                </section>
                <section class="architecture-module">
                  <h5>사용자 챗봇 화면</h5>
                  <p class="module-purpose">질문, 이전 대화와 출처 확인</p>
                  <ul>
                    <li>React·TypeScript 기반 챗봇 화면 개발</li>
                    <li>JWT 인증과 회사별 사용 가능한 서비스 조회</li>
                    <li>대화방 생성·이름 변경·삭제와 이전 대화 조회</li>
                    <li>출처 목록과 PDF 페이지·Word 원문 미리보기</li>
                    <li>처리 중 상태, 오류 안내와 다시 시도 기능</li>
                  </ul>
                </section>
              </div>

              <h4>질문이 답변으로 만들어지는 과정</h4>
              <ol class="process-list">
                <li><span><strong>문서 등록</strong>파일이나 그룹웨어 게시물과 첨부파일을 가져옵니다.</span></li>
                <li><span><strong>내용 추출</strong>PDF·DOCX 문서의 글을 읽고 이미지 문서는 OCR로 처리합니다.</span></li>
                <li><span><strong>검토와 반영</strong>관리자가 내용을 확인한 뒤 테스트하고 운영 서비스에 반영합니다.</span></li>
                <li><span><strong>문서 검색</strong>질문을 받으면 벡터 검색과 키워드 검색으로 관련 문서를 찾습니다.</span></li>
                <li><span><strong>검색 결과 정리</strong>겹치는 결과를 합치고 질문과 가까운 문서가 위로 오도록 순서를 조정합니다.</span></li>
                <li><span><strong>답변 생성</strong>관련 문서가 충분한 경우에만 LLM이 답변을 만들도록 합니다.</span></li>
                <li><span><strong>출처 표시</strong>답변과 함께 참고 문서, 해당 페이지와 원문 보기 기능을 제공합니다.</span></li>
              </ol>

              <p class="architecture-note"><strong>구현하면서 중요하게 본 부분</strong> 관리자 기능과 검색·답변 기능이 서로 복잡하게 얽히지 않도록 서버 역할을 나눴습니다. 검색 결과가 부족한데도 그럴듯한 답변을 만들지 않도록 관련도 확인 단계를 넣었고, 사용자가 답변 내용을 직접 확인할 수 있도록 출처와 원문 보기 기능을 함께 개발했습니다.</p>`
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
          description: "금융권 인사시스템의 Application Architect(AA)로 참여하여 시스템 설계부터 개발·운영 환경 구성, 애플리케이션 배포 체계 구축까지 담당하고 있습니다.<br><br>" +
              "<strong>애플리케이션 아키텍처</strong><br>Java 21과 Spring Boot 3.4를 기반으로 애플리케이션 구조를 설계하고, Spring Security·JWT 인증과 Spring Data JPA(Hibernate)·QueryDSL 기반의 데이터 접근 환경을 구성했습니다.<br><br>" +
              "<strong>미들웨어 및 운영환경</strong><br>WebtoB와 JEUS를 연계하여 개발·운영 서버 환경을 구성하고 Spring Boot 애플리케이션의 배포 환경을 구축했습니다. 운영 서버와 대기 서버를 Active-Standby 구조로 구성하고 이중화 환경의 배포를 지원했습니다.<br><br>" +
              "<strong>형상관리 및 배포 자동화</strong><br>GitHub 기반의 형상관리·협업 프로세스를 운영하고, GitHub Actions와 Jenkins, Docker Compose 및 Docker Hub를 활용하여 환경 설정과 배포 과정을 자동화했습니다."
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
          description: "기업의 인사 업무를 통합 관리하는 인사시스템 솔루션 구축 프로젝트입니다. 새로운 업무 환경에 빠르게 적응하고 개발 표준과 협업 체계를 정비하여 프로젝트 초기 안정화와 기능 개선에 기여했습니다.<br><br>" +
              "<strong>도메인 및 시스템 분석</strong><br>기존에 접하지 않았던 사내 솔루션 구조와 인사 업무 프로세스를 단기간에 분석·습득하고, 프로젝트 초기 시스템 안정화와 담당 기능 개선을 수행했습니다.<br><br>" +
              "<strong>개발 표준 및 협업 리딩</strong><br>이전 프로젝트 리딩 경험을 바탕으로 코드 컨벤션과 개발 가이드를 정비하고, 스크럼 기반의 일정 공유와 이슈 관리 등 협업 프로세스 운영을 주도했습니다.<br><br>" +
              "<strong>일정 및 품질 관리</strong><br>담당 기능의 개발 일정을 준수하고 주요 작업을 선제적으로 완료하여 후속 검증과 개선 시간을 확보함으로써 프로젝트 생산성 향상에 기여했습니다.<br><br>" +
              "<strong>기술 구성</strong><br>Java 17과 Spring Boot를 기반으로 Spring Security·JWT 인증, Spring Data JPA(Hibernate)·QueryDSL 데이터 접근 환경을 활용했습니다. GitHub Actions와 Jenkins, Docker Compose 및 Docker Hub를 연계하고 Microsoft Azure 환경에서 개발·배포 체계를 운영했습니다."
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
      description: "기업의 증빙 관리, 전표 처리 및 경비 업무를 통합 지원하는 기업형 경비관리 전자전표 솔루션의 제품화 프로젝트입니다. 백엔드 3명, 프론트엔드 3명, 디자이너 1명으로 구성된 7인 팀에서 팀장을 맡았습니다.<br><br>" +
          "<strong>팀 리딩 및 기여도</strong><br>Jira, Confluence, Slack을 기반으로 업무와 일정을 관리하고 백엔드·프론트엔드·디자인 간 협업을 조율했습니다. 프로젝트 전체 기여도는 40%이며, 아래의 백엔드 아키텍처·인증·조회 기능·CI/CD·인프라·파일 저장소 영역은 설계부터 구현까지 직접 담당했습니다(각 기여도 100%).<br><br>" +
          "<strong>백엔드 아키텍처</strong><br>도메인 주도 설계(DDD)를 기반으로 백엔드 서비스와 데이터 모델 전반을 설계했습니다. Spring Boot와 Spring Security·JWT 기반 인증 체계를 구현하고, JPA(Hibernate) 연관관계 매핑과 QueryDSL 기반 동적 조회 기능을 개발했습니다.<br><br>" +
          "<strong>클라우드 인프라 및 배포 자동화</strong><br>GitHub Actions, Docker Compose 및 Docker Hub 기반 CI/CD 파이프라인을 구축했습니다. AWS와 온프레미스에 개발·운영·데모 환경을 구성하고 운영을 자동화했으며, AWS S3 저장소를 운영용과 데모용으로 분리해 환경 간 파일을 안전하게 관리했습니다.<br><br>" +
          "<strong>외부 서비스 연동</strong><br>NAVER CLOVA OCR을 활용한 증빙 인식, Kakao Maps API 기반 위치 정보 연동 및 환율 정보 크롤링 기능을 개발하여 경비 처리에 필요한 데이터 입력과 조회 과정을 개선했습니다.<br><br>" +
          "<strong>AWS 도입 문제 해결</strong><br>회사와 개인 모두 AWS 도입 경험이 부족하고 참고할 내부 사례도 제한적인 상황이었습니다. AWS 기술 학습과 자격증 취득을 병행하고 실제 데모 시스템을 직접 구축·운영하며, 클라우드 인프라 도입에 필요한 설계와 운영 역량을 확보했습니다."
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
      description: "증빙관리, 전표처리 등 경비처리와 관련된 토탈 서비스를 제공하는 '기업형 경비관리' 솔루션"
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
      description: "고객 요청 접수, 처리 현황 조회, 자동 알림 기능 등을 구현"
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
      description: "증빙관리, 전표처리 등 경비처리와 관련된 토탈 서비스를 제공하는 '기업형 경비관리' 솔루션"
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
      description: "설계, 제조원가 산정, 물류 전자 입찰, 운송 관리 및 정산 등  '기업형 물류관리' 솔루션"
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
      description: "증빙관리, 전표처리 등 경비처리와 관련된 토탈 서비스를 제공하는 '기업형 경비관리' 솔루션"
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
      description: "영업수주에서 생산계획, 생산지시, 생산실적, 분석에 이르기까지 현황을 조회 하고 처리 할 수 있는 시스템, 정보 집중과 관리 체계 수립 "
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
      description: "클라우드 기반 실시간 경영자정보시스템(EIS), billboard chart 라이브러리 적용"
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
      description: "클라우드 기반 실시간 e-Po시스템 구축"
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
      description: "웹베이스로 물류비 정산을 위한 시스템을 구현하여 내부사용자/물류실행사와 정보를 공유하며, ERP 와 정산" +
                   "결과를 인터페이스 할 수 있는 시스템을 구축 함"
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
      description: "대국민 서비스 시스템 고도화 및 정보처리 의뢰서 구축"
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
      description: "시스템 버전별 연말정산 세법 업데이트"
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
      description: "개발 PL 경험, 인사관리, 채용관리, 교육관리 등 설계, 개발 담당"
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
      description: "BC카드 데이터 연계"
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
      description: "블라인드 채용, 웹 접근성 품질인증, 기타 추가 기재사항 개발"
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
      description: "시스템 버전별 연말정산 세법 업데이트"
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
      description: "근무평정(평가관리) 시스템 구축"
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
      description: "세금계산서 SmildEDI 연계"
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
      description: "급여관리, 채용시스템 구축 및 고도화"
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
      description: "직원 및 파트타이머별 근무 스케쥴 관리"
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
      description: "인사시스템 구축 (문화복지, 4대보험, 학자금 등)"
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
