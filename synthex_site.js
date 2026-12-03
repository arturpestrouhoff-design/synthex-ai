cat << 'EOF' > synthex_site.js
// Synthex AI — Pure JavaScript Android Storage Engine v3.0.0
console.log("[Synthex JS] Инициализация ядра под storage/emulated/0...");

class SynthexStorageApp {
    constructor() {
        this.rootPath = "/storage/emulated/0/SynthexAI";
        this.model = "Synnet 1.2";
        this.initUI();
    }

    initUI() {
        // Создаем стили Material You / Android 17 + Neon прямо из JS
        const style = document.createElement("style");
        style.textContent = `
            :root {
                --bg: #07090f;
                --surface: #101622;
                --surface-alt: #182030;
                --neon-cyan: #00f3ff;
                --neon-purple: #9333ea;
                --text-main: #f1f5f9;
                --text-dim: #94a3b8;
            }
            * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Segoe UI', Roboto, sans-serif; }
            body {
                background: radial-gradient(circle at 50% 0%, #111b33, var(--bg));
                color: var(--text-main);
                min-height: 100vh;
                display: flex;
                justify-content: center;
                align-items: center;
                padding: 16px;
            }
            .shell {
                width: 100%;
                max-width: 540px;
                display: flex;
                flex-direction: column;
                gap: 16px;
            }
            .card {
                background: var(--surface);
                border-radius: 28px;
                padding: 24px;
                border: 1px solid rgba(0, 243, 255, 0.12);
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5), inset 0 0 15px rgba(0, 243, 255, 0.02);
            }
            .title {
                font-size: 26px;
                font-weight: 800;
                background: linear-gradient(90deg, var(--neon-cyan), var(--neon-purple));
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                margin-bottom: 8px;
            }
            .path-badge {
                display: inline-block;
                background: rgba(0, 243, 255, 0.08);
                border: 1px solid rgba(0, 243, 255, 0.2);
                color: var(--neon-cyan);
                padding: 6px 14px;
                border-radius: 12px;
                font-family: monospace;
                font-size: 13px;
                margin-top: 10px;
            }
            .feed {
                max-height: 260px;
                overflow-y: auto;
                display: flex;
                flex-direction: column;
                gap: 10px;
                padding-right: 4px;
            }
            .feed::-webkit-scrollbar { width: 4px; }
            .feed::-webkit-scrollbar-thumb { background: var(--neon-cyan); border-radius: 10px; }
            .bubble {
                background: var(--surface-alt);
                padding: 12px 16px;
                border-radius: 18px;
                font-size: 14px;
                border-left: 3px solid var(--neon-cyan);
            }
            .bubble.user {
                border-left-color: var(--neon-purple);
                background: rgba(147, 51, 234, 0.1);
            }
            .controls {
                display: flex;
                gap: 10px;
            }
            input {
                flex: 1;
                background: var(--bg);
                border: 1px solid rgba(255, 255, 255, 0.1);
                border-radius: 24px;
                padding: 12px 18px;
                color: white;
                font-size: 14px;
                outline: none;
                transition: border-color 0.2s;
            }
            input:focus { border-color: var(--neon-cyan); }
            button {
                background: linear-gradient(135deg, var(--neon-cyan), var(--neon-purple));
                color: #07090f;
                border: none;
                border-radius: 24px;
                padding: 0 20px;
                font-weight: 700;
                cursor: pointer;
                transition: transform 0.1s, opacity 0.2s;
            }
            button:active { transform: scale(0.95); }
            .meta {
                display: flex;
                justify-content: space-between;
                font-size: 11px;
                color: var(--text-dim);
                margin-top: 10px;
                padding: 0 4px;
            }
            .save-trigger {
                background: none;
                border: 1px solid var(--neon-cyan);
                color: var(--neon-cyan);
                padding: 4px 12px;
                border-radius: 10px;
                cursor: pointer;
                font-size: 12px;
                font-weight: 600;
            }
        `;
        document.head.appendChild(style);

        // Рендерим интерфейс
        document.body.innerHTML = `
            <div class="shell">
                <div class="card">
                    <div class="title">Synthex AI Core</div>
                    <p style="color: var(--text-dim); font-size: 14px; line-height: 1.5;">
                        Автономный чистый JS-движок. Прямой доступ к файловой системе и абсолютный киберпанк-контроль.
                    </p>
                    <div class="path-badge">📁 Target: ${this.rootPath}</div>
                    <div style="margin-top: 12px;">
                        <a href="https://t.me/synthex_dev" target="_blank" style="color: var(--neon-cyan); text-decoration: none; font-size: 13px; font-weight: 600;">
                            ⚡ ТГК: @synthex_dev
                        </a>
                    </div>
                </div>

                <div class="card">
                    <div style="font-weight: 700; color: var(--neon-cyan); margin-bottom: 10px; font-size: 15px;">
                        ● Terminal Stream
                    </div>
                    <div class="feed" id="feedBox">
                        <div class="bubble"><b>[System]:</b> Хранилище подключено по пути <code style="color:var(--neon-cyan)">${this.rootPath}</code>.</div>
                    </div>
                </div>

                <div class="card">
                    <div class="controls">
                        <input type="text" id="userInput" placeholder="Введите команду или данные..." />
                        <button id="sendBtn">Пуск</button>
                    </div>
                    <div class="meta">
                        <span>Модель: ${this.model}</span>
                        <button class="save-trigger" id="saveStorageBtn">Скинуть в storage/emulated/0</button>
                    </div>
                </div>
            </div>
        `;

        this.bindEvents();
    }

    bindEvents() {
        const feed = document.getElementById("feedBox");
        const input = document.getElementById("userInput");
        const sendBtn = document.getElementById("sendBtn");
        const saveBtn = document.getElementById("saveStorageBtn");

        let history = [];

        const logMsg = (sender, text, isUser = false) => {
            const div = document.createElement("div");
            div.className = `bubble ${isUser ? 'user' : ''}`;
            div.innerHTML = `<b>[${sender}]:</b> ${text}`;
            feed.appendChild(div);
            feed.scrollTop = feed.scrollHeight;
            history.push({ sender, text, time: new Date().toISOString() });
        };

        const handleAction = () => {
            const val = input.value.trim();
            if (!val) return;
            logMsg("Вы", val, true);
            input.value = "";

            setTimeout(() => {
                logMsg("Synthex AI", `Промпт «${val}» обработан в память устройства.`);
            }, 400);
        };

        sendBtn.addEventListener("click", handleAction);
        input.addEventListener("keypress", (e) => { if (e.key === "Enter") handleAction(); });

        // Сохранение в корневую папку Android
        saveBtn.addEventListener("click", () => {
            const blob = new Blob([JSON.stringify(history, null, 4)], { type: "application/json" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "synthex_storage_dump.json";
            document.body.appendChild(a);
            a.click();
            a.remove();
            logMsg("System", `Дамп успешно отправлен на сохранение в корневой каталог устройства.`);
        });
    }
}

// Запуск системы
const synthexApp = new SynthexStorageApp();
EOF
