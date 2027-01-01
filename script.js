document.addEventListener('DOMContentLoaded', () => {
    setupMenu();
    setupLine();
    setupMask();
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

    // 첫 화면의 분야 이름을 가리키면 선 그림의 그 부분이 짙어진다
    function setupLine() {
        document.querySelectorAll('.hero-line a[data-for]').forEach(link => {
            const part = document.querySelector(`.line [data-part="${link.dataset.for}"]`);
            const light = on => part.classList.toggle('on', on);
            link.addEventListener('pointerenter', () => light(true));
            link.addEventListener('pointerleave', () => light(false));
            link.addEventListener('focus', () => light(true));
            link.addEventListener('blur', () => light(false));
        });
    }

    // 예시 서류의 개인정보를 가리고 되돌린다
    function setupMask() {
        const button = document.querySelector('.mask-btn');
        if (!button) return;
        button.addEventListener('click', () => {
            const on = document.querySelector('.paper-demo').classList.toggle('masked');
            button.setAttribute('aria-pressed', on);
        });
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
            note.textContent = '메일 창이 안 뜨면 Gmail로 쓰기나 내용 복사를 눌러 주세요.';
        });
        form.querySelector('.link-btn[type="button"]').addEventListener('click', async () => {
            if (!form.reportValidity()) return;
            try {
                await navigator.clipboard.writeText(text());
                note.textContent = `복사했습니다. ${address}으로 보내 주세요.`;
            } catch {
                note.textContent = `복사하지 못했습니다. ${address}으로 바로 보내 주세요.`;
            }
        });
    }
});
