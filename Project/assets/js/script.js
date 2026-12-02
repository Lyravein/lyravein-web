document.addEventListener("DOMContentLoaded", () => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pages = document.querySelectorAll(".page");

    function showPage(index) {
        pages.forEach((page, i) => {
            const isActive = i === index;
            page.classList.toggle("active", isActive);
            page.inert = !isActive;
            if (isActive) {
                page.scrollTop = 0;
            }
        });
    }

    const bgm = document.getElementById("bgm");
    const audioToggle = document.getElementById("audioToggle");
    const startBtn = document.getElementById("startBtn");
    const nextBtn = document.getElementById("nextBtn");
    const finishBtn = document.getElementById("finishBtn");
    const replayBtn = document.getElementById("replayBtn");

    function syncAudioToggle() {
        if (!bgm || !audioToggle) return;
        const muted = bgm.muted || bgm.paused;
        audioToggle.textContent = muted ? "🔇" : "🔊";
        audioToggle.setAttribute("aria-pressed", String(muted));
        audioToggle.setAttribute("aria-label", muted ? "Nyalakan musik" : "Matikan musik");
    }

    if (audioToggle && bgm) {
        audioToggle.addEventListener("click", () => {
            if (bgm.paused) {
                bgm.muted = false;
                bgm.play().then(syncAudioToggle).catch(() => {});
            } else {
                bgm.muted = !bgm.muted;
                syncAudioToggle();
            }
        });
    }

    if (startBtn) {
        startBtn.addEventListener("click", () => {
            showPage(1);
            if (bgm) {
                bgm.play().then(() => {
                    if (audioToggle) {
                        audioToggle.hidden = false;
                        syncAudioToggle();
                    }
                }).catch(() => {});
            }
        });
    }

    if (nextBtn) nextBtn.addEventListener("click", () => showPage(2));
    if (finishBtn) finishBtn.addEventListener("click", () => showPage(3));
    if (replayBtn) replayBtn.addEventListener("click", () => location.reload());

    // Gift Box Logic
    const giftBox = document.getElementById("giftBox");
    const surpriseContent = document.getElementById("surpriseContent");

    if (giftBox && surpriseContent) {
        giftBox.addEventListener("click", () => {
            giftBox.hidden = true;
            surpriseContent.hidden = false;

            if (typeof confetti !== "undefined" && !prefersReducedMotion) {
                const duration = 3000;
                const end = Date.now() + duration;

                (function frame() {
                    confetti({
                        particleCount: 5,
                        angle: 60,
                        spread: 55,
                        origin: { x: 0 },
                        colors: ["#c8a66b", "#f4e7cf", "#ffffff"]
                    });
                    confetti({
                        particleCount: 5,
                        angle: 120,
                        spread: 55,
                        origin: { x: 1 },
                        colors: ["#c8a66b", "#f4e7cf", "#ffffff"]
                    });

                    if (Date.now() < end) {
                        requestAnimationFrame(frame);
                    }
                })();
            }
        });
    }

    // Typing Effect
    const titleElement = document.querySelector("#welcome h1");
    const textToType = "Happy Birthday, Sayang";
    if (titleElement) {
        if (prefersReducedMotion) {
            titleElement.textContent = textToType;
        } else {
            let typeIndex = 0;
            function typeWriter() {
                if (typeIndex < textToType.length) {
                    titleElement.textContent += textToType.charAt(typeIndex);
                    typeIndex++;
                    setTimeout(typeWriter, 100);
                }
            }
            setTimeout(typeWriter, 500);
        }
    }

    /* STAR PARTICLES */
    const canvas = document.getElementById("stars");
    const ctx = canvas ? canvas.getContext("2d") : null;

    if (canvas && ctx) {
        let width = window.innerWidth;
        let height = window.innerHeight;
        const stars = [];

        function resizeCanvas() {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            stars.forEach((s) => {
                if (s.x > width) s.x = Math.random() * width;
                if (s.y > height) s.y = Math.random() * height;
            });
        }

        window.addEventListener("resize", resizeCanvas);
        resizeCanvas();

        for (let i = 0; i < 150; i++) {
            stars.push({
                x: Math.random() * width,
                y: Math.random() * height,
                r: Math.random() * 1.6 + 0.4,
                v: Math.random() * 0.5 + 0.1
            });
        }

        function drawStars(move) {
            ctx.clearRect(0, 0, width, height);
            ctx.fillStyle = "#ffffff";

            stars.forEach((s) => {
                ctx.beginPath();
                ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
                ctx.fill();

                if (move) {
                    s.y += s.v;
                    if (s.y > height) {
                        s.y = 0;
                        s.x = Math.random() * width;
                    }
                }
            });
        }

        if (prefersReducedMotion) {
            drawStars(false);
            window.addEventListener("resize", () => drawStars(false));
        } else {
            function animate() {
                drawStars(true);
                requestAnimationFrame(animate);
            }
            animate();
        }
    }
});
