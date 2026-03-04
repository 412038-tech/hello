// 1. 多國語言字典
const i18n = {
    zh: {
        hello: "你好，世界",
        desc: "這是一個充滿溫暖的地方，很高興見到你。",
        theme: "切換為深色溫馨"
    },
    en: {
        hello: "Hello World",
        desc: "A place full of warmth. It's wonderful to meet you here.",
        theme: "Switch to Dark Coziness"
    },
    jp: {
        hello: "こんにちは、世界",
        desc: "温かさに満ちた場所です。ここでお会いできて嬉しいです。",
        theme: "ダークモードへ"
    }
};

let currentLang = 'zh';

// 2. 打字機動畫效果
function typeWriter(elementId, text, speed = 100) {
    let i = 0;
    const element = document.getElementById(elementId);
    element.innerHTML = "";
    function typing() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(typing, speed);
        }
    }
    typing();
}

// 3. 切換語言功能
function changeLang(lang) {
    currentLang = lang;
    typeWriter("greeting", i18n[lang].hello, 150);
    document.getElementById("description").innerText = i18n[lang].desc;
    document.getElementById("theme-btn").innerText = i18n[lang].theme;
}

// 4. 強大功能：自動更新時間與環境偵測
function updateStatus() {
    const now = new Date();
    document.getElementById("timestamp").innerText = `當前時間：${now.toLocaleTimeString()}`;
}

// 5. 主題切換 (功能強大的體現)
function toggleTheme() {
    const body = document.body;
    if (body.style.filter === "invert(0.9)") {
        body.style.filter = "invert(0)";
    } else {
        body.style.filter = "invert(0.9)";
    }
}

// 初始化
window.onload = () => {
    changeLang('zh');
    setInterval(updateStatus, 1000);
};