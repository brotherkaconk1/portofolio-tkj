// 1. Efek Mengetik Otomatis pada Hero Section
const roles = [
    "Network Engineer Enthusiast",
    "Linux Server Administrator",
    "MikroTik & Routing Learner",
    "Hardware & Fiber Troubleshooter"
];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typedElement = document.getElementById("typed");

function typeEffect() {
    const currentRole = roles[roleIndex];
    if (isDeleting) {
        typedElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typedElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    }

    let speed = isDeleting ? 45 : 95;

    if (!isDeleting && charIndex === currentRole.length) {
        speed = 1800;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 400;
    }
    setTimeout(typeEffect, speed);
}

// 2. Logika Mini Terminal Interaktif
const cliInput = document.getElementById("cli-input");
const cliOutput = document.getElementById("cli-output");

cliInput.addEventListener("keydown", function(e) {
    if (e.key === "Enter") {
        const cmd = cliInput.value.trim().toLowerCase();
        let response = "";

        if (cmd === "help") {
            response = "Perintah tersedia:\n- about  : Info singkat diri saya\n- skills : Daftar keahlian TKJ\n- tools  : Software yang dikuasai\n- clear  : Bersihkan layar terminal";
        } else if (cmd === "about") {
            response = "Siswa Teknik Komputer & Jaringan (TKJ) yang antusias dengan jaringan, Linux server, dan pemrograman.";
        } else if (cmd === "skills") {
            response = "[OK] MikroTik, Cisco Packet Tracer, Debian Server, Crimping UTP, HTML/CSS/JS.";
        } else if (cmd === "tools") {
            response = "Tools: Winbox, PuTTY, VirtualBox, Cisco Packet Tracer, Visual Studio Code.";
        } else if (cmd === "clear") {
            cliOutput.textContent = "";
            cliInput.value = "";
            return;
        } else if (cmd === "") {
            return;
        } else {
            response = `bash: ${cmd}: perintah tidak ditemukan. Ketik 'help' untuk bantuan.`;
        }

        cliOutput.textContent += `\n\n$ ${cmd}\n${response}`;
        cliOutput.scrollTop = cliOutput.scrollHeight;
        cliInput.value = "";
    }
});

// 3. Kalkulator Subnetting IPv4
function hitungSubnet() {
    const cidr = parseInt(document.getElementById("cidr-select").value);
    const totalIP = Math.pow(2, 32 - cidr);
    const validHost = totalIP - 2;
    const lastOctet = 256 - totalIP;

    document.getElementById("subnet-result").innerHTML = 
        `Subnet Mask: 255.255.255.${lastOctet}<br>` +
        `Total IP: ${totalIP}<br>` +
        `Host Valid: ${validHost} perangkat`;
}

// 4. Simulasi Ping Kontak (Ganti email & medsos kamu di sini)
function pingTest() {
    const result = document.getElementById("ping-result");
    result.textContent = 
        "Pinging kontak-saya@tkj.local with 32 bytes of data...\n" +
        "Reply from 192.168.1.100: bytes=32 time=9ms TTL=64\n" +
        "Status: Terhubung! Email: emailkamu@gmail.com | IG: @usernamekamu";
}

// Jalankan animasi mengetik saat halaman selesai dimuat
document.addEventListener("DOMContentLoaded", typeEffect);
// 5. Animasi Hujan Kode Matrix di Background
const canvas = document.getElementById("matrix-bg");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const chars = "01アイウエオカキクケコサシスセソTKJNETWORKIP";
const fontSize = 14;
const columns = canvas.width / fontSize;
const drops = Array(Math.floor(columns)).fill(1);

