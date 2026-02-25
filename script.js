// ===== PoliSci Hub – Interactive JavaScript =====

document.addEventListener('DOMContentLoaded', () => {

  // ===== MOBILE NAVIGATION =====
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const navOverlay = document.getElementById('navOverlay');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
    navOverlay.classList.toggle('show');
  });

  navOverlay.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
    navOverlay.classList.remove('show');
  });

  // Close mobile nav on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
      navOverlay.classList.remove('show');
    });
  });

  // ===== STICKY HEADER SCROLL =====
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
  });

  // ===== ACTIVE NAV LINK ON SCROLL =====
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-links a:not(.nav-cta)');

  function updateActiveNav() {
    const scrollPos = window.scrollY + 200;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        navItems.forEach(a => a.classList.remove('active'));
        const activeLink = document.querySelector(`.nav-links a[href="#${id}"]`);
        if (activeLink) activeLink.classList.add('active');
      }
    });
  }
  window.addEventListener('scroll', updateActiveNav);

  // ===== HERO PARTICLES =====
  const particlesContainer = document.getElementById('heroParticles');
  for (let i = 0; i < 30; i++) {
    const particle = document.createElement('div');
    particle.classList.add('hero-particle');
    particle.style.left = Math.random() * 100 + '%';
    particle.style.width = (Math.random() * 4 + 2) + 'px';
    particle.style.height = particle.style.width;
    particle.style.animationDuration = (Math.random() * 15 + 10) + 's';
    particle.style.animationDelay = (Math.random() * 10) + 's';
    particlesContainer.appendChild(particle);
  }

  // ===== STAT COUNTER ANIMATION =====
  const statNumbers = document.querySelectorAll('.stat-number');
  let statsCounted = false;

  function animateCounters() {
    statNumbers.forEach(stat => {
      const target = parseInt(stat.dataset.count);
      const duration = 2000;
      const start = performance.now();

      function updateCount(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        stat.textContent = Math.floor(target * eased).toLocaleString() + (target >= 100 ? '+' : '+');
        if (progress < 1) requestAnimationFrame(updateCount);
      }
      requestAnimationFrame(updateCount);
    });
  }

  // Observer for stats
  const statsObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !statsCounted) {
        statsCounted = true;
        animateCounters();
      }
    });
  }, { threshold: 0.5 });

  const statsBar = document.querySelector('.stats-bar');
  if (statsBar) statsObserver.observe(statsBar);

  // ===== SEMESTER TABS =====
  const semesterTabs = document.querySelectorAll('.semester-tab');
  const semesterContents = document.querySelectorAll('.semester-content');

  semesterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      semesterTabs.forEach(t => t.classList.remove('active'));
      semesterContents.forEach(c => c.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(tab.dataset.semester).classList.add('active');
    });
  });

  // ===== INTERACTIVE ZONE TABS =====
  const interactiveTabs = document.querySelectorAll('.interactive-tab');
  const interactivePanels = document.querySelectorAll('.interactive-panel');

  interactiveTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      interactiveTabs.forEach(t => t.classList.remove('active'));
      interactivePanels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(tab.dataset.panel).classList.add('active');
    });
  });

  // ===== QUIZ ENGINE =====
  const quizQuestions = [
    {
      question: "Who is known as the 'Father of Political Science'?",
      options: ["Plato", "Aristotle", "Machiavelli", "John Locke"],
      correct: 1
    },
    {
      question: "Which article of the Indian Constitution abolishes untouchability?",
      options: ["Article 14", "Article 15", "Article 17", "Article 19"],
      correct: 2
    },
    {
      question: "The concept of 'Separation of Powers' was given by:",
      options: ["Rousseau", "Montesquieu", "Hobbes", "Bentham"],
      correct: 1
    },
    {
      question: "Which country has a semi-presidential system of government?",
      options: ["United Kingdom", "United States", "France", "Japan"],
      correct: 2
    },
    {
      question: "The Non-Aligned Movement (NAM) was founded in which year?",
      options: ["1955", "1961", "1971", "1945"],
      correct: 1
    }
  ];

  let currentQuestion = 0;
  let score = 0;
  let answered = false;

  function renderQuiz() {
    const area = document.getElementById('quizQuestionArea');
    const progressFill = document.getElementById('quizProgressFill');
    const progressText = document.getElementById('quizProgressText');

    if (currentQuestion >= quizQuestions.length) {
      // Show results
      const percentage = Math.round((score / quizQuestions.length) * 100);
      progressFill.style.width = '100%';
      progressText.textContent = 'Complete!';

      let badge = '🌟';
      let title = 'Quiz Starter';
      if (percentage >= 40) { badge = '⚡'; title = 'Quick Thinker'; }
      if (percentage >= 80) { badge = '🏆'; title = 'Political Scholar'; }
      if (percentage === 100) { badge = '👑'; title = 'Perfect Score'; }

      area.innerHTML = `
        <div class="quiz-result">
          <div class="quiz-score">${score}/${quizQuestions.length}</div>
          <h3>${percentage >= 80 ? 'Outstanding!' : percentage >= 60 ? 'Well Done!' : 'Keep Learning!'}</h3>
          <p>You scored ${percentage}% — ${title}!</p>
          <button class="btn btn-primary" onclick="restartQuiz()" style="margin-top: var(--space-lg);">🔄 Try Again</button>
        </div>
      `;

      // Unlock badges
      const badges = document.querySelectorAll('#quizBadges .quiz-badge');
      badges.forEach(b => b.classList.add('locked'));
      if (percentage >= 20) badges[0].classList.remove('locked');
      if (percentage >= 40) badges[1].classList.remove('locked');
      if (percentage >= 80) badges[2].classList.remove('locked');
      if (percentage === 100) badges[3].classList.remove('locked');
      return;
    }

    const q = quizQuestions[currentQuestion];
    const progress = ((currentQuestion) / quizQuestions.length) * 100;
    progressFill.style.width = progress + '%';
    progressText.textContent = `Question ${currentQuestion + 1} of ${quizQuestions.length}`;

    const letters = ['A', 'B', 'C', 'D'];
    area.innerHTML = `
      <h3>${q.question}</h3>
      <div class="quiz-options">
        ${q.options.map((opt, i) => `
          <button class="quiz-option" data-index="${i}" onclick="selectAnswer(${i})">
            <span class="quiz-option-letter">${letters[i]}</span>
            <span>${opt}</span>
          </button>
        `).join('')}
      </div>
    `;
    answered = false;
  }

  window.selectAnswer = function(index) {
    if (answered) return;
    answered = true;

    const q = quizQuestions[currentQuestion];
    const options = document.querySelectorAll('.quiz-option');

    options.forEach((opt, i) => {
      opt.style.pointerEvents = 'none';
      if (i === q.correct) opt.classList.add('correct');
      if (i === index && i !== q.correct) opt.classList.add('incorrect');
    });

    if (index === q.correct) score++;

    setTimeout(() => {
      currentQuestion++;
      renderQuiz();
    }, 1200);
  };

  window.restartQuiz = function() {
    currentQuestion = 0;
    score = 0;
    const badges = document.querySelectorAll('#quizBadges .quiz-badge');
    badges.forEach(b => b.classList.add('locked'));
    renderQuiz();
  };

  renderQuiz();

  // ===== WORLD MAP INTERACTION =====
  const mapRegions = document.querySelectorAll('.map-region');
  const tooltip = document.getElementById('mapTooltip');
  const tooltipRegion = document.getElementById('tooltipRegion');
  const tooltipSystem = document.getElementById('tooltipSystem');
  const tooltipDetails = document.getElementById('tooltipDetails');

  mapRegions.forEach(region => {
    region.addEventListener('mouseenter', (e) => {
      tooltipRegion.textContent = region.dataset.region;
      tooltipSystem.textContent = region.dataset.system;
      tooltipDetails.textContent = region.dataset.details;
      tooltip.classList.add('show');
    });

    region.addEventListener('mousemove', (e) => {
      const wrapper = document.querySelector('.map-svg-wrapper');
      const rect = wrapper.getBoundingClientRect();
      tooltip.style.left = (e.clientX - rect.left + 15) + 'px';
      tooltip.style.top = (e.clientY - rect.top - 10) + 'px';
    });

    region.addEventListener('mouseleave', () => {
      tooltip.classList.remove('show');
    });
  });

  // ===== NEWSLETTER FORM =====
  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterSuccess = document.getElementById('newsletterSuccess');

  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('newsletterEmail').value;
    if (email) {
      newsletterForm.style.display = 'none';
      newsletterSuccess.classList.add('show');
    }
  });

  // ===== SCROLL REVEAL ANIMATION =====
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

  revealElements.forEach(el => revealObserver.observe(el));

  // ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const headerHeight = header.offsetHeight;
        const targetPos = target.offsetTop - headerHeight;
        window.scrollTo({ top: targetPos, behavior: 'smooth' });
      }
    });
  });

});
