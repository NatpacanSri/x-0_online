# 🚀 Deploy Guide - Tic-Tac-Toe Multiplayer

## วิธีที่ 1: Deploy ด้วย Render.com (ฟรี)

### Deploy Backend (Server)

1. **Push โค้ดขึ้น GitHub**
   ```bash
   cd /Users/jxhnnny/mini_project/game
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Deploy บน Render**
   - ไปที่ https://render.com และสมัครสมาชิก (ใช้ GitHub)
   - คลิก "New +" → "Web Service"
   - เชื่อมต่อ GitHub repository
   - ตั้งค่า:
     - **Name**: `tictactoe-server`
     - **Region**: Singapore
     - **Root Directory**: `server`
     - **Build Command**: `npm install && npm run build`
     - **Start Command**: `npm start`
     - **Environment Variables**:
       - `PORT` = `3001`
       - `CLIENT_URL` = `*` (หรือ URL ของ client)
   - คลิก "Create Web Service"
   - รอ deploy สำเร็จ จะได้ URL เช่น `https://tictactoe-server.onrender.com`

### Deploy Frontend (Client)

1. **Deploy บน Vercel**
   - ไปที่ https://vercel.com และสมัครสมาชิก
   - คลิก "Add New" → "Project"
   - Import GitHub repository
   - ตั้งค่า:
     - **Framework Preset**: Vite
     - **Root Directory**: `client`
     - **Build Command**: `npm run build`
     - **Output Directory**: `dist`
     - **Environment Variables**:
       - `VITE_SERVER_URL` = `https://tictactoe-server.onrender.com`
   - คลิก "Deploy"
   - รอ deploy สำเร็จ จะได้ URL เช่น `https://tictactoe-game.vercel.app`

2. **อัพเดท CORS ใน Server**
   - กลับไปที่ Render dashboard
   - เข้า Web Service ของ server
   - ไปที่ "Environment"
   - แก้ `CLIENT_URL` = `https://tictactoe-game.vercel.app`
   - คลิก "Save Changes"

---

## วิธีที่ 2: Deploy ด้วย Railway.app (ฟรี)

1. **Deploy Backend**
   - ไปที่ https://railway.app
   - "New Project" → "Deploy from GitHub repo"
   - เลือก repository
   - ตั้งค่า:
     - Root Directory: `server`
     - Build Command: `npm install && npm run build`
     - Start Command: `npm start`
   - เพิ่ม Environment Variables:
     - `PORT` = `3001`
     - `CLIENT_URL` = `*`
   - Generate Domain

2. **Deploy Frontend**
   - ใช้ Vercel ตามวิธีด้านบน

---

## วิธีที่ 3: Deploy แบบง่าย - ใช้ ngrok (สำหรับทดสอบ)

1. **ติดตั้ง ngrok**
   ```bash
   brew install ngrok
   # หรือ download จาก https://ngrok.com
   ```

2. **รัน Backend**
   ```bash
   cd server
   npm run dev
   ```

3. **เปิด tunnel ด้วย ngrok** (Terminal ใหม่)
   ```bash
   ngrok http 3001
   ```
   จะได้ URL เช่น `https://abc123.ngrok-free.app`

4. **แก้ไข client ให้ใช้ ngrok URL**
   ```bash
   cd client
   echo "VITE_SERVER_URL=https://abc123.ngrok-free.app" > .env
   npm run dev
   ```

5. **แชร์ client URL** ให้เพื่อนเล่นด้วย
   - เปิด client อีกครั้งด้วย ngrok หรือ
   - Host client บน Vercel แล้วใช้ server จาก ngrok

---

## วิธีที่ 4: Deploy ทั้งหมดบน VPS (DigitalOcean/AWS)

### ขั้นตอนคร่าวๆ:

1. **เช่า VPS** (เช่น DigitalOcean Droplet - $4/เดือน)

2. **Setup Server**
   ```bash
   # SSH เข้า VPS
   ssh root@YOUR_SERVER_IP
   
   # ติดตั้ง Node.js
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   
   # ติดตั้ง PM2
   npm install -g pm2
   
   # Clone repository
   git clone YOUR_REPO_URL
   cd game/server
   npm install
   npm run build
   pm2 start dist/index.js --name tictactoe-server
   pm2 save
   pm2 startup
   ```

3. **Setup Nginx**
   ```bash
   sudo apt install nginx
   # Configure nginx เป็น reverse proxy
   ```

4. **Deploy Client**
   - Build: `npm run build`
   - Upload ไฟล์ในโฟลเดอร์ `dist` ไปที่ VPS
   - Serve ด้วย nginx

---

## 📝 Checklist ก่อน Deploy

- [ ] แก้ CORS ให้รองรับ production URL
- [ ] เพิ่ม environment variables
- [ ] ทดสอบ build ให้สำเร็จ (`npm run build`)
- [ ] เพิ่ม `.gitignore` ไฟล์
- [ ] อัพโหลดโค้ดขึ้น GitHub
- [ ] ตั้งค่า environment variables บน hosting platform

---

## 🎮 ทดสอบหลัง Deploy

1. เปิด browser 2 tab/device
2. สร้างห้องที่ tab แรก
3. Join ห้องที่ tab ที่สอง
4. ลองเล่นดู

---

**แนะนำสำหรับมือใหม่**: ใช้ **Render (Backend) + Vercel (Frontend)** เพราะฟรี ง่าย และรองรับ WebSocket
