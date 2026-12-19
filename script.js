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
// 14. Simulasi Crimping Kabel UTP (Standar T568B)
const urutanBenar = [
    "Putih Oranye", "Oranye", "Putih Hijau", "Biru",
    "Putih Biru", "Hijau", "Putih Cokelat", "Cokelat"
];
let urutanUser = [];

function pilihKabel(nama, warna) {
    if (urutanUser.length >= 8) return;

    const index = urutanUser.length;
    urutanUser.push(nama);

    const slots = document.querySelectorAll("#cable-slots span");
    slots[index].style.background = warna;
    slots[index].style.color = "#05080f";
    if (typeof playBeep === "function") playBeep(650 + index * 40, 0.04);

    if (urutanUser.length === 8) {
        const statusEl = document.getElementById("crimping-status");
        const cocok = urutanUser.every((val, i) => val === urutanBenar[i]);

        if (cocok) {
            statusEl.style.color = "#00ff88";
            statusEl.textContent = "✅ LAN Tester: Pin 1-8 Menyala Berurutan! Kabel Straight T568B Berhasil.";
            if (typeof playBeep === "function") playBeep(950, 0.12);
        } else {
            statusEl.style.color = "#ef4444";
            statusEl.textContent = "❌ LAN Tester: Urutan salah (Crossed/Gagal)! Klik Reset Pin untuk coba lagi.";
            if (typeof playBeep === "function") playBeep(250, 0.15);
        }
    }
}

function resetKabel() {
    urutanUser = [];
    const slots = document.querySelectorAll("#cable-slots span");
    slots.forEach((slot, i) => {
        slot.style.background = "#1e293b";
        slot.style.color = "var(--text-muted)";
        slot.textContent = i + 1;
    });
    const statusEl = document.getElementById("crimping-status");
    statusEl.style.color = "var(--accent-blue)";
    statusEl.textContent = "Status: Menunggu susunan 8 pin...";
}

// 15. Deteksi Otomatis Informasi Perangkat Pengunjung
document.addEventListener("DOMContentLoaded", () => {
    const clientBox = document.getElementById("client-info");
    if (clientBox) {
        const os = navigator.platform || "Unknown OS";
        const res = `${window.screen.width} x ${window.screen.height} px`;
        const lang = navigator.language || "id-ID";
        const online = navigator.onLine ? "Connected (Online)" : "Offline";

        clientBox.innerHTML =
            `<strong>Sistem Operasi:</strong> ${os}<br>` +
            `<strong>Resolusi Layar:</strong> ${res}<br>` +
            `<strong>Bahasa Sistem:</strong> ${lang}<br>` +
            `<strong>Status Koneksi:</strong> <span style="color:var(--accent);">${online}</span>`;
    }
});
// 16. Simulasi Booting Linux saat Halaman Dibuka
document.addEventListener("DOMContentLoaded", () => {
    const bootScreen = document.getElementById("boot-screen");
    const bootLogs = document.getElementById("boot-logs");
    if (!bootScreen || !bootLogs) return;

    const pesanBoot = [
        "[  OK  ] Initializing TKJ Portfolio Kernel v2.6...",
        "[  OK  ] Loading Network Interface eth0 (192.168.1.100)...",
        "[  OK  ] Starting MikroTik & Debian Services...",
        "[  OK  ] Mounting User Profile & Lab Projects...",
        "System Ready. Welcome!"
    ];

    let step = 0;
    const bootInterval = setInterval(() => {
        if (step < pesanBoot.length) {
            bootLogs.textContent += pesanBoot[step] + "\n";
            step++;
        } else {
            clearInterval(bootInterval);
            setTimeout(() => bootScreen.classList.add("hidden"), 400);
        }
    }, 300);
});

