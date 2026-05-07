# AI 데일리 브리핑 PWA · W Island

커머스·마케팅 관점으로 정리된 AI 뉴스 데일리 브리핑 앱.
홈화면에 설치하면 네이티브 앱처럼 사용 가능합니다.

---

## 배포 방법 (Vercel — 10분 완성)

### 1단계 — GitHub에 올리기

1. [github.com](https://github.com) 접속 → 로그인
2. 우상단 **+** 버튼 → **New repository**
3. Repository name: `ai-briefing-pwa` → **Create repository**
4. 이 폴더 전체를 드래그해서 업로드 (또는 git push)

### 2단계 — Vercel에 배포하기

1. [vercel.com](https://vercel.com) 접속 → **Continue with GitHub** 로그인
2. **Add New Project** → 방금 만든 `ai-briefing-pwa` 선택
3. **Settings > Environment Variables** 에서 추가:
   - Name: `ANTHROPIC_API_KEY`
   - Value: `sk-ant-...` (본인 Anthropic API 키)
4. **Deploy** 클릭 → 2분 후 완료

→ `https://ai-briefing-pwa.vercel.app` 형태의 URL 생성됨

### 3단계 — 핸드폰 홈화면에 설치

**안드로이드 (크롬)**
1. 위 URL을 크롬으로 열기
2. 우상단 점 3개 메뉴 → **홈 화면에 추가**
3. 설치 완료 → 앱 아이콘 생성

**아이폰 (사파리)**
1. 위 URL을 사파리로 열기
2. 하단 공유 버튼 (□↑) → **홈 화면에 추가**
3. 설치 완료 → 앱 아이콘 생성

---

## Anthropic API 키 발급

1. [console.anthropic.com](https://console.anthropic.com) 접속
2. **API Keys** → **Create Key**
3. 키 복사 후 Vercel 환경변수에 붙여넣기

---

## 비용 안내

- 1회 조회 ≈ 3,500~5,000 토큰
- 매일 1회 기준 ≈ 월 900~1,500원 수준

---

## 기술 스택

- Next.js 14 (React)
- next-pwa (PWA 지원)
- Anthropic Claude API (claude-sonnet-4 + web_search)
- Vercel (배포)
