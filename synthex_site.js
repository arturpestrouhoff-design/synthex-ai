// Synthex AI - 0xTeam Core Engine
(function() {
    // Стилизуем по красоте: темный cyberpunk + Android 17 / Material You
    const style = document.createElement('style');
    style.innerHTML = `
        * { box-sizing: border-box; }
        body {
            margin: 0;
            background-color: #0b0f19;
            color: #e2e8f0;
            font-family: system-ui, -apple-system, sans-serif;
            display: flex;
            flex-direction: column;
            height: 100vh;
            overflow: hidden;
        }
        header {
            background: #111827;
            border-bottom: 1px solid #1f2937;
            padding: 16px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        h1 {
            margin: 0;
            font-size: 1.2rem;
            color: #38bdf8;
            font-weight: 700;
            letter-spacing: 0.05em;
        }
        .badge {
            background: rgba(56, 189, 248, 0.1);
            color: #38bdf8;
            padding: 4px 10px;
            border-radius: 8px;
            font-size: 0.75rem;
            border: 1px solid rgba(56, 189, 248, 0.3);
        }
        .chat-box {
            flex: 1;
            overflow-y: auto;
            padding: 16px;
            display: flex;
            flex-direction: column;
            gap: 12px;
        }
        .msg {
            background: #1e293b;
            border: 1px solid #334155;
            padding: 12px 16px;
            border-radius: 12px;
            max-width: 85%;
            line-height: 1.5;
            word-break: break-word;
        }
        .msg.system {
            border-color: #38bdf8;
            background: rgba(56, 189, 248, 0.05);
        }
        .controls {
            padding: 16px;
            background: #111827;
            border-top: 1px solid #1f2937;
            display: flex;
            gap: 8px;
        }
        input {
            flex: 1;
            background: #0f172a;
            border: 1px solid #334155;
            padding: 12px 16px;
            border-radius: 10px;
            color: #fff;
            font-size: 1rem;
            outline: none;
        }
        input:focus {
            border-color: #38bdf8;
        }
        button {
            background: #38bdf8;
            color: #0b0f19;
            border: none;
            padding: 0 20px;
            border-radius: 10px;
            font-weight: 700;
            cursor: pointer;
        }
        button:active {
            transform: scale(0.96);
        }
    `;
    document.head.appendChild(style);

    // Лепим разметку в корень страницы
    document.body.innerHTML = `
        <header>
            <h1>SYNTHEX AI // 0xTEAM</h1>
            <span class="badge">Termux Node</span>
        </header>
        <div class="chat-box" id="chatStream">
            <div class="msg system">
                <strong>Движок запущен!</strong> 0xTeam на связи. Все системы в норме, ждем команды для Termux и локального хранилища.
            </div>
        </div>
        <div class="controls">
            <input type="text" id="msgInput" placeholder="Пиши запрос сюда..." />
            <button id="sendBtn">Пуск</button>
        </div>
    `;

    // Оживляем кнопки и ввод
    const stream = document.getElementById('chatStream');
    const input = document.getElementById('msgInput');
    const btn = document.getElementById('sendBtn');

    function sendMessage() {
        const text = input.value.trim();
        if (!text) return;

        // Кидаем сообщение юзера
        const userDiv = document.createElement('div');
        userDiv.className = 'msg';
        userDiv.style.alignSelf = 'flex-end';
        userDiv.style.background = '#0284c7';
        userDiv.textContent = text;
        stream.appendChild(userDiv);

        input.value = '';
        stream.scrollTop = stream.scrollHeight;

        // Ответ-заглушка от нашей системы
        setTimeout(() => {
            const aiDiv = document.createElement('div');
            aiDiv.className = 'msg system';
            aiDiv.textContent = `[0xTeam Ответ]: принял запрос "${text}". Связка с локальным хранилищем в разработке!`;
            stream.appendChild(aiDiv);
            stream.scrollTop = stream.scrollHeight;
        }, 400);
    }

    btn.addEventListener('click', sendMessage);
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });
})();
// Synthex AI - 0xTeam Core Engine
(function() {
    // Стилизуем по красоте: темный cyberpunk + Android 17 / Material You
    const style = document.createElement('style');
    style.innerHTML = `
        * { box-sizing: border-box; }
        body {
            margin: 0;
            background-color: #0b0f19;
            color: #e2e8f0;
            font-family: system-ui, -apple-system, sans-serif;
            display: flex;
            flex-direction: column;
            height: 100vh;
            overflow: hidden;
        }
        header {
            background: #111827;
            border-bottom: 1px solid #1f2937;
            padding: 16px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        h1 {
            margin: 0;
            font-size: 1.2rem;
            color: #38bdf8;
            font-weight: 700;
            letter-spacing: 0.05em;
        }
        .badge {
            background: rgba(56, 189, 248, 0.1);
            color: #38bdf8;
            padding: 4px 10px;
            border-radius: 8px;
            font-size: 0.75rem;
            border: 1px solid rgba(56, 189, 248, 0.3);
        }
        .chat-box {
            flex: 1;
            overflow-y: auto;
            padding: 16px;
            display: flex;
            flex-direction: column;
            gap: 12px;
        }
        .msg {
            background: #1e293b;
            border: 1px solid #334155;
            padding: 12px 16px;
            border-radius: 12px;
            max-width: 85%;
            line-height: 1.5;
            word-break: break-word;
        }
        .msg.system {
            border-color: #38bdf8;
            background: rgba(56, 189, 248, 0.05);
        }
        .controls {
            padding: 16px;
            background: #111827;
            border-top: 1px solid #1f2937;
            display: flex;
            gap: 8px;
        }
        input {
            flex: 1;
            background: #0f172a;
            border: 1px solid #334155;
            padding: 12px 16px;
            border-radius: 10px;
            color: #fff;
            font-size: 1rem;
            outline: none;
        }
        input:focus {
            border-color: #38bdf8;
        }
        button {
            background: #38bdf8;
            color: #0b0f19;
            border: none;
            padding: 0 20px;
            border-radius: 10px;
            font-weight: 700;
            cursor: pointer;
        }
        button:active {
            transform: scale(0.96);
        }
    `;
    document.head.appendChild(style);

    // Лепим разметку в корень страницы
    document.body.innerHTML = `
        <header>
            <h1>SYNTHEX AI // 0xTEAM</h1>
            <span class="badge">Termux Node</span>
        </header>
        <div class="chat-box" id="chatStream">
            <div class="msg system">
                <strong>Движок запущен!</strong> 0xTeam на связи. Все системы в норме, ждем команды для Termux и локального хранилища.
            </div>
        </div>
        <div class="controls">
            <input type="text" id="msgInput" placeholder="Пиши запрос сюда..." />
            <button id="sendBtn">Пуск</button>
        </div>
    `;

    // Оживляем кнопки и ввод
    const stream = document.getElementById('chatStream');
    const input = document.getElementById('msgInput');
    const btn = document.getElementById('sendBtn');

    function sendMessage() {
        const text = input.value.trim();
        if (!text) return;

        // Кидаем сообщение юзера
        const userDiv = document.createElement('div');
        userDiv.className = 'msg';
        userDiv.style.alignSelf = 'flex-end';
        userDiv.style.background = '#0284c7';
        userDiv.textContent = text;
        stream.appendChild(userDiv);

        input.value = '';
        stream.scrollTop = stream.scrollHeight;

        // Ответ-заглушка от нашей системы
        setTimeout(() => {
            const aiDiv = document.createElement('div');
            aiDiv.className = 'msg system';
            aiDiv.textContent = `[0xTeam Ответ]: принял запрос "${text}". Связка с локальным хранилищем в разработке!`;
            stream.appendChild(aiDiv);
            stream.scrollTop = stream.scrollHeight;
        }, 400);
    }

    btn.addEventListener('click', sendMessage);
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });
})();