// 17. Penguji Kekuatan & Generator Password Acak
function cekPassword() {
    const pass = document.getElementById("pass-input").value;
    const bar = document.getElementById("pass-bar");
    const status = document.getElementById("pass-status");

    let skor = 0;
    if (pass.length >= 8) skor += 25;
    if (/[A-Z]/.test(pass)) skor += 25;
    if (/[0-9]/.test(pass)) skor += 25;
    if (/[^A-Za-z0-9]/.test(pass)) skor += 25;

    bar.style.width = skor + "%";

    if (pass.length === 0) {
        status.textContent = "Status Keamanan: Belum ada input";
        status.style.color = "var(--text-muted)";
    } else if (skor <= 25) {
        bar.style.background = "#ef4444";
        status.textContent = "Status Keamanan: Lemah (Rentan Brute-Force)";
        status.style.color = "#ef4444";
    } else if (skor <= 75) {
        bar.style.background = "#f59e0b";
        status.textContent = "Status Keamanan: Sedang (Tambahkan simbol & angka)";
        status.style.color = "#f59e0b";
    } else {
        bar.style.background = "#00ff88";
        status.textContent = "Status Keamanan: Sangat Kuat (Aman untuk Router/Server)";
        status.style.color = "#00ff88";
    }
}

function buatPassword() {
    const karakter = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";
    let hasil = "";
    for (let i = 0; i < 14; i++) {
        hasil += karakter.charAt(Math.floor(Math.random() * karakter.length));
    }
    document.getElementById("pass-input").value = hasil;
    cekPassword();
}

function salinPassword() {
    const pass = document.getElementById("pass-input").value;
    if (!pass) return;
    if (typeof copyText === "function") {
        copyText(pass);
    } else {
        navigator.clipboard.writeText(pass);
    }
}
// 18. Konverter Desimal ke Biner 8-Bit & Hexadesimal
function konversiBiner() {
    const val = parseInt(document.getElementById("dec-input").value);
    const resBox = document.getElementById("bin-result");

    if (isNaN(val) || val < 0 || val > 255) {
        resBox.innerHTML = `Biner 8-Bit: <strong>Masukkan angka 0 - 255</strong><br>Hexadesimal: <strong>-</strong>`;
        return;
    }

    const biner = val.toString(2).padStart(8, "0");
    const hex = val.toString(16).toUpperCase().padStart(2, "0");

    resBox.innerHTML =
        `Biner 8-Bit: <strong style="color:var(--accent);">${biner}</strong><br>` +
        `Hexadesimal: <strong>0x${hex}</strong>`;
}
// 19. Mini Kuis Interaktif TKJ
const bankSoalTKJ = [
    {
        tanya: "1. Nomor port default yang digunakan oleh layanan SSH adalah...",
        opsi: ["Port 21", "Port 22", "Port 80", "Port 443"],
        benar: 1
    },
    {
        tanya: "2. Jenis kabel UTP untuk menghubungkan dua perangkat yang sama (PC ke PC) adalah...",
        opsi: ["Straight-Through", "Crossover", "Rollover", "Coaxial"],
        benar: 1
    },
    {
        tanya: "3. Perintah di Linux Debian untuk mengecek konfigurasi IP interface jaringan adalah...",
        opsi: ["ip a / ifconfig", "mkdir", "chmod 777", "apt update"],
        benar: 0
    },
    {
        tanya: "4. Berapa jumlah host valid pada jaringan dengan prefix /26?",
        opsi: ["254 host", "126 host", "62 host", "30 host"],
        benar: 2
    },
    {
        tanya: "5. Fitur di MikroTik untuk menerjemahkan IP Lokal (Private) ke IP Publik adalah...",
        opsi: ["DHCP Server", "DNS Cache", "NAT Masquerade", "Simple Queue"],
        benar: 2
    }
];

let indexSoal = 0;
let skorKuis = 0;

function muatSoal() {
    const qEl = document.getElementById("quiz-question");
    const optEl = document.getElementById("quiz-options");
    const fbEl = document.getElementById("quiz-feedback");
    if (!qEl || !optEl) return;

    fbEl.textContent = "";
    if (indexSoal >= bankSoalTKJ.length) {
        qEl.innerHTML = `🎉 <strong>Kuis Selesai!</strong> Skor akhir kamu: <span style="color:var(--accent);">${skorKuis} / ${bankSoalTKJ.length * 20}</span>`;
        optEl.innerHTML = `<button class="btn" style="margin-top:0;" onclick="ulangKuis()">🔄 Ulangi Kuis</button>`;
        return;
    }

    const data = bankSoalTKJ[indexSoal];
    qEl.textContent = data.tanya;
    optEl.innerHTML = "";

    data.opsi.forEach((teks, i) => {
        const btn = document.createElement("button");
        btn.className = "quiz-opt-btn";
        btn.textContent = teks;
        btn.onclick = () => cekJawaban(i);
        optEl.appendChild(btn);
    });
}

