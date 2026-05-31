// 간단한 클라이언트 사이드 비밀번호 게이트
// ⚠️ 보안 경고: 이 방식은 진짜 보안이 아닙니다. 소스코드를 볼 수 있으면 우회 가능합니다.
// 개인정보·환자정보는 절대 올리지 마세요. 호흡기 식구들 사이의 가벼운 보호용입니다.
//
// 비밀번호 변경 방법:
//   1. 새 비밀번호의 SHA-256 해시를 계산 (예: https://emn178.github.io/online-tools/sha256.html)
//   2. 아래 PASSWORD_HASH 값을 새 해시로 교체
//   3. git push
//
// 기본 비밀번호: 0607

(function () {
  const PASSWORD_HASH = 'b9ef9176f8e4ea146bf0b3ee9258b274a67dd21a3cea7d22b9de41841f0c3eed';
  const STORAGE_KEY = 'cnuhpulmo_auth';
  const STORAGE_VALUE = PASSWORD_HASH; // 같은 비번 사용중에만 인증 유지

  function sha256(text) {
    const enc = new TextEncoder().encode(text);
    return crypto.subtle.digest('SHA-256', enc).then((buf) => {
      return Array.from(new Uint8Array(buf))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    });
  }

  function isAuthed() {
    try {
      return sessionStorage.getItem(STORAGE_KEY) === STORAGE_VALUE;
    } catch {
      return false;
    }
  }

  function buildGate() {
    const gate = document.createElement('div');
    gate.id = 'auth-gate';
    gate.innerHTML = `
      <div class="gate-card">
        <div class="gate-card__mark" aria-hidden="true">호흡</div>
        <h2>식구들 전용 공간</h2>
        <p>비밀번호를 입력해 주세요.</p>
        <form id="auth-form" autocomplete="off">
          <input type="password" id="auth-input" placeholder="비밀번호" autofocus required />
          <button type="submit">들어가기</button>
          <div class="err" id="auth-err" role="alert" aria-live="polite"></div>
        </form>
      </div>
    `;
    return gate;
  }

  function unlock() {
    document.body.classList.remove('is-locked');
    const gate = document.getElementById('auth-gate');
    if (gate) gate.classList.add('is-hidden');
  }

  function init() {
    document.body.classList.add('is-locked');

    if (isAuthed()) {
      unlock();
      return;
    }

    const gate = buildGate();
    document.body.appendChild(gate);

    const form = document.getElementById('auth-form');
    const input = document.getElementById('auth-input');
    const err = document.getElementById('auth-err');

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      err.textContent = '';
      const pwd = (input.value || '').trim();
      if (!pwd) return;
      try {
        const h = await sha256(pwd);
        if (h === PASSWORD_HASH) {
          sessionStorage.setItem(STORAGE_KEY, STORAGE_VALUE);
          unlock();
        } else {
          err.textContent = '비밀번호가 맞지 않아요.';
          input.value = '';
          input.focus();
        }
      } catch {
        err.textContent = '브라우저가 지원하지 않습니다.';
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
