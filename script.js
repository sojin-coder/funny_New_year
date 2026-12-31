      const newYearDate = new Date("January 1, 2027 00:00:00").getTime();

      const funnyQuotes = [
        "{name} នៅមានសង្សារនៅឆ្នាំ ២០២៧! (ប៉ុន្តែមើលថែគ្នាផង កុំឈ្លោះគ្នាញឹក!) 😍",
        "{name} អត់សង្សារមួយឆ្នាំទៀតហើយ! តែមិនអីទេ មានលុយចាយស្រួលខ្លួន 😂",
        "ឆ្នាំ ២០២៧ នេះ {name} នឹងឡើងគីឡូ ព្រោះញ៉ាំឆ្ងាញ់ពេក 🍔",
        "លុយហូរចូលដូចទឹកបាក់ទំនប់... តែហូរចេញទៅវិញលឿនជាង! 💸",
        "Crush នឹងតបសារ {name} នៅឆ្នាំ ២០២៧ (តែប្រហែលខែ ១២) 😆",
        "ឆ្នាំថ្មីនេះ {name} ជួបតែរឿងល្អៗ មិត្តភក្តិប៉ាវបាយគ្រប់ពេល! 🍜",
        "កុំភ័យ! ឆ្នាំ ២០២៧ {name} នឹងបានដំណើរកម្សាន្តក្រៅប្រទេស (ក្នុងក្តីសុបិន) ✈️",
        "សង្សារចាស់ប្រហែលអត់ទាក់ទងមកទេ តែអ្នកថ្មីកំពុងដើរមកជិតដល់ {name} ហើយ! ✨",
        "ឆ្នាំ ២០២៧ នេះ សម្រស់ {name} កាន់តែស្អាត សង្ហាកាន់តែខ្លាំង តែសុំកុំឱ្យបំណុលកាន់តែច្រើន! 😂",
        "ឆ្នាំថ្មីនេះ សូមឱ្យ {name} មានលុយរាប់លាន មានសុខភាពល្អ និងមានអ្នកចេញលុយពេលញ៉ាំបាយ! 💸🍜",
        "ឆ្នាំ ២០២៧ សូមឱ្យសំណាងល្អរត់តាម {name} ដូចម្ចាស់បំណុលតាមទារលុយ! 🤣",
        "សូមឱ្យឆ្នាំនេះ {name} រៀនពូកែ ធ្វើការជោគជ័យ និងកុំឱ្យគ្រូដាក់ Assignment ច្រើនពេក! 📚😂",
        "ឆ្នាំ ២០២៧ សូមឱ្យមុខរបរ {name} រីកចម្រើន លុយចូលគណនីរាល់ថ្ងៃ តែសុំកុំឱ្យធនាគារផ្ញើសារដកលុយ! 🤑",
        "សូមឱ្យ {name} ជួបតែមនុស្សល្អៗ ជាពិសេសមិត្តដែលហៅញ៉ាំបាយ ហើយអ្នកនោះជាអ្នកបង់! 🍕🤣",
        "ឆ្នាំនេះសូមឱ្យ {name} មានសុខភាពរឹងមាំ គេងលក់ស្រួល និងកុំឱ្យ Alarm រោទ៍ហើយចង់បោះទូរស័ព្ទចោល! 😂",
        "ឆ្នាំ ២០២៧ សូមឱ្យគ្រប់ក្តីស្រមៃរបស់ {name} ក្លាយជាការពិត លើកលែងតែក្តីស្រមៃចង់ក្លាយជាសេដ្ឋីដោយមិនធ្វើការ! 🤣",
        "សូមឱ្យឆ្នាំថ្មីនេះ {name} មានតែសំណាងល្អ សើចរាល់ថ្ងៃ ជោគជ័យគ្រប់រឿង ហើយកុំភ្លេចចែកលុយឱ្យមិត្តភក្តិផង! 🥳💰",
        "ឆ្នាំ ២០២៧ ហើយ {name} ឈប់ស្រឡាញ់គេម្នាក់ឯងទៀតទៅ! គេមិនដឹងផងថាអ្នកមានចិត្ត! 😂💔",
        "ឈប់ធ្វើជាអ្នកចាំ Reply គេម្នាក់ឯងទៅ {name} ឆ្នាំថ្មីហើយ ចាំអ្នកមានតម្លៃវិញ! 🤣",
        "ស្រឡាញ់គេម្នាក់ឯងមិនខុសទេ {name} តែសូមកុំយំម្នាក់ឯងរាល់យប់! 🥲",
        "ឆ្នាំនេះសូមឱ្យ Crush ស្រឡាញ់ {name} វិញ បើមិនស្រឡាញ់ទេ សូមឱ្យមានស្មារតី Block! 😂",
        "កុំចំណាយពេលមើល Last Seen គេពេក {name} អ្នកគួរមើលសមតុល្យធនាគារខ្លួនឯងផង! 💸",
        "ឆ្នាំ ២០២៧ {name} ឈប់ធ្វើជាជម្រើសទីពីររបស់គេ ទៅធ្វើជាមនុស្សទីមួយក្នុងជីវិតខ្លួនឯងវិញ! ❤️",
        "បើគេមិនឆ្លើយសារ កុំផ្ញើថែមទៀត {name}! ទុកម្រាមដៃឱ្យស្រួលផង! 🤣",
        "កុំស្រឡាញ់គេរហូតភ្លេចស្រឡាញ់ខ្លួនឯង ឆ្នាំនេះសូមឱ្យ {name} ជួបមនុស្សដែលស្រឡាញ់អ្នកពិត! 🥰",
        "ឆ្នាំថ្មីហើយ សូមឱ្យ {name} ដែលធ្លាប់ Friendzone បាន Upgrade ទៅជាគូស្នេហ៍! 😂",
        "បើស្រឡាញ់គេហើយគេមិនស្រឡាញ់វិញ កុំបារម្ភ {name}! យ៉ាងហោចណាស់អ្នកក៏មានបទពិសោធន៍សម្រាប់ឆ្នាំក្រោយ! 🤣",
      ];

      const welcomeModal = document.getElementById("welcomeModal");
      const userNameInput = document.getElementById("userNameInput");
      const enterSiteBtn = document.getElementById("enterSiteBtn");
      const enterPreviewBtn = document.getElementById("enterPreviewBtn");
      const editNameBtn = document.getElementById("editNameBtn");
      const greetingText = document.getElementById("greetingText");

      const daysEl = document.getElementById("days");
      const hoursEl = document.getElementById("hours");
      const minutesEl = document.getElementById("minutes");
      const secondsEl = document.getElementById("seconds");

      const beforeBox = document.getElementById("beforeNewYear");
      const afterBox = document.getElementById("afterNewYear");
      const previewBadge = document.getElementById("previewBadge");
      const previewBtn = document.getElementById("previewBtn");
      const backBtn = document.getElementById("backBtn");
      const celebrateBtn = document.getElementById("celebrateBtn");
      const funnyBtn = document.getElementById("funnyBtn");
      const funnyMessage = document.getElementById("funnyMessage");

      let currentUserName = "អ្នក";
      let isNewYear = false;
      let isPreviewing = false;

      function applyUserName() {
        const raw = userNameInput.value.trim();
        currentUserName = raw || "អ្នក";
        greetingText.textContent = raw ? `សួស្តី ${raw}! 👋` : "សួស្តីមិត្ត! 👋";
        greetingText.classList.remove("hidden");
        welcomeModal.classList.add("hidden");
      }

      function showRandomFunnyQuote() {
        const randomIndex = Math.floor(Math.random() * funnyQuotes.length);
        funnyMessage.textContent = funnyQuotes[randomIndex].replaceAll(
          "{name}",
          currentUserName,
        );
      }

      function burstFireworks(count = 5) {
        for (let i = 0; i < count; i++) {
          setTimeout(() => {
            rockets.push(new Rocket(Math.random() * canvas.width));
          }, i * 180);
        }
      }

      // ====== FIREWORKS SETUP ======
      const canvas = document.getElementById("fireworks");
      const ctx = canvas.getContext("2d");

      let particles = [];
      let rockets = [];

      function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
      resizeCanvas();
      window.addEventListener("resize", resizeCanvas);

      const colors = [
        "#ffd700",
        "#ff6b6b",
        "#4ecdc4",
        "#a78bfa",
        "#ff9f1c",
        "#ffffff",
      ];

      class Rocket {
        constructor(x) {
          this.x = x;
          this.y = canvas.height;
          this.targetY = Math.random() * canvas.height * 0.4 + 50;
          this.speed = Math.random() * 3 + 6;
          this.color = colors[Math.floor(Math.random() * colors.length)];
        }
        update() {
          this.y -= this.speed;
          if (this.y <= this.targetY) {
            this.explode();
            return false;
          }
          return true;
        }
        draw() {
          ctx.beginPath();
          ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
          ctx.fillStyle = this.color;
          ctx.shadowBlur = 12;
          ctx.shadowColor = this.color;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
        explode() {
          const count = 80;
          for (let i = 0; i < count; i++) {
            const angle = (Math.PI * 2 * i) / count;
            const speed = Math.random() * 5 + 2;
            particles.push(
              new Particle(this.x, this.y, angle, speed, this.color),
            );
          }
        }
      }

      class Particle {
        constructor(x, y, angle, speed, color) {
          this.x = x;
          this.y = y;
          this.vx = Math.cos(angle) * speed;
          this.vy = Math.sin(angle) * speed;
          this.color = color;
          this.alpha = 1;
          this.gravity = 0.05;
        }
        update() {
          this.x += this.vx;
          this.y += this.vy;
          this.vy += this.gravity;
          this.vx *= 0.98;
          this.vy *= 0.98;
          this.alpha -= 0.012;
          return this.alpha > 0;
        }
        draw() {
          ctx.beginPath();
          ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,255,255,${this.alpha})`;
          ctx.shadowBlur = 10;
          ctx.shadowColor = this.color;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      }

      function loop() {
        ctx.fillStyle = "rgba(0, 0, 0, 0.12)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        rockets = rockets.filter((r) => {
          r.draw();
          return r.update();
        });
        particles = particles.filter((p) => {
          p.draw();
          return p.update();
        });

        requestAnimationFrame(loop);
      }
      loop();

      let autoFireInterval = null;
      function startAutoFireworks() {
        if (autoFireInterval) return;
        autoFireInterval = setInterval(() => {
          rockets.push(new Rocket(Math.random() * canvas.width));
        }, 500);
      }

      function stopAutoFireworks() {
        if (autoFireInterval) {
          clearInterval(autoFireInterval);
          autoFireInterval = null;
        }
      }

      function triggerNewYear() {
        if (isNewYear) return;
        isNewYear = true;
        isPreviewing = false;

        beforeBox.classList.add("hidden");
        afterBox.classList.remove("hidden");
        previewBadge.classList.add("hidden");
        backBtn.classList.add("hidden");

        showRandomFunnyQuote();
        startAutoFireworks();
        burstFireworks(5);
      }

      function openPreview() {
        if (isNewYear) return;
        isPreviewing = true;

        beforeBox.classList.add("hidden");
        afterBox.classList.remove("hidden");
        previewBadge.classList.remove("hidden");
        backBtn.classList.remove("hidden");

        showRandomFunnyQuote();
        startAutoFireworks();
        burstFireworks(5);
      }

      function closePreview() {
        if (isNewYear) return;
        isPreviewing = false;

        stopAutoFireworks();
        afterBox.classList.add("hidden");
        beforeBox.classList.remove("hidden");
      }

      function updateCountdown() {
        const now = Date.now();
        const diff = newYearDate - now;

        if (diff <= 0) {
          daysEl.textContent = hoursEl.textContent = "00";
          minutesEl.textContent = secondsEl.textContent = "00";
          triggerNewYear();
          return;
        }

        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const m = Math.floor((diff / (1000 * 60)) % 60);
        const s = Math.floor((diff / 1000) % 60);

        daysEl.textContent = String(d).padStart(2, "0");
        hoursEl.textContent = String(h).padStart(2, "0");
        minutesEl.textContent = String(m).padStart(2, "0");
        secondsEl.textContent = String(s).padStart(2, "0");
      }

      updateCountdown();
      const countdownTimer = setInterval(() => {
        updateCountdown();
        if (isNewYear) clearInterval(countdownTimer);
      }, 1000);

      enterSiteBtn.addEventListener("click", applyUserName);
      enterPreviewBtn.addEventListener("click", () => {
        applyUserName();
        openPreview();
      });
      editNameBtn.addEventListener("click", () => {
        welcomeModal.classList.remove("hidden");
        userNameInput.focus();
      });

      previewBtn.addEventListener("click", openPreview);
      backBtn.addEventListener("click", closePreview);

      celebrateBtn.addEventListener("click", () => {
        if (!isNewYear && !isPreviewing) return;
        burstFireworks(5);
      });

      funnyBtn.addEventListener("click", () => {
        if (!isNewYear && !isPreviewing) return;
        showRandomFunnyQuote();
      });

      if (Date.now() >= newYearDate) {
        triggerNewYear();
      }
