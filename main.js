document.addEventListener("DOMContentLoaded", function () {

    // TYPED TEXT (only runs if .text exists)
    if (document.querySelector(".text")) {
        new Typed(".text", {
            strings: ["Frontend Developer", "Web Developer"],
            typeSpeed: 100,
            backSpeed: 100,
            backDelay: 1000,
            loop: true
        });
    }

    // WHATSAPP FORM
    window.sendWhatsApp = function () {
        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const message = document.getElementById("message").value;

        const phone = "919193969063";

        const text = `Hello, I am ${name}
Email: ${email}

${message}`;

        const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
        window.open(url, "_blank");
    };

    // HAMBURGER MENU
    const menuToggle = document.getElementById("menu-toggle");
    const navbar = document.getElementById("navbar");

    if (menuToggle && navbar) {
        menuToggle.addEventListener("click", () => {
            menuToggle.classList.toggle("active");
            navbar.classList.toggle("active");
        });

        // Close menu on link click (mobile)
        document.querySelectorAll(".navbar a").forEach(link => {
            link.addEventListener("click", () => {
                navbar.classList.remove("active");
                menuToggle.classList.remove("active");
            });
        });
    }
});

// skills

// Animate Technical Skills
const techSkills = document.querySelectorAll('.tech-skill');
techSkills.forEach(skill => {
  const bar = skill.querySelector('.progress-bar div');
  const target = skill.getAttribute('data-percent');
  let width = 0;
  const interval = setInterval(() => {
    width++;
    bar.style.width = width + '%';
    bar.textContent = width + '%';
    if(width >= target) clearInterval(interval);
  }, 20);
});

// Animate Professional Skills - Circular
const radials = document.querySelectorAll('.radial');
radials.forEach(radial => {
  const circle = radial.querySelector('.progress');
  const p = radial.querySelector('p');
  const target = radial.getAttribute('data-percent');
  let percent = 0;
  const circumference = 2 * Math.PI * 50; // r=50
  circle.style.strokeDasharray = circumference;
  circle.style.strokeDashoffset = circumference;

  const interval = setInterval(() => {
    percent++;
    const offset = circumference - (circumference * percent / 100);
    circle.style.strokeDashoffset = offset;
    p.textContent = percent + '%';
    if(percent >= target) clearInterval(interval);
  }, 20);
});



document.addEventListener("DOMContentLoaded", function () {

  // Typed.js, hamburger menu, WhatsApp, etc. here...

  // Skills animation (tech + radial circles)
  // ...your existing code ...

  // Radar Chart
  const ctx = document.getElementById('radarChart').getContext('2d');

  const radarChart = new Chart(ctx, {
      type: 'radar',
      data: {
          labels: [
              'HTML', 'CSS', 'Python', 'Django', 'SQL', 'React',
              'Communication', 'Teamwork', 'Problem Solving', 'Leadership'
          ],
          datasets: [{
              label: 'Skill Proficiency',
              data: [90, 85, 90, 88, 85, 80, 95, 90, 85, 80],
              backgroundColor: 'rgba(255,165,0,0.2)',
              borderColor: 'orange',
              borderWidth: 2,
              pointBackgroundColor: 'orange',
          }]
      },
      options: {
          responsive: true,
          maintainAspectRatio: false,
              layout: {
        padding: 20 // optional: add spacing around chart
    },
          scales: {
              r: {
                  angleLines: { color: '#1f2933' },
                  grid: { color: '#1f2933' },
                  pointLabels: { color: '#ededed', font: { size: 14 } },
                  suggestedMin: 0,
                  suggestedMax: 100
              }
          },
          plugins: {
              legend: { labels: { color: '#ededed' } },
              tooltip: {
                  backgroundColor: '#111827',
                  titleColor: 'aqua',
                  bodyColor: 'white'
              }
          }
      }
  });

});
