export type Project = {
  slug: string;
  title: string;
  role: string;
  year: string;
  tags: string[];
  summary: string;
  thumbnail: string;
  videoUrl?: string;
  context: string;
  process: string[];
  result: string;
  metrics?: string[];
  images: string[];
  // grid layout hint: 'wide' spans 2 cols on desktop
  size: "wide" | "normal";
};

export const projects: Project[] = [
  {
    slug: "project-01",
    title: "프로젝트 제목 01",
    role: "Product Designer",
    year: "2024",
    tags: ["UX/UI", "Mobile", "Figma"],
    summary: "핵심 성과를 한 줄로 요약합니다.",
    thumbnail: "/images/project-01/thumbnail.jpg",
    videoUrl: "/videos/project-01.mp4",
    size: "wide",
    context:
      "프로젝트 배경과 해결하고자 한 문제를 서술합니다. 사용자의 불편함이 무엇이었는지, 비즈니스 맥락은 어땠는지 기록합니다.",
    process: [
      "리서치 단계: 사용자 인터뷰 및 경쟁사 분석을 통해 문제를 정의했습니다.",
      "아이디에이션: 10개 이상의 솔루션 후보를 도출하고 우선순위를 정렬했습니다.",
      "프로토타이핑: 와이어프레임 → 하이파이 목업 → 유저 테스트 순으로 진행했습니다.",
    ],
    result:
      "최종 디자인 결과물과 정량적·정성적 성과를 서술합니다. 출시 후 지표 변화 등을 포함합니다.",
    metrics: ["전환율 +23%", "이탈율 -15%", "NPS 42 → 67"],
    images: [
      "/images/project-01/01.jpg",
      "/images/project-01/02.jpg",
      "/images/project-01/03.jpg",
    ],
  },
  {
    slug: "project-02",
    title: "프로젝트 제목 02",
    role: "UX Designer",
    year: "2024",
    tags: ["Web", "Dashboard", "Interaction"],
    summary: "데이터 시각화 대시보드 UX 개선 프로젝트",
    thumbnail: "/images/project-02/thumbnail.jpg",
    size: "normal",
    context: "복잡한 데이터를 직관적으로 파악하기 어렵다는 팀 내부 피드백에서 시작된 프로젝트입니다.",
    process: [
      "기존 대시보드의 사용성 문제를 휴리스틱 평가로 도출했습니다.",
      "정보 계층 구조를 재설계하여 핵심 지표를 상단에 배치했습니다.",
      "색상 시스템과 타이포그래피를 통일하여 일관성을 확보했습니다.",
    ],
    result: "담당자 평균 작업 시간이 40% 단축되었으며, 오류 발생 빈도가 감소했습니다.",
    images: ["/images/project-02/01.jpg", "/images/project-02/02.jpg"],
  },
  {
    slug: "project-03",
    title: "프로젝트 제목 03",
    role: "Brand & Motion Designer",
    year: "2023",
    tags: ["Branding", "Motion", "Identity"],
    summary: "스타트업 브랜드 아이덴티티 및 모션 가이드라인 수립",
    thumbnail: "/images/project-03/thumbnail.jpg",
    videoUrl: "/videos/project-03.mp4",
    size: "normal",
    context: "초기 스타트업이 투자 유치를 앞두고 신뢰감 있는 브랜드 정체성이 필요한 상황이었습니다.",
    process: [
      "브랜드 포지셔닝 워크숍을 통해 핵심 키워드 3개를 도출했습니다.",
      "로고, 컬러 팔레트, 타이포그래피 시스템을 설계했습니다.",
      "UI 컴포넌트와 모션 원칙을 담은 브랜드 가이드라인 문서를 납품했습니다.",
    ],
    result: "가이드라인 기반으로 제품팀이 독립적으로 디자인을 확장할 수 있게 되었습니다.",
    images: ["/images/project-03/01.jpg", "/images/project-03/02.jpg"],
  },
  {
    slug: "project-04",
    title: "프로젝트 제목 04",
    role: "UX Researcher & Designer",
    year: "2023",
    tags: ["Research", "UX", "Service Design"],
    summary: "사용자 리서치 기반 서비스 개선 프로젝트",
    thumbnail: "/images/project-04/thumbnail.jpg",
    size: "wide",
    context: "서비스 가입 후 이탈률이 높다는 데이터를 기반으로 온보딩 경험 전반을 재검토했습니다.",
    process: [
      "사용자 심층 인터뷰 12건을 진행하여 이탈 원인을 파악했습니다.",
      "고객 여정 지도를 작성하고 핵심 페인포인트를 시각화했습니다.",
      "A/B 테스트를 통해 개선된 온보딩 플로우의 효과를 검증했습니다.",
    ],
    result: "7일 리텐션율이 18%p 향상되었습니다.",
    metrics: ["7일 리텐션 +18%p", "온보딩 완료율 72% → 91%"],
    images: ["/images/project-04/01.jpg", "/images/project-04/02.jpg"],
  },
];
