/* --- KHỞI TẠO CÁC BIẾN ELEMENT --- */
const btnStart = document.getElementById('btn-start');
const modal = document.getElementById('confirm-modal');
const btnYes = document.getElementById('btn-yes');
const btnNo = document.getElementById('btn-no');
const mainUI = document.getElementById('main-ui');
const chargingUI = document.getElementById('charging-ui');
const fillRect = document.getElementById('fill-rect');
const pcScene = document.getElementById('pc-scene');
const chatBox = document.getElementById('chat-box');
const retryBtn = document.getElementById('retry-btn');
const horrorScreen = document.getElementById('horror-screen');
const errorField = document.getElementById('error-field');
const horrorStatus = document.getElementById('horror-status');
const apologyPage = document.getElementById('apology-page');
const apologyMessages = document.getElementById('apology-messages');
const finalGift = document.getElementById('final-gift');

// Biến cho phần Dạ/Không
const finalChoice = document.getElementById('final-choice');
const btnDa = document.getElementById('btn-da');
const btnKhong = document.getElementById('btn-khong');

/* --- BIẾN NHẠC --- */
const musicPhone = document.getElementById('music-phone');
const musicApology = document.getElementById('music-apology');

function stopAllMusic() {
    [musicPhone, musicApology].forEach(m => {
        if (m) {
            m.pause();
            m.currentTime = 0;
        }
    });
}

/* --- NỘI DUNG CUỘC HỘI THOẠI MESSENGER --- */
const conversation = [
    { sender: 'bnq', text: 'anh', delay: 1000 },
    { sender: 'bnq', text: 'em nghĩ là mình cần có chuyện phải nói với anh', delay: 1100 },
    { sender: 'me', text: 'em nói đi anh nghe', delay: 1500 },
    { sender: 'bnq', text: 'tụi mình nên kết thúc ở đây thôi', delay: 1400 },
    { sender: 'me', text: 'nhưng mà em phải cho anh biết là...', delay: 1300 },
    { sender: 'bnq', text: 'không cần phải nói thêm điều gì nữa gì đâu', delay: 1000 },
    { sender: 'bnq', text: 'mình chia tay đi', delay: 1400 }
];

/* --- NỘI DUNG XIN LỖI --- */
const apologyLines = [
    "Gửi công chúa nhỏ của tớ",
    "Những dòng tin nhắn vừa rồi Như thấy...",
    "Chính là nỗi sợ lớn nhất luôn ám ảnh tớ mỗi đêm",
    "Tớ sợ một ngày nào đó đôi mình chẳng còn bên nhau nữa",
    "Tớ biết đôi khi tớ còn vô tâm, còn làm Như buồn lòng...",
    "Nhưng mà Như ơi, thế giới của tớ vốn dĩ chỉ xoay quanh Như thôi",
    "Lỗi tại tớ đã không biết cách thể hiện hết tình cảm này",
    "Như đừng giận một đứa ngốc nữa nhé",
    "Tớ hứa sẽ quan tâm và yêu thương Như nhiều hơn mỗi ngày",
    "Cho tớ xin lỗi vì tất cả nhaaaa🥺",
    "Yêu Như nhất trên đời này!"
];

/* --- LOGIC XỬ LÝ CHÍNH --- */

btnStart.onclick = () => { 
    modal.style.display = 'flex'; 
};

btnYes.onclick = () => {
    modal.style.display = 'none';
    mainUI.classList.add('hidden');
    chargingUI.classList.remove('hidden');
    
    let percent = 0;
    const timer = setInterval(() => {
        percent++;
        document.getElementById('charge-percent').innerText = percent + "%";
        fillRect.setAttribute('y', 200 - (percent * 1.75));
        
        if (percent >= 100) {
            clearInterval(timer);
            setTimeout(() => {
                chargingUI.classList.add('hidden');
                pcScene.classList.remove('hidden');
                if (musicPhone) musicPhone.play().catch(e => console.log(e));
                runMessenger(); 
            }, 500);
        }
    }, 10); 
};

