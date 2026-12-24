// 히어로에 그릴 그림들. 1000 × 800 칸에 그리며, 밝기는 빨강에, 노란 부분은 초록에 적는다
const PICTURES = (() => {
    const WHITE = 'rgb(255,0,0)', YELLOW = 'rgb(255,255,0)', EMPTY = 'rgb(20,0,0)';

    const fill = (g, color, path, rule) => {
        g.fillStyle = color;
        g.fill(typeof path === 'string' ? new Path2D(path) : path, rule || 'nonzero');
    };
    const stroke = (g, color, width, path) => {
        g.strokeStyle = color;
        g.lineWidth = width;
        g.lineCap = g.lineJoin = 'round';
        g.stroke(new Path2D(path));
    };
    const box = (x, y, w, h, r) => {
        const path = new Path2D();
        path.roundRect(x, y, w, h, r);
        return path;
    };
    const dot = (x, y, r) => {
        const path = new Path2D();
        path.arc(x, y, r, 0, 7);
        return path;
    };

    // 심볼의 귀와 미소. 모든 그림에 붙어 한 식구로 보이게 한다
    const ears = (g, left, right, y) => [[left, 1], [right, -1]].forEach(([x, side]) => {
        g.save();
        g.translate(x, y);
        g.scale(side, 1);
        fill(g, WHITE, 'M-70 30C-99 -47 -93 -117 -79 -149C-73 -167 -53 -169 -37 -155C17 -109 55 -47 75 21Z');
        g.restore();
    });
    const smile = (g, x, y) => {
        g.save();
        g.translate(x, y);
        stroke(g, YELLOW, 24, 'M-108 -22C-60 -12 -32 2 -14 16Q0 26 14 16C32 2 60 -12 108 -22');
        g.restore();
    };
    const word = (g, text, size, x, y) => {
        g.fillStyle = YELLOW;
        g.font = `800 ${size}px Paperlogy, sans-serif`;
        g.textAlign = 'center';
        g.fillText(text, x, y);
    };

    // 온유소프트 심볼 (images/logo.svg 와 같은 모양)
    const logo = g => {
        g.translate(-10, -132);
        g.scale(1.5, 1.5);
        fill(g, WHITE, 'M122 253C179 253 222 297 222 357S179 461 122 461 22 417 22 357 65 253 122 253ZM122 299C93 299 75 322 75 357S93 413 122 413 171 392 171 357 151 299 122 299Z', 'evenodd');
        fill(g, WHITE, 'M250 259H299V283C312 264 334 253 362 253C409 253 437 283 437 337V456H386V346C386 315 372 299 346 299C319 299 303 317 303 350V456H250Z');
        fill(g, WHITE, 'M606 259H657V456H608V431C596 450 574 461 549 461C501 461 471 432 471 378V259H524V370C524 399 538 413 562 413C589 413 606 396 606 363Z');
        fill(g, WHITE, 'M234 243C222 206 224 166 230 146C233 135 243 134 251 141C277 165 297 199 308 234H258C246 234 240 236 234 243ZM375 230C387 197 411 162 437 141C446 134 455 138 455 150C459 190 453 230 440 263C424 243 402 232 375 230Z');
        stroke(g, YELLOW, 31, 'M211 487C262 503 292 526 316 546Q344 570 372 546C396 526 425 503 476 487');
    };

    // AI: 말풍선
    const talk = g => {
        ears(g, 275, 725, 176);
        fill(g, WHITE, 'M170 176H830Q940 176 940 286V546Q940 656 830 656H470L286 792V656H170Q60 656 60 546V286Q60 176 170 176Z');
        fill(g, EMPTY, box(124, 240, 752, 352, 56));
        word(g, 'AI', 250, 500, 466);
        smile(g, 500, 530);
    };

    // 업무 시스템: 화면 속 차트
    const screen = g => {
        ears(g, 255, 745, 176);
        fill(g, WHITE, box(30, 170, 940, 600, 54));
        fill(g, EMPTY, box(92, 290, 816, 418, 16));
        [110, 166, 222].forEach(x => fill(g, EMPTY, dot(x, 232, 17)));
        [120, 200, 160, 320].forEach((h, i) => fill(g, i === 3 ? YELLOW : WHITE, box(160 + i * 180, 668 - h, 130, h, 0)));
    };

    // 모바일 앱: 휴대폰
    const phone = g => {
        g.translate(500, 430);
        g.rotate(-0.12);
        g.translate(-500, -430);
        ears(g, 385, 615, 176);
        fill(g, WHITE, box(270, 168, 460, 630, 86));
        fill(g, EMPTY, box(318, 222, 364, 522, 44));
        [425, 575].forEach(x => fill(g, WHITE, dot(x, 420, 34)));
        smile(g, 500, 560);
    };

    // 통신: 유심
    const sim = g => {
        fill(g, WHITE, 'M250 40H610L800 230V700Q800 760 740 760H260Q200 760 200 700V90Q200 40 250 40Z');
        fill(g, YELLOW, box(330, 330, 340, 300, 48));
        stroke(g, EMPTY, 22, 'M330 430H670M330 530H670M443 330V630M557 330V630');
    };

    // 신용평가: 등급이 적힌 보고서
    const report = g => {
        fill(g, WHITE, box(190, 30, 620, 740, 34));
        fill(g, EMPTY, box(250, 90, 500, 620, 14));
        word(g, 'A', 400, 500, 460);
        fill(g, WHITE, box(320, 530, 360, 44, 0));
        fill(g, WHITE, box(320, 612, 240, 44, 0));
    };

    // 궁금한 것: 물음표
    const question = g => {
        stroke(g, WHITE, 132, 'M318 262C318 132 408 72 512 72C632 72 712 146 712 254C712 392 512 398 512 548');
        fill(g, YELLOW, dot(512, 716, 78));
    };

    return { talk, screen, phone, logo, sim, report, question };
})();