function cekJawaban(pilihan) {
    const fbEl = document.getElementById("quiz-feedback");
    const data = bankSoalTKJ[indexSoal];

    if (pilihan === data.benar) {
        skorKuis += 20;
        fbEl.style.color = "#00ff88";
        fbEl.textContent = "✅ Jawaban Benar! (+20 poin)";
        if (typeof playBeep === "function") playBeep(850, 0.08);
    } else {
        fbEl.style.color = "#ef4444";
        fbEl.textContent = `❌ Kurang tepat! Jawaban benar: ${data.opsi[data.benar]}`;
        if (typeof playBeep === "function") playBeep(260, 0.12);
    }

    document.getElementById("quiz-score").textContent = `Skor: ${skorKuis}`;
    indexSoal++;
    setTimeout(muatSoal, 1300);
}

function ulangKuis() {
    indexSoal = 0;
    skorKuis = 0;
    document.getElementById("quiz-score").textContent = "Skor: 0";
    muatSoal();
}

document.addEventListener("DOMContentLoaded", muatSoal);

// 20. Tombol Scroll to Top (^ TOP)
const scrollBtn = document.getElementById("scroll-top-btn");
window.addEventListener("scroll", () => {
    if (!scrollBtn) return;
    if (window.scrollY > 400) {
        scrollBtn.classList.add("show");
    } else {
        scrollBtn.classList.remove("show");
    }
});

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
}
// 21. Simulasi Port Scanner (Nmap Style)
function mulaiScan() {
    const ip = document.getElementById("scan-ip").value.trim() || "192.168.1.1";
    const out = document.getElementById("scan-output");
    out.textContent = `Starting Nmap 7.94 scan at ${ip}...\nScanning common TKJ ports...\n`;

    const hasilPort = [
        "22/tcp   OPEN   ssh (OpenSSH Linux)",
        "53/tcp   OPEN   domain (Bind9 DNS)",
        "80/tcp   OPEN   http (Apache2 Web)",
        "8291/tcp OPEN   mikrotik-winbox"
    ];

    let i = 0;
    const timer = setInterval(() => {
        if (i < hasilPort.length) {
            out.textContent += hasilPort[i] + "\n";
            if (typeof playBeep === "function") playBeep(680, 0.03);
            i++;
        } else {
            clearInterval(timer);
            out.textContent += `\nNmap done: 1 IP address (1 host up) scanned.`;
        }
    }, 450);
}

// 22. Panel Lampu LED Switch 8-Port Interaktif
document.addEventListener("DOMContentLoaded", () => {
    const grid = document.getElementById("led-grid");
    const log = document.getElementById("switch-log");
    if (!grid) return;

    const statusPort = Array(8).fill(true);

    for (let i = 0; i < 8; i++) {
        const box = document.createElement("div");
        box.className = "port-box";
        box.innerHTML = `<div class="led-light" id="led-${i}"></div><span>ETH${i + 1}</span>`;
        
        box.onclick = () => {
            statusPort[i] = !statusPort[i];
            box.classList.toggle("disabled", !statusPort[i]);
            if (typeof playBeep === "function") playBeep(statusPort[i] ? 800 : 300, 0.05);
            log.textContent = statusPort[i]
                ? `[UP] Interface ether${i + 1} diaktifkan (Link Up 1Gbps)`
                : `[DOWN] Interface ether${i + 1} dimatikan (Admin Down)`;
        };
        grid.appendChild(box);
    }

    // Efek kedip lalu lintas data (TX/RX Blinking) pada port yang aktif
    setInterval(() => {
        for (let i = 0; i < 8; i++) {
            const led = document.getElementById(`led-${i}`);
            if (led && statusPort[i]) {
                led.style.opacity = Math.random() > 0.35 ? "1" : "0.25";
            } else if (led) {
                led.style.opacity = "1";
            }
        }
    }, 180);
});
// 23. Simulasi Traceroute Bertahap (Hop-by-Hop)
function mulaiTraceroute() {
    const host = document.getElementById("trace-host").value.trim() || "github.com";
    const out = document.getElementById("trace-output");
    out.textContent = `Tracing route to ${host} over a maximum of 30 hops:\n\n`;

    const hops = [
        "1    2 ms    1 ms    1 ms   192.168.1.1 (MikroTik-Gateway)",
        "2    9 ms    8 ms    9 ms   10.120.0.1 (ISP-Local-Node)",
        "3   18 ms   17 ms   19 ms   202.134.1.14 (Core-Backbone-ID)",
        `4   34 ms   32 ms   35 ms   140.82.121.4 (${host})`
    ];

    let step = 0;
    const timer = setInterval(() => {
        if (step < hops.length) {
            out.textContent += hops[step] + "\n";
            if (typeof playBeep === "function") playBeep(600 + step * 70, 0.04);
            step++;
        } else {
            clearInterval(timer);
            out.textContent += `\nTrace complete. Jalur koneksi stabil!`;
        }
    }, 500);
}

