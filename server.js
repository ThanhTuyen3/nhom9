const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
require('dotenv').config();
const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();
app.use(cors());
app.use(express.json());

// Tự động tìm đường dẫn thư mục public (Fix lỗi ENOENT hình image_eb9514.png)
let publicPath = path.join(__dirname, 'public');
if (!fs.existsSync(publicPath)) {
    publicPath = path.join(__dirname, 'AI', 'public');
}
app.use(express.static(publicPath));

// Khởi tạo Google AI (Fix lỗi ReferenceError hình image_eb8cbf.png)
const genAI = new GoogleGenerativeAI(process.env.API_KEY || "");

app.post('/api/predict', async (req, res) => {
    try {
        const { category } = req.body;
        if (!process.env.API_KEY) {
            return res.status(400).json({ data: "Lỗi: Chưa có API Key trong file .env!" });
        }
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const result = await model.generateContent(`Hãy phân tích xu hướng tài chính cho: ${category}`);
        const response = await result.response;
        res.json({ data: response.text() });
    } catch (error) {
        console.error("Lỗi AI:", error);
        res.status(500).json({ data: "Lỗi AI. Kiểm tra lại Key!" });
    }
});

app.get('*', (req, res) => {
    res.sendFile(path.join(publicPath, 'index.html'));
});

const PORT = 5001;
app.listen(PORT, () => {
    console.log("===============================================");
    console.log(`🚀 SERVER ĐANG CHẠY: http://localhost:${PORT}`);
    console.log(`📂 Thư mục Web: ${publicPath}`);
    console.log(`🔑 Trạng thái Key: ${process.env.API_KEY ? "Đã nhận ✅" : "Chưa có ❌"}`);
    console.log("===============================================");
});