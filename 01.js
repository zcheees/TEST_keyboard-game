// 建立一個音效合成器，不需要外部音效檔也能發聲
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

const playSound = (frequency) => {
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    oscillator.type = 'sine'; // 聲音類型
    oscillator.frequency.setValueAtTime(frequency, audioCtx.currentTime);
    
    gainNode.gain.setValueAtTime(0.5, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscillator.start();
    oscillator.stop(audioCtx.currentTime + 0.3);
};

// 對應按鍵的頻率 (低音到高音)
const keyMap = {
    'a': 261.63, // C4
    's': 293.66, // D4
    'd': 329.63, // E4
    'f': 349.23, // F4
    'g': 392.00  // G4
};

function handlePress(key) {
    const keyElement = document.querySelector(`.key[data-key="${key}"]`);
    const bgFlash = document.getElementById('bg-flash');

    if (keyElement) {
        // 播放合成音效
        playSound(keyMap[key]);

        // 啟動視覺效果
        keyElement.classList.add('active');
        
        // 背景閃爍
        const color = keyElement.style.getPropertyValue('--color');
        bgFlash.style.backgroundColor = color;
        bgFlash.style.opacity = '0.2';

        // 產生擴散波紋
        const ripple = document.createElement('div');
        ripple.className = 'ripple';
        ripple.style.setProperty('--color', color);
        keyElement.appendChild(ripple);
        
        // 移除多餘的波紋元素
        setTimeout(() => ripple.remove(), 400);
    }
}

function handleRelease(key) {
    const keyElement = document.querySelector(`.key[data-key="${key}"]`);
    const bgFlash = document.getElementById('bg-flash');

    if (keyElement) {
        keyElement.classList.remove('active');
        bgFlash.style.opacity = '0';
    }
}

// 鍵盤事件監聽
window.addEventListener('keydown', (e) => {
    if (e.repeat) return; // 防止長按重複觸發
    handlePress(e.key.toLowerCase());
});

window.addEventListener('keyup', (e) => {
    handleRelease(e.key.toLowerCase());
});

// 支援滑鼠/點擊觸發
document.querySelectorAll('.key').forEach(keyEl => {
    keyEl.addEventListener('mousedown', () => handlePress(keyEl.dataset.key));
    keyEl.addEventListener('mouseup', () => handleRelease(keyEl.dataset.key));
    keyEl.addEventListener('mouseleave', () => handleRelease(keyEl.dataset.key));
});