// 24. Live Firewall Packet Log & Blokir Ancaman
const contohTraffic = [
    { tipe: "allow", teks: "[ACCEPT] TCP 192.168.1.15:52411 -> 8.8.8.8:443 (HTTPS)" },
    { tipe: "allow", teks: "[ACCEPT] UDP 192.168.1.22:61002 -> 192.168.1.1:53 (DNS)" },
    { tipe: "warn",  teks: "[WARN]   SYN Flood detected from 103.45.88.12:80" },
    { tipe: "allow", teks: "[ACCEPT] ICMP Echo Request 192.168.1.10 -> 192.168.1.1" },
    { tipe: "warn",  teks: "[WARN]   SSH Brute-Force attempt from 185.220.101.4:22" }
];

function tambahLogFirewall(tipe, teks) {
    const logBox = document.getElementById("firewall-log");
    if (!logBox) return;

    const waktu = new Date().toLocaleTimeString("id-ID", { hour12: false });
    const baris = document.createElement("div");
    baris.className = `log-${tipe}`;
    baris.textContent = `[${waktu}] ${teks}`;

    logBox.appendChild(baris);
    if (logBox.children.length > 20) {
        logBox.removeChild(logBox.firstChild);
    }
    logBox.scrollTop = logBox.scrollHeight;
}

// Aliran log firewall berjalan otomatis setiap 2.2 detik
setInterval(() => {
    const acak = contohTraffic[Math.floor(Math.random() * contohTraffic.length)];
    tambahLogFirewall(acak.tipe, acak.teks);
}, 2200);

// Aksi tombol Drop Threat
function blokirSerangan() {
    tambahLogFirewall("drop", "[DROP]   Firewall Rule Applied: Blocked suspicious external IP!");
    if (typeof playBeep === "function") playBeep(880, 0.08);
    if (typeof copyText === "function") {
        const toast = document.getElementById("toast-notif");
        if (toast) {
            toast.textContent = "🛡️ Firewall: Ancaman berhasil diblokir (DROP)!";
            toast.classList.add("active");
            setTimeout(() => toast.classList.remove("active"), 2200);
        }
    }
}
// 25. Simulasi Live Network Speedtest
function mulaiSpeedtest() {
    const btn = document.getElementById("btn-speedtest");
    const dlEl = document.getElementById("dl-speed");
    const ulEl = document.getElementById("ul-speed");
    const pingEl = document.getElementById("ping-ms");

    btn.disabled = true;
    btn.textContent = "⏳ Menguji Koneksi...";
    dlEl.textContent = "0.0";
    ulEl.textContent = "0.0";
    pingEl.textContent = Math.floor(Math.random() * 8) + 4;

    let tahap = 0;
    const uji = setInterval(() => {
        tahap++;
        if (tahap <= 10) {
            // Simulasi naik-turun kecepatan Download
            dlEl.textContent = (Math.random() * (98 - 65) + 65).toFixed(1);
            if (typeof playBeep === "function") playBeep(520 + tahap * 20, 0.02);
        } else if (tahap <= 20) {
            // Simulasi naik-turun kecepatan Upload
            ulEl.textContent = (Math.random() * (48 - 25) + 25).toFixed(1);
            if (typeof playBeep === "function") playBeep(620 + (tahap - 10) * 20, 0.02);
        } else {
            clearInterval(uji);
            btn.disabled = false;
            btn.textContent = "🔄 Uji Ulang Speedtest";
            if (typeof playBeep === "function") playBeep(900, 0.08);
        }
    }, 150);
}