async function runMessenger() {
    for (let i = 0; i < conversation.length; i++) {
        let msg = conversation[i];
        await new Promise(res => setTimeout(res, msg.delay));
        
        const div = document.createElement('div');
        div.className = `bubble ${msg.sender === 'bnq' ? 'bnq-msg' : 'me-msg'}`;
        div.innerText = msg.text;
        chatBox.appendChild(div);
        
        setTimeout(() => {
            div.classList.add('show');
            chatBox.scrollTo({ top: chatBox.scrollHeight, behavior: 'smooth' });
        }, 50);

        if (i === conversation.length - 1) {
            setTimeout(() => { switchToApology(); }, 3500);
        }
    }
}

async function switchToApology() {
    pcScene.classList.add('fade-out');
    
    setTimeout(async () => {
        pcScene.classList.add('hidden');
        apologyPage.classList.remove('hidden'); 
        
        stopAllMusic();
        if (musicApology) musicApology.play().catch(e => console.log(e));
        
        // Chạy tâm thư từng dòng một
        for (let i = 0; i < apologyLines.length; i++) {
            const text = apologyLines[i];
            const p = document.createElement('p');
            p.className = 'apology-text';
            p.style.textAlign = 'center';
            apologyMessages.innerHTML = ''; 
            apologyMessages.appendChild(p);
            p.classList.add('show');

            for (let char of text) {
                p.textContent += char; 
                await new Promise(r => setTimeout(r, 20)); 
            }
            
            await new Promise(r => setTimeout(r, 1000));
            
            // Nếu không phải dòng cuối thì mới ẩn đi để hiện dòng tiếp theo
            if (i < apologyLines.length - 1) {
                p.style.opacity = '0';
                await new Promise(r => setTimeout(r, 600)); 
            }
        }
        
        // --- ĐOẠN QUAN TRỌNG: HIỆN QUÀ VÀ BẢNG CHỌN ---
        // Giữ dòng cuối cùng lại, sau đó hiện quà
        finalGift.classList.remove('hidden');
        finalGift.classList.add('show');
        finalGift.style.display = 'flex'; 

        // Sau 1 giây hiện bảng hỏi Dạ/Hông
        setTimeout(() => {
            finalChoice.style.display = 'flex'; // Ép thuộc tính display để hiện bảng
            finalChoice.classList.add('active');
        }, 1000);

    }, 1000);
}

/* --- XỬ LÝ NÚT DẠ / KHÔNG --- */
btnDa.onclick = () => {
    finalChoice.innerHTML = `
        <h2 style="color: #ff69b4; font-size: 1.6rem; text-shadow: 0 0 15px rgba(255,105,180,0.6); padding: 20px; animation: pulse 1s infinite;">
            Hehe biết ngay mà. Tớ yêu công chúa của tớ nhiềuu lắm ạ❤️
        </h2>`;
};

btnKhong.onmouseover = () => {
    // Nút "Hông" sẽ bay khắp màn hình khi di chuột vào
    const x = Math.random() * (window.innerWidth - 150);
    const y = Math.random() * (window.innerHeight - 50);
    btnKhong.style.position = 'fixed';
    btnKhong.style.left = x + 'px';
    btnKhong.style.top = y + 'px';
    btnKhong.style.zIndex = "10001";
};

btnKhong.onclick = () => {
    alert("Hông cho bấm đâuuuu! Chọn Dạ đi mà🥺");
};

/* --- LOGIC KHI BẤM 'KHÔNG' Ở MODAL ĐẦU TIÊN (HORROR) --- */
btnNo.onclick = () => {
    modal.style.display = 'none';
    horrorScreen.classList.remove('hidden');
    let errors = 0;
    const horrorTimer = setInterval(() => {
        errors++;
        const err = document.createElement('div');
        err.className = 'error-bg-text'; 
        err.innerText = 'SYSTEM_CRITICAL_ERROR ';
        errorField.appendChild(err);
        
        if (errors > 150) {
            clearInterval(horrorTimer);
            horrorStatus.innerText = "Hãy thành thật với trái tim mình...";
            setTimeout(() => { retryBtn.classList.remove('hidden'); }, 1000);
        }
    }, 20);
};

retryBtn.onclick = () => { location.reload(); };