# Next.js App Router 구현 기술 설명

이 문서는 현재 `week2` 프로젝트에서 사용한 핵심 기술을 정리한 문서입니다.

---

## 1. 임시 로그인 API와 인증 로직 구현 방식

이번 프로젝트는 실제 백엔드 API 없이, **App Router 기능만으로 인증 흐름을 mock** 했습니다.

### 1-1. 로그인 처리 (Server Action)

- 위치: `app/(public)/login/page.tsx`
- 방식: `<form action={loginAction}>` 사용
- `loginAction` 내부에서:
  - `cookies().set(authCookieKey, "demo-user", ...)`로 쿠키 저장
  - `redirect("/feed")`로 이동

즉, 로그인 성공 여부를 서버 액션에서 직접 쿠키로 표시합니다.

### 1-2. 로그아웃 처리 (Route Handler)

- 위치: `app/logout/route.ts`
- 방식: `GET /logout` 요청 시
  - `response.cookies.delete(authCookieKey)` 실행
  - `/login`으로 리다이렉트

> 주의: 쿠키 수정(`set/delete`)은 일반 페이지 컴포넌트가 아니라 **Server Action/Route Handler**에서 수행해야 합니다.

### 1-3. 라우트 접근 제어 (Proxy)

- 위치: 루트 `proxy.ts`
- 보조 유틸: `app/proxy.ts`
- 동작:
  - 비로그인 + 보호 경로(`/feed`, `/create`, `/post`, `/user` 등) 접근 -> `/login` 리다이렉트
  - 로그인 상태 + 공개 전용 경로(`/login`, `/signup`) 접근 -> `/feed` 리다이렉트

결론적으로 이 프로젝트의 인증 상태는 DB 세션이 아닌 **쿠키 존재 여부**로 판별됩니다.

---

## 2. `@modal`의 원리 (Parallel Routes + Intercepting Routes)

핵심은 App Router의 두 기능 조합입니다.

### 2-1. Parallel Routes

- 위치: `app/@modal/*`
- 루트 레이아웃 `app/layout.tsx`에서 `children`과 `modal` 슬롯을 함께 렌더링
- `app/@modal/default.tsx`는 기본적으로 `null`을 반환
  - 즉, 평상시 모달 없음

### 2-2. Intercepting Routes

- 위치: `app/@modal/(.)post/[postId]/page.tsx`
- 피드에서 게시글 클릭으로 `/post/:id`로 이동할 때(soft navigation)
  - 전체 페이지 전환 대신 `@modal` 슬롯에서 가로채서 렌더
  - 배경(feed)은 유지되고 모달만 오버레이로 표시

### 2-3. 직접 URL 접근 시 동작

- `/post/:id`를 주소창 직접 입력/새로고침하면
  - 인터셉트가 아닌 정규 라우트 `app/(main)/post/[postId]/page.tsx`가 렌더
  - 전체 페이지로 상세 화면 표시

즉, **같은 URL을 진입 방식에 따라 모달/전체 페이지로 다르게 렌더링**합니다.

---

## 3. 게시물/사용자 이미지 로딩 방식

### 3-1. 이미지 데이터 출처

- 위치: `lib/mock-data.ts`
- `posts.image`, `users.profileImage`에 Unsplash URL 사용

### 3-2. 렌더링 방법

- `next/image`의 `Image` 컴포넌트 사용
- 이미지 최적화, lazy loading, 사이즈 관리 적용

### 3-3. 외부 도메인 허용

- 위치: `next.config.ts`
- `images.remotePatterns`에 `images.unsplash.com` 등록

이 설정이 없으면 외부 URL 이미지를 `next/image`로 렌더할 때 에러가 발생합니다.

---

## 4. `loading.tsx`, `error.tsx` 확인 방법

### 4-1. `loading.tsx` 확인

- 위치: `app/(main)/loading.tsx`
- 해당 세그먼트의 서버 렌더링이 대기 상태일 때 자동 노출
- 현재 데이터가 매우 빠르게 반환되므로 체감이 약할 수 있음

확인용으로 페이지에 임시 지연을 추가하면 쉽게 볼 수 있습니다.

```ts
await new Promise((r) => setTimeout(r, 2000));
```

예: `app/(main)/feed/page.tsx`에 잠시 추가 후 `/feed` 진입

### 4-2. `error.tsx` 확인

- 위치: `app/(main)/error.tsx`
- 해당 세그먼트에서 런타임 에러 발생 시 fallback UI 노출
- `reset()`으로 재시도 가능

확인용으로 페이지에 임시 에러를 던지면 됩니다.

```ts
throw new Error("테스트 에러");
```

예: `app/(main)/notifications/page.tsx`에 잠시 추가 후 진입

---

## 요약

- 인증: Server Action/Route Handler + 쿠키 + Proxy 리다이렉트
- 모달 상세: Parallel Routes(`@modal`) + Intercepting Routes(`(.)post`)
- 이미지: mock URL + `next/image` + `remotePatterns`
- 상태 처리: 세그먼트 단위 `loading.tsx`, `error.tsx`

