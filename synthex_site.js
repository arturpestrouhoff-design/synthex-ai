// Synthex AI - 0xTeam Landing Page
(function() {
    const style = document.createElement('style');
    style.innerHTML = `
        * { box-sizing: border-box; }
        body {
            margin: 0;
            background-color: #0b0f19;
            color: #e2e8f0;
            font-family: system-ui, -apple-system, sans-serif;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            padding: 16px;
        }
        .card {
            background: #111827;
            border: 1px solid #1f2937;
            padding: 24px;
            border-radius: 16px;
            max-width: 420px;
            width: 100%;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
            text-align: center;
        }
        h1 {
            margin: 0 0 12px 0;
            font-size: 1.5rem;
            color: #38bdf8;
            font-weight: 700;
            letter-spacing: 0.05em;
        }
        .desc {
            font-size: 0.95rem;
            line-height: 1.6;
            color: #94a3b8;
            margin-bottom: 20px;
        }
        .future-box {
            background: rgba(56, 189, 248, 0.05);
            border: 1px dashed rgba(56, 189, 248, 0.3);
            padding: 12px;
            border-radius: 10px;
            font-size: 0.85rem;
            color: #38bdf8;
            margin-bottom: 24px;
        }
        .btn-tg {
            display: inline-block;
            background: #38bdf8;
            color: #0b0f19;
            text-decoration: none;
            padding: 12px 24px;
            border-radius: 10px;
            font-weight: 700;
            font-size: 0.95rem;
            transition: opacity 0.2s;
            width: 100%;
        }
        .btn-tg:active {
            opacity: 0.8;
        }
    `;
    document.head.appendChild(style);

    document.body.innerHTML = `
        <div class="card">
            <h1>SYNTHEX AI // 0xTEAM</h1>
            <div class="desc">
                Официальный хаб нашей команды. Разрабатываем софт, пилим свои фичи под Termux и идем своим путем без сторонних облачных API.
            </div>
            <div class="future-box">
                В будущем тут будут файлы нашей Synthex AI - 0xTeam
            </div>
            <a href="https://t.me/synthex_dev" target="_blank" class="btn-tg">Наш ТГК канал</a>
        </div>
    `;
})();
