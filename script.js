let scrollY = 0;
let current = 0;
let ease = 0.08;

const bgLayer = document.querySelector(".bg-layer");
const headline = document.querySelector(".headline");
const description = document.querySelector(".description");
const cinematic = document.querySelector(".cinematic");
const progressBar = document.querySelector(".progress-bar");

function lerp(start, end, factor) {
    return start + (end - start) * factor;
}

function animate() {
    current = lerp(current, scrollY, ease);

    const sectionTop = cinematic.offsetTop;
    const sectionHeight = cinematic.offsetHeight - window.innerHeight;
    const progress = (current - sectionTop) / sectionHeight;

    // Update scroll progress bar
    const totalHeight = document.body.scrollHeight - window.innerHeight;
    progressBar.style.width = (scrollY / totalHeight) * 100 + "%";

    if (progress >= 0 && progress <= 1) {

        // Background zoom
        const scale = 1 + progress * 0.4;
        bgLayer.style.transform = `scale(${scale})`;

        // Text reveal
        headline.style.transform = `translateY(${100 - progress*100}px)`;
        headline.style.opacity = progress;

        description.style.transform = `translateY(${120 - progress*100}px)`;
        description.style.opacity = progress;
    }

    requestAnimationFrame(animate);
}

window.addEventListener("scroll", () => {
    scrollY = window.scrollY;
});

animate();

/* COUNTERS */
const counters = document.querySelectorAll(".counter");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counter = entry.target;
            const target = +counter.getAttribute("data-target");

            let count = 0;
            const increment = target / 200;

            const updateCount = () => {
                count += increment;
                if (count < target) {
                    counter.innerText = Math.ceil(count);
                    requestAnimationFrame(updateCount);
                } else {
                    counter.innerText = target;
                }
            };

            updateCount();
            observer.unobserve(counter);
        }
    });
}, { threshold: 0.6 });

counters.forEach(counter => observer.observe(counter));