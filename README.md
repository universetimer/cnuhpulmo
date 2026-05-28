# 충남대학교병원 호흡기알레르기내과 홈페이지

CNUH Division of Pulmonary &amp; Allergy Medicine — 정적 사이트.

## 구성

- `index.html` — 메인
- `about.html` — 의국 소개
- `faculty.html` — 교수진 (11명)
- `clinic.html` — 진료 분야 & 외래 진료시간
- `research.html` — 연구
- `education.html` — 교육
- `contact.html` — 오시는 길
- `assets/` — CSS / JS / 이미지

## 로컬 실행

```bash
python -m http.server 8771
```

브라우저에서 `http://localhost:8771` 접속.

## 배포

GitHub Pages + 커스텀 도메인 `cnuhpulmo.com` 사용.
- `CNAME` 파일에 도메인 명시
- Repository Settings → Pages → Source: `main` branch, root
- DNS는 GitHub Pages IP로 A 레코드 + apex 도메인용 AAAA, www 서브도메인은 CNAME으로 `universetimer.github.io`

## 라이선스

내부 사용 목적. 콘텐츠 저작권은 충남대학교병원에 있습니다.
