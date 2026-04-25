const vid = document.getElementById("vid");
      const prog = document.getElementById("prog");
      const playbtn = document.getElementById("playbtn");
      const timeEl = document.getElementById("timeDisplay");
      const overlay = document.getElementById("overlay");
      const endscreen = document.getElementById("endscreen");
      const quiz = document.getElementById("quiz");
      const scoreCard = document.getElementById("scoreCard");

      // Track which questions have been answered and score
      const answered = {};
      let correctCount = 0;
      const TOTAL_QUESTIONS = 3; // ← update if you add/remove questions

      // ── Time formatter ──────────────────────────────
      function fmt(s) {
        const m = Math.floor(s / 60);
        const ss = Math.floor(s % 60);
        return m + ":" + (ss < 10 ? "0" : "") + ss;
      }

      // ── Video events ────────────────────────────────
      vid.addEventListener("timeupdate", () => {
        if (!vid.duration) return;
        prog.value = (vid.currentTime / vid.duration) * 100;
        timeEl.textContent = fmt(vid.currentTime) + " / " + fmt(vid.duration);
      });

      vid.addEventListener("play", () => {
        playbtn.textContent = "Pause";
        overlay.classList.add("hidden");
      });

      vid.addEventListener("pause", () => {
        //playbtn.textContent = "Play";
        //if (!vid.ended) overlay.classList.remove("hidden");
        playbtn.textContent = "Play";
        endscreen.classList.add("show");
        quiz.classList.add("show"); // reveal quiz
      });

      vid.addEventListener("ended", () => {
        playbtn.textContent = "Play";
        endscreen.classList.add("show");
        quiz.classList.add("show"); // reveal quiz
      });

      // ── Controls ────────────────────────────────────
      function togglePlay() {
        if (vid.paused) vid.play();
        else vid.pause();
      }

      function seek(value) {
        if (vid.duration) vid.currentTime = (value / 100) * vid.duration;
      }

      function restartVideo() {
        endscreen.classList.remove("show");
        vid.currentTime = 0;
        vid.play();
      }

      // ── Quiz logic ──────────────────────────────────
      /**
       * answer(btn, questionId, isCorrect)
       *   btn        — the clicked button element
       *   questionId — unique string like 'q1', 'q2' …
       *   isCorrect  — true if this option is the right answer
       */
      function answer(btn, questionId, isCorrect) {
        if (answered[questionId]) return; // already answered
        answered[questionId] = true;

        const allOpts = btn.closest(".options").querySelectorAll(".opt");
        allOpts.forEach((o) => (o.disabled = true));

        const feedback = document.getElementById("f-" + questionId);

        if (isCorrect) {
          btn.classList.add("correct");
          correctCount++;
          feedback.textContent = "✓ Correct!";
          feedback.style.color = "#3B6D11";
        } else {
          btn.classList.add("wrong");
          feedback.textContent =
            "✗ Not quite — review the video and try again next time.";
          feedback.style.color = "#A32D2D";
          // Highlight the correct answer
          allOpts.forEach((o) => {
            if (o !== btn && o.getAttribute("onclick").includes("true")) {
              o.classList.add("correct");
            }
          });
        }

        // Show score once all questions answered
        if (Object.keys(answered).length === TOTAL_QUESTIONS) showScore();
      }

      function showScore() {
        scoreCard.style.display = "block";
        document.getElementById("scoreNum").textContent =
          correctCount + " / " + TOTAL_QUESTIONS;
        const messages = [
          "Keep watching and try again!",
          "Good effort — almost there!",
          "Great work — well done!",
          "Perfect score!",
        ];
        document.getElementById("scoreMsg").textContent =
          messages[correctCount] || messages[messages.length - 1];
      }