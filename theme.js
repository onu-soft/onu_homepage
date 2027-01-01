// 화면이 그려지기 전에 밝기를 정한다(head 에서 바로 부른다 — 늦으면 흰 화면이 번쩍인다).
// 고른 적이 없으면 기기 설정을 따르고, 기기 설정이 바뀌면 함께 바뀐다
(() => {
    const root = document.documentElement;
    const device = matchMedia('(prefers-color-scheme: dark)');
    let saved = null;
    try { saved = localStorage.getItem('theme'); } catch { /* 저장을 막은 브라우저 */ }

    const apply = () => {
        const dark = saved ? saved === 'dark' : device.matches;
        root.dataset.theme = dark ? 'dark' : 'light';
        document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#16161B' : '#F9F9FA');
        document.querySelectorAll('.theme-btn').forEach(button => button.setAttribute('aria-pressed', dark));
    };
    apply();
    device.addEventListener('change', apply);
    document.addEventListener('DOMContentLoaded', () => {
        apply();
        document.querySelectorAll('.theme-btn').forEach(button => button.addEventListener('click', () => {
            const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
            // 기기 설정과 같아지면 저장을 지워 다시 기기를 따르게 한다
            saved = next === (device.matches ? 'dark' : 'light') ? null : next;
            try { saved ? localStorage.setItem('theme', saved) : localStorage.removeItem('theme'); } catch { /* 이번 화면에만 적용 */ }
            apply();
        }));
    });
})();
