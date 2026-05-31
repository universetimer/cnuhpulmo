# 우리 호흡기 식구들 (내부 공유 사이트)

충남대 호흡기알레르기내과 식구들끼리만 보는 가족적인 사랑방.

🔗 https://cnuhpulmo.com

## 페이지

- **홈** (`index.html`) — 최근 사진 · 다가오는 일정 · 새 소식 미리보기
- **우리 식구들** (`members.html`) — 11명 교수진 친근한 소개
- **소식** (`board.html`) — 축하·논문·회식·공지
- **일정** (`schedule.html`) — 학술·학교·회식 캘린더

## 🔐 비밀번호

기본: **`호흡기`**

### 비밀번호 변경하기

1. 새 비밀번호의 SHA-256 해시 계산
   - 온라인 도구: https://emn178.github.io/online-tools/sha256.html
   - PowerShell:
     ```powershell
     $b = [Text.Encoding]::UTF8.GetBytes("새비밀번호")
     [BitConverter]::ToString([System.Security.Cryptography.SHA256]::Create().ComputeHash($b)).Replace("-","").ToLower()
     ```
2. `assets/js/auth.js` 의 `PASSWORD_HASH` 값을 새 해시로 교체
3. commit & push → Cloudflare가 자동 재배포

⚠️ **이 비밀번호 보호는 클라이언트 측 JS 기반이라 진정한 보안이 아닙니다.** 소스코드를 보면 우회 가능. 가벼운 비공개용도로만 사용하시고, 환자 정보·민감 정보는 절대 올리지 마세요.

## 콘텐츠 추가

### 사진 추가 (`index.html`)
1. `assets/images/photos/` 폴더에 사진 저장
2. `index.html`의 `<figure class="photo">` 블록에서 `<div class="photo__img">이모지</div>`를 `<div class="photo__img"><img src="assets/images/photos/파일명.jpg" alt=""></div>` 로 교체
3. 캡션·날짜 수정

### 교수진 사진 (`members.html`)
- `assets/images/faculty/이름-영문.jpg` 형식으로 저장 (예: `kang-dahyun.jpg`)
- 이미 강다현 교수님 카드에는 `kang-dahyun.jpg` 경로 코드가 들어있음
- 다른 교수님 카드도 같은 패턴으로 `<img onerror>` 태그 추가하면 됨

### 소식 추가 (`board.html`)
`<ul class="post-list">` 안에 새 `<li class="post post--celebrate">` 추가:

```html
<li class="post post--celebrate">
  <div class="post__head">
    <span class="tag tag--celebrate">🎉 축하</span>
    <span class="post__date">2026.06.01</span>
  </div>
  <h3 class="post__title">제목</h3>
  <p class="post__body">내용</p>
</li>
```

태그 종류:
- `post--celebrate` / `tag--celebrate` — 축하 (호박색)
- `post--paper` / `tag--paper` — 논문 (민트색)
- `post--notice` / `tag--notice` — 공지 (파란색)
- `post--meal` / `tag--meal` — 회식 (분홍색)

### 일정 추가 (`schedule.html`)
`<ul class="schedule-list">` 안에 새 `<li class="event">` 추가:

```html
<li class="event">
  <div class="event__date">
    <span class="month">JUN</span>
    <span class="day">15</span>
    <span class="weekday">토</span>
  </div>
  <div class="event__body">
    <h3 class="event__title">제목</h3>
    <p class="event__meta">시간 · 장소</p>
  </div>
  <span class="event__type meal">회식</span>
</li>
```

타입: `academic` (학술), `school` (학교), `meal` (회식), `other` (기타)

## 로컬 미리보기

```bash
cd cnu-pulmonology
python -m http.server 8771
```

브라우저에서 http://localhost:8771

## 수정 → 배포

```bash
git add .
git commit -m "수정 내용"
git push
```

push 후 30초~1분 내 https://cnuhpulmo.com 에 자동 반영.

## 호스팅 구성

- **Repository**: https://github.com/universetimer/cnuhpulmo
- **호스팅**: Cloudflare Workers (Static Assets) — `cnuhpulmo.universe7903.workers.dev`
- **도메인**: `cnuhpulmo.com` (Cloudflare DNS 자동)
- **SSL**: Cloudflare 자동
- **로봇**: 모든 페이지에 `noindex, nofollow` 메타 적용 (검색엔진 노출 차단)
