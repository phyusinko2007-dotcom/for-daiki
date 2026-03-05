// =====================
// 1️⃣ Loading Progress Page
// =====================

document.addEventListener("DOMContentLoaded", function () {

    let progressBar = document.getElementById("progress-bar");
    let percentage = document.getElementById("percentage");

    if (progressBar && percentage) {

        let width = 0;

        let interval = setInterval(function () {
            if (width >= 100) {
                clearInterval(interval);
                window.location.href = "welcome.html";
            } else {
                width++;
                progressBar.style.width = width + "%";
                percentage.innerText = width + "%";
            }
        }, 25);
    }

});


// =====================
// 2️⃣ Go To Letter Page
// =====================

function goLetter() {
    window.location.href = "letter.html";
}


// =====================
// 3️⃣ Go To Final Page
// =====================

function goFinal() {
    window.location.href = "final.html";
}


// =====================
// 4️⃣ Press & Hold → Typing Letter
// =====================

document.addEventListener("DOMContentLoaded", function () {

    let holdButton = document.getElementById("holdButton");
    let typingElement = document.getElementById("typing-text");
    let finishBtn = document.getElementById("finishBtn");

    if (holdButton && typingElement) {

        let holdTimer;
        let typingStarted = false;

        const message = `
From the moment you came into my life, you have always been kind to me — and you still are 🫧

I’m really grateful that we met.

You make me feel happy in ways you probably don’t realize. We created so many memories together — ranking in MLBB, sharing our daily routines, and spending time together.

Thank you for being patient with me.
Thank you for being nice to me.

Honestly… you are the reason I still play MLBB.

This little website is for YOU 🫶🏻
for ranking me up,
for playing with me,
and for giving your time to me.

There's one thing I want to remind you:

Never stop trying your best to achieve your dreams.

I believe in you. 🤍

And here’s a quote for you:

“The future belongs to those who believe in the beauty of their dreams.” — Eleanor Roosevelt

Keep going. I’ll always quietly support you ✨

        `;

        holdButton.addEventListener("mousedown", function () {

            if (typingStarted) return;

            holdTimer = setTimeout(function () {

                typingStarted = true;
                holdButton.style.display = "none";

                let i = 0;

                function typeEffect() {
                    if (i < message.length) {
                        typingElement.innerHTML += message.charAt(i);
                        i++;
                        setTimeout(typeEffect, 100);
                    } else {
                        finishBtn.style.display = "inline-block";
                    }
                }

                typeEffect();

            }, 1200);
        });

        holdButton.addEventListener("mouseup", function () {
            clearTimeout(holdTimer);
        });

        holdButton.addEventListener("mouseleave", function () {
            clearTimeout(holdTimer);
        });

        if (finishBtn) {
            finishBtn.addEventListener("click", function () {
                alert("Thank you for reading 🤍");
            });
        }

    }

});