function drawMatrix() {
    ctx.fillStyle = "rgba(7, 11, 20, 0.08)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#00ff88";
    ctx.font = fontSize + "px monospace";

    for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }
        drops[i]++;
    }
}
setInterval(drawMatrix, 45);

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// 6. Live Uptime & Simulasi Traffic Jaringan Real-time
let seconds = 0;
setInterval(() => {
    seconds++;
    const hrs = String(Math.floor(seconds / 3600)).padStart(2, '0');
    const mins = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
    const secs = String(seconds % 60).padStart(2, '0');
    document.getElementById("uptime-clock").textContent = `${hrs}:${mins}:${secs}`;

    // Simulasi naik-turun bandwidth & CPU setiap 2 detik
    if (seconds % 2 === 0) {
        const rx = (Math.random() * (45 - 8) + 8).toFixed(1);
        const tx = (Math.random() * (15 - 2) + 2).toFixed(1);
        const cpu = Math.floor(Math.random() * (32 - 9) + 9);
        document.getElementById("net-traffic").textContent = `${rx} Mbps / ${tx} Mbps`;
        document.getElementById("cpu-load").textContent = `${cpu}%`;
    }
}, 1000);

// 7. Efek Muncul Halus Saat Di-scroll (Scroll Reveal)
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll(".card, .cli-box, .contact-box").forEach(el => {
    observer.observe(el);
});
// 8. Inspeksi Perangkat Topologi Jaringan
function cekNode(nama, ip, status) {
    const infoBox = document.getElementById("node-info");
    infoBox.innerHTML = `<strong>[DEVICE]:</strong> ${nama} &nbsp;|&nbsp; <strong>[IP]:</strong> ${ip}<br><strong>[STATUS]:</strong> ${status}`;
}

// 9. Efek Cahaya Mengikuti Kursor (Spotlight)
const cursorGlow = document.getElementById("cursor-glow");
document.addEventListener("mousemove", (e) => {
    cursorGlow.style.left = e.clientX + "px";
    cursorGlow.style.top = e.clientY + "px";
});

// 10. Tombol Pengubah Tema Warna (Matrix Green -> Cisco Blue -> Red Alert)
const themes = [
    { name: "Matrix", accent: "#00ff88", blue: "#38bdf8" },
    { name: "Cisco Blue", accent: "#00d2ff", blue: "#60a5fa" },
    { name: "Red Cyber", accent: "#ff3366", blue: "#f59e0b" }
];
let currentTheme = 0;

document.getElementById("theme-toggle").addEventListener("click", () => {
    currentTheme = (currentTheme + 1) % themes.length;
    document.documentElement.style.setProperty("--accent", themes[currentTheme].accent);
    document.documentElement.style.setProperty("--accent-blue", themes[currentTheme].blue);
});
// 11. Efek Suara Terminal (Web Audio API tanpa file eksternal)
function playBeep(freq = 600, duration = 0.05) {
    try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        gain.gain.value = 0.04;
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + duration);
    } catch (e) {}
}

// Bunyikan beep lembut saat tombol atau perangkat topologi diklik
document.querySelectorAll("button, .node").forEach(el => {
    el.addEventListener("click", () => playBeep(720, 0.04));
});

// 12. Simulasi Live Ping Bertahap (4 Paket Data)
function runLivePing() {
    const target = document.getElementById("ping-target").value;
    const output = document.getElementById("ping-result");
    output.textContent = `Pinging ${target} with 32 bytes of data...\n`;

    let count = 0;
    const interval = setInterval(() => {
        count++;
        const time = Math.floor(Math.random() * 14) + 4;
        output.textContent += `Reply from ${target.split(" ")[0]}: bytes=32 time=${time}ms TTL=64\n`;
        playBeep(550, 0.03);

        if (count === 4) {
            clearInterval(interval);
            output.textContent += `\nPing statistics: Sent = 4, Received = 4, Lost = 0 (0% loss)`;
        }
    }, 550);
}

// 13. Salin Teks ke Clipboard + Notifikasi Toast
function copyText(text) {
    navigator.clipboard.writeText(text);
    const toast = document.getElementById("toast-notif");
    toast.textContent = `[OK] Disalin: ${text}`;
    toast.classList.add("active");
    playBeep(880, 0.07);

    setTimeout(() => {
        toast.classList.remove("active");
    }, 2500);
}
