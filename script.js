// Toggle menu untuk mobile
const menuToggle = document.querySelector(".menu-toggle");
const navmenu = document.querySelector(".navmenu");

menuToggle.addEventListener("click", () => {
  navmenu.classList.toggle("active");
});

// Smooth Scroll dengan fade-out + fade-in
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));

    // Tambahkan efek fade-out
    document.body.classList.add("fade-out");

    setTimeout(() => {
      target.scrollIntoView({ behavior: "smooth" });

      // Setelah scroll, aktifkan fade-in
      setTimeout(() => {
        document.body.classList.remove("fade-out");
        document.body.classList.add("fade-in");

        setTimeout(() => {
          document.body.classList.remove("fade-in");
        }, 200); // reset agar bisa dipakai lagi
      }, 400);
    }, 300);

    navmenu.classList.remove("active");
  });
});


// Animate Skills
const skillBars = document.querySelectorAll(".progress-bar");
const observerSkills = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      let bar = entry.target;
      let target = bar.getAttribute("data-percent");
      let count = 0;
      let interval = setInterval(() => {
        if (count >= target) {
          clearInterval(interval);
        } else {
          count++;
          bar.style.width = count + "%";
          bar.textContent = count + "%";
        }
      }, 20);
      observerSkills.unobserve(bar);
    }
  });
}, { threshold: 0.5 });

skillBars.forEach(bar => observerSkills.observe(bar));

const reveals = document.querySelectorAll(".fade-in, .slide-up, .zoom-in");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

reveals.forEach(el => observer.observe(el));
