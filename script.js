document.addEventListener('DOMContentLoaded', () => {
    setupMenu();
    setupScene();
    setupHeader();
    setupRecord();
    setupContact();

    // 모바일 메뉴 열고 닫기
    function setupMenu() {
        const button = document.querySelector('.menu-btn');
        const nav = document.getElementById('nav');
        if (!button || !nav) return;

        const toggle = open => {
            nav.classList.toggle('active', open);
            button.setAttribute('aria-expanded', open);
            document.body.style.overflow = open ? 'hidden' : '';
            document.querySelectorAll('main, footer').forEach(el => { el.inert = open; });
        };

        button.addEventListener('click', () => toggle(!nav.classList.contains('active')));
        nav.addEventListener('click', e => { if (e.target.closest('a')) toggle(false); });
        document.addEventListener('keydown', e => { if (e.key === 'Escape') toggle(false); });
        matchMedia('(min-width: 769px)').addEventListener('change', () => toggle(false));
    }

    // 첫 화면의 분야 이름을 가리키면 그림에서 그 부분만 밝게 남는다
    function setupScene() {
        const city = document.querySelector('.city-wide');
        document.querySelectorAll('.road a[data-for]').forEach(link => {
            const part = city.querySelector(`[data-part="${link.dataset.for}"]`);
            const light = on => { city.classList.toggle('picked', on); part.classList.toggle('on', on); };
            link.addEventListener('pointerenter', () => light(true));
            link.addEventListener('pointerleave', () => light(false));
            link.addEventListener('focus', () => light(true));
            link.addEventListener('blur', () => light(false));
        });
    }

    // 머리글은 보라색 첫 구역 위에 있는 동안 같은 색을 쓴다
    function setupHeader() {
        const top = document.querySelector('.hero, .lead.night');
        if (!top) return;
        new IntersectionObserver(([entry]) => document.body.classList.toggle('at-top', entry.isIntersecting),
            { rootMargin: '-64px 0px 0px' }).observe(top);
    }

    // 일정표의 칸을 누르면 접혀 있던 상세 실적을 열고 그 줄로 간다
    function setupRecord() {
        const more = document.querySelector('.more');
        if (!more) return;
        const open = () => {
            const row = /^#w\d+$/.test(location.hash) && document.querySelector(location.hash);
            if (row) { more.open = true; row.scrollIntoView({ block: 'center' }); }
        };
        document.querySelectorAll('.chart a').forEach(link => link.addEventListener('click', () => { more.open = true; }));
        addEventListener('hashchange', open);
        open();
    }

    function setupContact() {
        const form = document.querySelector('.brief');
        if (!form) return;
        const fields = [...form.querySelectorAll('input')];
        const note = form.querySelector('.brief-note');
        const address = 'support@onu-soft.com';

        // 적은 내용을 메일로 옮긴다. 이 페이지는 아무것도 저장하거나 전송하지 않는다
        const text = () => fields.map(field => `${field.name}: ${field.value.trim() || '-'}`).join('\r\n');
        form.addEventListener('submit', e => {
            e.preventDefault();
            const subject = encodeURIComponent(`[프로젝트 문의] ${fields[0].value.trim().slice(0, 40)}`);
            const content = encodeURIComponent(text());
            if (e.submitter?.value === 'gmail') {
                window.open(`https://mail.google.com/mail/?view=cm&to=${address}&su=${subject}&body=${content}`, '_blank', 'noopener');
            } else {
                location.href = `mailto:${address}?subject=${subject}&body=${content}`;
            }
            note.textContent = '메일 창이 열리지 않으면 Gmail로 작성 또는 내용 복사를 이용해 주세요.';
        });
        form.querySelector('.link-btn[type="button"]').addEventListener('click', async () => {
            if (!form.reportValidity()) return;
            try {
                await navigator.clipboard.writeText(text());
                note.textContent = `복사했습니다. ${address}으로 보내 주세요.`;
            } catch {
                note.textContent = `복사하지 못했습니다. ${address}으로 직접 보내 주세요.`;
            }
        });
    }
});