// 26. Base64 Encoder & Decoder
function prosesBase64(mode) {
    const teks = document.getElementById("b64-input").value;
    const out = document.getElementById("b64-output");

    if (!teks) {
        out.textContent = "Masukkan teks terlebih dahulu!";
        return;
    }

    try {
        const hasil = mode === "encode" ? btoa(teks) : atob(teks);
        out.innerHTML = `<strong style="color:var(--accent);">${hasil}</strong>`;
        if (typeof playBeep === "function") playBeep(760, 0.04);
    } catch (e) {
        out.innerHTML = `<span style="color:#ef4444;">Error: Format kode Base64 tidak valid untuk di-decode!</span>`;
    }
}
// 27. MAC Address Generator
function buatMac() {
    const vendor = document.getElementById("mac-vendor").value;
    const hexChars = "0123456789ABCDEF";

    function randomByte() {
        return hexChars[Math.floor(Math.random() * 16)] + hexChars[Math.floor(Math.random() * 16)];
    }

    let mac = "";
    if (vendor === "random") {
        mac = Array.from({ length: 6 }, randomByte).join(":");
    } else {
        mac = `${vendor}:${randomByte()}:${randomByte()}:${randomByte()}`;
    }

    document.getElementById("mac-output").textContent = mac;
    if (typeof playBeep === "function") playBeep(740, 0.04);
}

function salinMac() {
    const mac = document.getElementById("mac-output").textContent.trim();
    if (typeof copyText === "function") {
        copyText(mac);
    } else {
        navigator.clipboard.writeText(mac);
    }
}

// 28. Real-Time NTP Server Clock
function updateNtpClock() {
    const timeEl = document.getElementById("ntp-time");
    const dateEl = document.getElementById("ntp-date");
    if (!timeEl || !dateEl) return;

    const now = new Date();
    timeEl.textContent = now.toLocaleTimeString("id-ID", { hour12: false });
    dateEl.textContent = now.toLocaleDateString("id-ID", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });
}
setInterval(updateNtpClock, 1000);
document.addEventListener("DOMContentLoaded", updateNtpClock);
// 29. Kalkulator Redaman & RX Power Fiber Optik (FTTH)
function hitungFO() {
    const tx = parseFloat(document.getElementById("tx-power").value) || 0;
    const jarak = parseFloat(document.getElementById("fo-jarak").value) || 0;
    const splitter = parseFloat(document.getElementById("fo-splitter").value) || 0;
    const out = document.getElementById("fo-result");

    // Asumsi redaman kabel single-mode ~0.35 dB/km + 2 konektor/splicing (~1.0 dB)
    const redamanKabel = jarak * 0.35;
    const totalLoss = redamanKabel + splitter + 1.0;
    const rxPower = (tx - totalLoss).toFixed(2);

    let statusSinyal = "";
    if (rxPower >= -24 && rxPower <= -8) {
        statusSinyal = `<span style="color:#00ff88;">${rxPower} dBm (Optimal / Bagus)</span>`;
    } else if (rxPower < -24 && rxPower >= -27) {
        statusSinyal = `<span style="color:#f59e0b;">${rxPower} dBm (Warning / Sinyal Lemah)</span>`;
    } else if (rxPower < -27) {
        statusSinyal = `<span style="color:#ef4444;">${rxPower} dBm (LOS / Putus)</span>`;
    } else {
        statusSinyal = `<span style="color:#38bdf8;">${rxPower} dBm (Terlalu Tinggi / Butuh Attenuator)</span>`;
    }

    out.innerHTML =
        `Total Redaman: <strong>-${totalLoss.toFixed(2)} dB</strong><br>` +
        `Estimasi RX ONT: <strong>${statusSinyal}</strong>`;
}

// 30. Simulasi Perintah DNS Lookup (nslookup)
function cekDns() {
    const domain = document.getElementById("dns-domain").value.trim() || "smk-tkj.sch.id";
    const out = document.getElementById("dns-output");

    const oktet3 = Math.floor(Math.random() * 200) + 10;
    const oktet4 = Math.floor(Math.random() * 250) + 1;

    out.textContent =
        `Server:  192.168.1.1\n` +
        `Address: 192.168.1.1#53\n\n` +
        `Non-authoritative answer:\n` +
        `Name:    ${domain}\n` +
        `Address: 103.147.${oktet3}.${oktet4} (IPv4 A-Record)\n` +
        `IPv6:    2404:6800:4003::${oktet4.toString(16)} (AAAA-Record)`;

    if (typeof playBeep === "function") playBeep(780, 0.05);
}
