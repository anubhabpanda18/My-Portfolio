/*====================================================
            SKILLS SECTION ANIMATION
====================================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*========================================
            STAT COUNTER ANIMATION
    ========================================*/

    const counters = document.querySelectorAll(".stat-card h3");

    const speed = 200;

    const counterObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            const counter = entry.target;

            const target = parseInt(counter.innerText.replace(/\D/g, ""));

            let count = 0;

            const increment = Math.ceil(target / speed);

            const updateCounter = () => {

                count += increment;

                if (count >= target) {

                    counter.innerText = target + "+";

                } else {

                    counter.innerText = count + "+";

                    requestAnimationFrame(updateCounter);

                }

            }

            updateCounter();

            counterObserver.unobserve(counter);

        });

    }, { threshold: 0.6 });

    counters.forEach(counter => counterObserver.observe(counter));



    /*========================================
            REVEAL CARDS ON SCROLL
    ========================================*/

    const cards = document.querySelectorAll(".skill-category-card");

    cards.forEach(card => {

        card.style.opacity = "0";

        card.style.transform = "translateY(50px)";

    });

    const revealObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.transition =
                    "all .8s cubic-bezier(.2,.8,.2,1)";

                entry.target.style.opacity = "1";

                entry.target.style.transform = "translateY(0px)";

            }

        });

    }, { threshold: .15 });

    cards.forEach(card => revealObserver.observe(card));



    /*========================================
            STAGGERED TAG ANIMATION
    ========================================*/

    const tags = document.querySelectorAll(".skill-tags span");

    tags.forEach((tag, index) => {

        tag.style.opacity = "0";

        tag.style.transform = "translateY(25px)";

        setTimeout(() => {

            tag.style.transition = ".45s";

            tag.style.opacity = "1";

            tag.style.transform = "translateY(0px)";

        }, index * 80);

    });



    /*========================================
            CARD TILT EFFECT
    ========================================*/

    cards.forEach(card => {

        card.addEventListener("mousemove", (e) => {

            const rect = card.getBoundingClientRect();

            const x = e.clientX - rect.left;

            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;

            const centerY = rect.height / 2;

            const rotateX = -(y - centerY) / 18;

            const rotateY = (x - centerX) / 18;

            card.style.transform =
                `perspective(900px)
                 rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)
                 translateY(-8px)`;

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform =
                "perspective(900px) rotateX(0deg) rotateY(0deg)";

        });

    });



    /*========================================
            TAG GLOW EFFECT
    ========================================*/

    tags.forEach(tag => {

        tag.addEventListener("mouseenter", () => {

            tag.style.boxShadow =
                "0 0 18px rgba(0,212,255,.6)";

        });

        tag.addEventListener("mouseleave", () => {

            tag.style.boxShadow = "none";

        });

    });



    /*========================================
            FLOATING EFFECT
    ========================================*/

    cards.forEach((card, index) => {

        card.animate([

            {
                transform: "translateY(0px)"
            },

            {
                transform: "translateY(-8px)"
            },

            {
                transform: "translateY(0px)"
            }

        ], {

            duration: 4000 + index * 400,

            iterations: Infinity,

            easing: "ease-in-out"

        });

    });



    /*========================================
            PARALLAX BACKGROUND
    ========================================*/

    const section = document.querySelector(".skills-section");

    section.addEventListener("mousemove", (e) => {

        const x = (window.innerWidth / 2 - e.pageX) / 60;

        const y = (window.innerHeight / 2 - e.pageY) / 60;

        section.style.backgroundPosition =
            `${x}px ${y}px`;

    });

});