document.addEventListener('DOMContentLoaded', () => {
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    const motions = [];
    let paused = false;

    setupMenu();
    setupPictures();
    setupLayers();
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

    // 글자를 0과 1의 배열로 바꾼다
    function toBits(text) {
        return [...new TextEncoder().encode(text)]
            .flatMap(byte => [...byte.toString(2).padStart(8, '0')].map(Number));
    }

    // 화면에 보일 때만 매 프레임 draw(지난 시간)를 부른다. 멈추면 settle로 완성된 모습을 남긴다
    function animate(target, draw, settle = () => {}) {
        let visible = false, last = 0, id = 0;
        const tick = now => {
            draw(Math.min((now - last) / 1000, 0.05));
            last = now;
            id = requestAnimationFrame(tick);
        };
        const update = () => {
            cancelAnimationFrame(id);
            if (paused || calm.matches) settle();
            if (!visible || paused || calm.matches) return;
            last = performance.now();
            id = requestAnimationFrame(tick);
        };
        new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            update();
        }).observe(target);
        calm.addEventListener('change', update);
        motions.push(update);
    }

    // 비트를 가로로 늘어놓는다. 이어진 0은 한 덩어리로 묶고 1은 비워 둔다
    function drawBits(ctx, bits, { width, height, size, moved, level = 1 }) {
        const from = Math.floor(moved / size), rest = moved - from * size;
        const tall = height * level;
        let start = null;
        for (let c = 0; ; c++) {
            const x = c * size - rest;
            const zero = x < width && !bits[(c + from) % bits.length];
            if (zero && start === null) start = x;
            if (!zero && start !== null) {
                ctx.fillRect(start, (height - tall) / 2, x - start, tall);
                start = null;
            }
            if (x >= width) break;
        }
    }

    // 캔버스 크기를 화면 배율에 맞춘다
    function fit(canvas, ctx) {
        const ratio = Math.min(devicePixelRatio || 1, 2);
        const width = canvas.clientWidth, height = canvas.clientHeight;
        canvas.width = width * ratio;
        canvas.height = height * ratio;
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        return [width, height];
    }

    // 보이지 않는 작은 캔버스에 그린 뒤 픽셀 값을 돌려준다
    function paint(cols, rows, draw) {
        const board = document.createElement('canvas');
        board.width = cols;
        board.height = rows;
        const g = board.getContext('2d', { willReadFrequently: true });
        draw(g);
        return g.getImageData(0, 0, cols, rows).data;
    }

    function setupPictures() {
        const hero = document.querySelector('.hero');
        if (!hero) return;

        const wide = matchMedia('(min-width: 769px)');
        const side = el => parseFloat(getComputedStyle(el).paddingLeft);

        bitPicture(hero, {
            pictures: [PICTURES.talk, PICTURES.screen, PICTURES.phone, PICTURES.logo],
            block: '#ffffff',
            accent: '--yellow',
            line: ['255,255,255', 0.28],
            place(width, height) {
                if (!wide.matches) return { scale: Math.min(width * 0.86, height * 1.12) / 1000 };
                const content = hero.clientWidth - side(hero) * 2;
                const scale = Math.min(content * 0.47 / 1000, height * 0.8 / 800);
                return { scale, left: width - side(hero) - scale * 1000 };
            }
        });

        const years = document.querySelector('.years');
        bitPicture(years, {
            pictures: [PICTURES.question],
            block: '#1A1230',
            accent: '--violet',
            line: ['224,168,0', 0.7],
            place(width, height) {
                const scale = height * 0.82 / 800;
                return wide.matches ? { scale, left: width - side(years) - scale * 860 } : { scale };
            }
        });

        // 대표 실적 카드의 작은 그림
        const [telecom, credit] = document.querySelectorAll('.cases article');
        const card = (width, height) => ({ scale: height * 0.8 / 800, left: width - height * 1.02 });
        bitPicture(telecom, { pictures: [PICTURES.sim], block: '#ffffff', accent: '--yellow', line: ['255,255,255', 0.24], place: card, cell: 4, fade: true });
        bitPicture(credit, { pictures: [PICTURES.report], block: '#5F4DA0', accent: '--ink', line: ['95,77,160', 0.3], place: card, cell: 4, fade: true });

        // 이 버튼은 페이지의 모든 움직임을 함께 멈춘다
        const button = document.querySelector('.motion-btn');
        button.addEventListener('click', () => {
            paused = !paused;
            document.documentElement.classList.toggle('still', paused);
            button.textContent = paused ? '다시 움직이기' : '움직임 멈추기';
            motions.forEach(update => update());
        });
    }

    // 프로젝트 이름의 비트가 흐르는 줄을 쌓아 그림을 그린다. 0은 두꺼운 블록, 1은 얇은 선.
    // 그림의 밝기가 블록의 두께가 된다. 그림이 여러 장이면 차례로 바뀐다.
    function bitPicture(area, { pictures, block, accent, line: [line, depth], place, cell = 6, fade = false }) {
        const canvas = area.querySelector('canvas');
        const ctx = canvas.getContext('2d');
        const names = [...document.querySelectorAll('.job')].map(el => toBits(el.textContent));
        const accentColor = getComputedStyle(document.documentElement).getPropertyValue(accent).trim();
        const HOLD = 2.8, SWITCH = 1.1, REACH = 130;
        const pointer = { x: 0, y: 0, power: 0, target: 0 };

        let width, height, row, bit, cols, rows, haze, blank, masks;
        let clock = calm.matches ? SWITCH : 0;
        let flow = 30; // 줄마다 어긋난 채로 시작한다

        const setup = () => {
            [width, height] = fit(canvas, ctx);
            const wide = matchMedia('(min-width: 769px)').matches;
            row = wide ? cell : 3.5;
            bit = wide ? cell : 4;
            cols = Math.ceil(width / bit) + 2;
            rows = Math.floor(height / row);

            const { scale, left = (width - scale * 1000) / 2 } = place(width, height);
            const top = (height - scale * 800) / 2;
            blank = new Uint8ClampedArray(cols * rows * 4);
            masks = pictures.map(picture => paint(cols, rows, g => {
                g.setTransform(scale / bit, 0, 0, scale / row, left / bit, top / row);
                picture(g);
            }));

            // 바탕의 잔잔한 줄은 글이 있는 쪽(왼쪽, 좁은 화면에서는 위)으로 갈수록 옅어진다
            haze = wide || fade ? ctx.createLinearGradient(0, 0, width * 0.45, 0) : ctx.createLinearGradient(0, 0, 0, height * 0.3);
            haze.addColorStop(0, `rgba(${line},0)`);
            haze.addColorStop(1, `rgba(${line},${depth})`);
        };

        const draw = step => {
            flow += step;
            clock += step;
            pointer.power += (pointer.target - pointer.power) * Math.min(step * 6, 1);

            // 빈 화면에서 첫 그림이 떠오르고, 그 뒤로 차례로 바뀐다
            const time = Math.max(clock - SWITCH, 0);
            const turn = Math.floor(time / (HOLD + SWITCH)) % masks.length;
            const opening = clock < SWITCH;
            const before = opening ? blank : masks[turn];
            const after = opening ? masks[0] : masks[(turn + 1) % masks.length];
            const changing = opening || masks.length > 1;
            const progress = opening ? clock / SWITCH : Math.max((time % (HOLD + SWITCH) - HOLD) / SWITCH, 0);

            const plain = new Path2D(), lit = new Path2D(), idle = new Path2D();
            for (let r = 0; r < rows; r++) {
                const y = (r + 0.5) * row;
                const bits = names[r % names.length];
                const moved = flow * (18 + (r * 37 % 11) * 3);
                const from = Math.floor(moved / bit), rest = moved - from * bit;

                // 줄마다 바뀌는 때가 다르고, 바뀌는 동안 좌우로 미끄러진다
                const p = changing ? Math.min(Math.max(progress * 1.8 - (r * 29 % 17) / 17 * 0.8, 0), 1) : 0;
                const slide = Math.round(Math.sin(p * Math.PI) * (r % 2 ? 16 : -16));

                for (let c = 0; c < cols; c++) {
                    const x = c * bit - rest;
                    const one = bits[(c + from) % bits.length];
                    const at = c + slide;
                    let light = 0, gold = false;
                    if (at >= 0 && at < cols) {
                        const i = (r * cols + at) * 4;
                        light = (before[i] * (1 - p) + after[i] * p) / 255;
                        gold = (p < 0.5 ? before : after)[i + 1] > 120;
                    }

                    // 마우스가 지나는 자리는 블록이 굵어지고, 그림 위에서는 강조색으로 켜진다
                    if (pointer.power > 0.01) {
                        const near = 1 - Math.hypot(x - pointer.x, y - pointer.y) / REACH;
                        if (near > 0) {
                            if (light > 0.12) gold = gold || near * pointer.power > 0.25;
                            else light = near * pointer.power * 0.8;
                        }
                    }

                    if (light > 0.12) {
                        const h = Math.max((one ? 0.45 : 1) * light * (row - 1), 0.8);
                        (gold ? lit : plain).rect(x, y - h / 2, bit + 0.3, h);
                    } else {
                        const h = one ? 0.9 : 1.8;
                        idle.rect(x, y - h / 2, bit + 0.3, h);
                    }
                }
            }

            ctx.clearRect(0, 0, width, height);
            ctx.fillStyle = haze;
            ctx.fill(idle);
            ctx.fillStyle = block;
            ctx.fill(plain);
            ctx.fillStyle = accentColor;
            ctx.fill(lit);
        };

        const start = () => {
            setup();
            draw(0);
        };
        start();
        document.fonts.load('800 40px Paperlogy', 'AI').then(start);
        new ResizeObserver(start).observe(canvas);
        animate(canvas, draw, () => {
            // 떠오르거나 바뀌던 중이면 다음 그림이 다 그려진 때로 옮긴다
            const time = clock - SWITCH, late = time % (HOLD + SWITCH) - HOLD;
            if (time < 0) clock = SWITCH;
            else if (late > 0) clock += SWITCH - late;
            draw(0);
        });

        if (matchMedia('(hover: hover)').matches) {
            area.addEventListener('pointermove', e => {
                const box = canvas.getBoundingClientRect();
                pointer.x = e.clientX - box.left;
                pointer.y = e.clientY - box.top;
                pointer.target = 1;
            });
            area.addEventListener('pointerleave', () => { pointer.target = 0; });
        }
    }

    // 기술 층의 오른쪽 끝에 그 층의 기술 이름을 비트로 흘린다. 깊은 층일수록 촘촘하다
    function setupLayers() {
        document.querySelectorAll('.layers li').forEach((layer, i) => {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            const bits = toBits(layer.querySelector('p').textContent + ' ');
            const size = [18, 13, 9, 6, 4][i];
            let width, height, moved = 0;
            canvas.setAttribute('aria-hidden', 'true');
            layer.append(canvas);

            const draw = step => {
                moved += step * (10 + i * 5);
                ctx.clearRect(0, 0, width, height);
                ctx.fillStyle = getComputedStyle(canvas).color;
                drawBits(ctx, bits, { width, height, size, moved });
            };
            new ResizeObserver(() => {
                [width, height] = fit(canvas, ctx);
                draw(0);
            }).observe(canvas);
            animate(canvas, draw);
        });
    }

    // 문의: 메일 주소의 비트가 낮게 흐르다가, 적는 글이 그대로 비트가 되어 커진다
    function setupContact() {
        const canvas = document.querySelector('.contact-line');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const body = document.querySelector('.contact-body');
        const form = document.querySelector('.brief');
        const fields = [...form.querySelectorAll('input')];
        const note = form.querySelector('.brief-note');
        const address = 'support@onu-soft.com';
        const yellow = getComputedStyle(document.documentElement).getPropertyValue('--yellow').trim();
        const LOW = 0.34;
        let bits = toBits(address + ' ');
        let width, height, moved = 0, level = LOW, target = LOW;

        const draw = step => {
            moved += step * (60 + 140 * level);
            level += (target - level) * Math.min(step * 7, 1);
            ctx.clearRect(0, 0, width, height);
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, height / 2 - 1.5, width, 3);
            ctx.fillStyle = yellow;
            drawBits(ctx, bits, { width, height, size: width < 700 ? 9 : 16, moved, level });
        };
        new ResizeObserver(() => {
            [width, height] = fit(canvas, ctx);
            draw(0);
        }).observe(canvas);
        animate(canvas, draw);

        const rest = () => { target = body.contains(document.activeElement) ? 1 : LOW; };
        body.addEventListener('pointerover', e => { if (e.target.closest('a, button, input')) target = 1; });
        body.addEventListener('pointerout', rest);
        body.addEventListener('focusin', () => { target = 1; });
        body.addEventListener('focusout', () => setTimeout(rest));

        form.addEventListener('input', () => {
            const typed = fields.map(field => field.value.trim()).filter(Boolean).join(' ');
            bits = toBits((typed || address) + ' ');
        });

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
