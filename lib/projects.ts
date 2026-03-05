export interface Project {
  id: string
  title: string
  description: string
  tags: string[]
  thumbnail: string
  year: string
  link?: string
  github?: string
}

export const projects: Project[] = [
  {
    id: "ai-chatbot",
    title: "AI Chatbot Platform",
    description: "LLM 기반의 실시간 대화 시스템. RAG 파이프라인과 벡터 DB를 활용한 컨텍스트 인식 챗봇을 구현했습니다.",
    tags: ["Next.js", "Python", "LangChain", "Pinecone"],
    thumbnail: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop",
    year: "2025",
    github: "https://github.com",
  },
  {
    id: "cloud-ide",
    title: "Cloud IDE",
    description: "브라우저에서 동작하는 클라우드 기반 통합 개발 환경. WebSocket을 이용한 실시간 협업 코딩과 Docker 기반 샌드박스를 지원합니다.",
    tags: ["React", "Node.js", "Docker", "WebSocket"],
    thumbnail: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=600&fit=crop",
    year: "2025",
    github: "https://github.com",
  },
  {
    id: "data-viz",
    title: "Real-time Data Visualization",
    description: "대규모 시계열 데이터를 실시간으로 시각화하는 대시보드. WebGL 기반 렌더링으로 100만 개 이상의 데이터 포인트를 처리합니다.",
    tags: ["TypeScript", "D3.js", "WebGL", "Kafka"],
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
    year: "2024",
    link: "https://example.com",
  },
  {
    id: "blockchain-explorer",
    title: "Blockchain Explorer",
    description: "이더리움 블록체인의 트랜잭션과 스마트 컨트랙트를 탐색할 수 있는 블록 익스플로러입니다.",
    tags: ["Solidity", "ethers.js", "Next.js", "GraphQL"],
    thumbnail: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&h=600&fit=crop",
    year: "2024",
    github: "https://github.com",
  },
  {
    id: "mobile-fitness",
    title: "Fitness Tracking App",
    description: "운동 기록, 루틴 관리, 통계 분석을 제공하는 모바일 피트니스 앱. 머신러닝 기반 자세 교정 기능을 포함합니다.",
    tags: ["React Native", "TensorFlow", "Firebase", "Swift"],
    thumbnail: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=800&h=600&fit=crop",
    year: "2024",
    link: "https://example.com",
  },
  {
    id: "compiler",
    title: "Mini Compiler",
    description: "커스텀 프로그래밍 언어를 위한 컴파일러. Lexer, Parser, AST, Code Generator를 직접 구현했습니다.",
    tags: ["Rust", "LLVM", "Assembly"],
    thumbnail: "https://images.unsplash.com/photo-1515879218367-8466d910auj9?w=800&h=600&fit=crop",
    year: "2024",
    github: "https://github.com",
  },
  {
    id: "music-recommend",
    title: "Music Recommendation Engine",
    description: "사용자의 청취 패턴을 분석하여 음악을 추천하는 시스템. 협업 필터링과 콘텐츠 기반 필터링을 결합했습니다.",
    tags: ["Python", "Scikit-learn", "FastAPI", "PostgreSQL"],
    thumbnail: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&h=600&fit=crop",
    year: "2023",
    github: "https://github.com",
  },
  {
    id: "ar-navigation",
    title: "AR Indoor Navigation",
    description: "ARKit을 활용한 실내 내비게이션 앱. BLE 비콘과 컴퓨터 비전을 결합하여 정밀한 실내 측위를 구현했습니다.",
    tags: ["Swift", "ARKit", "CoreML", "BLE"],
    thumbnail: "https://images.unsplash.com/photo-1633356122102-3fe601e05bd2?w=800&h=600&fit=crop",
    year: "2023",
    link: "https://example.com",
  },
  {
    id: "distributed-db",
    title: "Distributed Key-Value Store",
    description: "Raft 합의 알고리즘을 기반으로 한 분산 키-값 저장소. 장애 내성과 수평 확장을 지원합니다.",
    tags: ["Go", "gRPC", "Raft", "Docker"],
    thumbnail: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=600&fit=crop",
    year: "2023",
    github: "https://github.com",
  },
  {
    id: "game-engine",
    title: "2D Game Engine",
    description: "ECS 아키텍처 기반의 2D 게임 엔진. 물리 엔진, 충돌 감지, 파티클 시스템을 직접 구현했습니다.",
    tags: ["C++", "OpenGL", "ECS", "Box2D"],
    thumbnail: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=600&fit=crop",
    year: "2023",
    github: "https://github.com",
  },
]
