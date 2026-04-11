let isLoggedIn = false; // Trạng thái đăng nhập

// 1. Hàm mở Form
function goToAuth(mode) {
    const authOverlay = document.getElementById('auth-container');
    const confirmPass = document.getElementById('confirm-password');
    const authTitle = document.getElementById('auth-title');

    authOverlay.style.display = 'flex';

    if (mode === 'login') {
        authTitle.innerText = 'Sign In';
        confirmPass.classList.add('hidden');
    } else {
        authTitle.innerText = 'Sign Up';
        confirmPass.classList.remove('hidden');
    }
}

// 2. Đóng Form
function closeAuth() {
    document.getElementById('auth-container').style.display = 'none';
}

// 3. LOGIC QUAN TRỌNG: Chặn truy cập khi chưa đăng nhập
function requireLogin(featureName) {
    if (!isLoggedIn) {
        alert(`Bạn cần đăng nhập để xem phân tích ${featureName}!`);
        goToAuth('login'); // Tự bật form đăng nhập
    } else {
        // Nếu đã login thành công thì mới cho vào App
        document.getElementById('intro-screen').style.display = 'none';
        document.getElementById('main-app').style.display = 'flex';
    }
}

// 4. Giả lập đăng nhập thành công
function handleAuth() {
    // Sau khi người dùng nhập user/pass và nhấn Tiếp tục
    isLoggedIn = true; 
    alert("Đăng nhập thành công!");
    closeAuth();
    // Tự động chuyển vào giao diện chính
    document.getElementById('intro-screen').style.display = 'none';
    document.getElementById('main-nav').style.display = 'none';
    document.getElementById('main-app').style.display = 'flex';
}
