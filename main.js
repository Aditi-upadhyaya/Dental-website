// ===== DENTAL HEALTH CARE - MAIN JAVASCRIPT (TRANSFORMED) =====

document.addEventListener('DOMContentLoaded', function () {

  // ===== HEADER SCROLL (Glassmorphism) =====
  const header = document.querySelector('.header');
  if (header && !header.classList.contains('header-solid')) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  // ===== MOBILE MENU TOGGLE =====
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  const menuOverlay = document.querySelector('.menu-overlay');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('active');
      if (menuOverlay) menuOverlay.classList.toggle('active');
      document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    if (menuOverlay) {
      menuOverlay.addEventListener('click', function () {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
        menuOverlay.classList.remove('active');
        document.body.style.overflow = '';
      });
    }

    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
        if (menuOverlay) menuOverlay.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // ===== ACTIVE NAV LINK =====
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(function (link) {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ===== PARTICLE SYSTEM (Hero) =====
  const canvas = document.getElementById('particle-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationId;

    function resizeCanvas() {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    function createParticles() {
      particles = [];
      const count = Math.floor((canvas.width * canvas.height) / 12000);
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          r: Math.random() * 3 + 1,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          opacity: Math.random() * 0.5 + 0.2
        });
      }
    }
    createParticles();

    function animateParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(function (p) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, ' + p.opacity + ')';
        ctx.fill();
      });
      // Connect nearby particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          var dx = particles[i].x - particles[j].x;
          var dy = particles[i].y - particles[j].y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = 'rgba(255, 255, 255, ' + (0.15 * (1 - dist / 100)) + ')';
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      animationId = requestAnimationFrame(animateParticles);
    }
    animateParticles();
  }

  // ===== STAGGERED HERO TEXT ANIMATION =====
  const heroTitle = document.querySelector('.hero h1');
  if (heroTitle) {
    const text = heroTitle.innerHTML;
    // Split into words preserving HTML tags
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = text;
    const words = [];
    function extractWords(node) {
      node.childNodes.forEach(function (child) {
        if (child.nodeType === 3) {
          var parts = child.textContent.split(' ');
          parts.forEach(function (part, i) {
            if (part.trim()) {
              words.push({ type: 'text', value: part });
            }
            if (i < parts.length - 1) words.push({ type: 'space' });
          });
        } else if (child.nodeType === 1) {
          words.push({ type: 'html', value: child.outerHTML });
        }
      });
    }
    extractWords(tempDiv);

    let delay = 0;
    let html = '';
    words.forEach(function (w) {
      if (w.type === 'text') {
        html += '<span class="word" style="animation-delay:' + delay + 's">' + w.value + '</span>';
        delay += 0.1;
      } else if (w.type === 'space') {
        html += ' ';
      } else if (w.type === 'html') {
        html += '<span class="word" style="animation-delay:' + delay + 's">' + w.value + '</span>';
        delay += 0.1;
      }
    });
    heroTitle.innerHTML = html;
  }

  // ===== TYPING EFFECT for hero subtitle =====
  const heroSubtitle = document.querySelector('.hero .typing-text');
  if (heroSubtitle) {
    const fullText = heroSubtitle.textContent;
    heroSubtitle.textContent = '';
    heroSubtitle.innerHTML = '<span class="typed-text"></span><span class="typing-cursor"></span>';
    const typedEl = heroSubtitle.querySelector('.typed-text');
    let charIndex = 0;
    setTimeout(function typeWriter() {
      if (charIndex < fullText.length) {
        typedEl.textContent += fullText.charAt(charIndex);
        charIndex++;
        setTimeout(typeWriter, 30);
      }
    }, 1200);
  }

  // ===== PARALLAX SCROLLING =====
  const parallaxElements = document.querySelectorAll('[data-parallax]');
  if (parallaxElements.length > 0) {
    window.addEventListener('scroll', function () {
      const scrollY = window.scrollY;
      parallaxElements.forEach(function (el) {
        const speed = parseFloat(el.getAttribute('data-parallax')) || 0.3;
        el.style.transform = 'translateY(' + (scrollY * speed) + 'px)';
      });
    });
  }

  // ===== RIPPLE EFFECT ON BUTTONS =====
  document.querySelectorAll('.btn').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      const rect = btn.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      const size = Math.max(rect.width, rect.height);
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
      btn.appendChild(ripple);
      setTimeout(function () { ripple.remove(); }, 600);
    });
  });

  // ===== TOAST NOTIFICATIONS =====
  window.showToast = function (message, type) {
    type = type || 'success';
    var container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    var toast = document.createElement('div');
    toast.className = 'toast ' + type;
    var icon = type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle';
    toast.innerHTML = '<i class="fas ' + icon + ' toast-icon"></i><span class="toast-message">' + message + '</span>';
    container.appendChild(toast);
    setTimeout(function () {
      toast.classList.add('removing');
      setTimeout(function () { toast.remove(); }, 300);
    }, 4000);
  };

  // ===== SCROLL ANIMATIONS =====
  const animateElements = document.querySelectorAll('.animate-on-scroll');
  if (animateElements.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    animateElements.forEach(function (el) { observer.observe(el); });
  } else {
    animateElements.forEach(function (el) { el.classList.add('visible'); });
  }

  // ===== STAGGERED CARD ANIMATIONS =====
  const staggerGroups = document.querySelectorAll('.features-grid, .services-grid, .doctors-grid, .testimonials-grid');
  staggerGroups.forEach(function (group) {
    const items = group.querySelectorAll('.card, .testimonial-card');
    items.forEach(function (item, i) {
      item.classList.add('stagger-item');
      item.style.animationDelay = (i * 0.12) + 's';
    });
  });

  if ('IntersectionObserver' in window) {
    const staggerObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          staggerObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.stagger-item').forEach(function (el) { staggerObserver.observe(el); });
  } else {
    document.querySelectorAll('.stagger-item').forEach(function (el) { el.classList.add('visible'); });
  }

  // ===== STATS COUNTER ANIMATION =====
  const counters = document.querySelectorAll('[data-counter]');
  if (counters.length > 0 && 'IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (c) { counterObserver.observe(c); });
  }

  function animateCounter(element) {
    var target = parseInt(element.getAttribute('data-counter'), 10);
    var suffix = element.getAttribute('data-suffix') || '';
    var duration = 2000;
    var startTime = null;
    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var current = Math.floor(progress * target);
      element.textContent = current.toLocaleString() + suffix;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        element.textContent = target.toLocaleString() + suffix;
      }
    }
    requestAnimationFrame(step);
  }

  // ===== FAQ ACCORDION =====
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(function (item) {
    var q = item.querySelector('.faq-question');
    if (q) {
      q.addEventListener('click', function () {
        var isActive = item.classList.contains('active');
        faqItems.forEach(function (o) { o.classList.remove('active'); });
        if (!isActive) item.classList.add('active');
      });
    }
  });

  // ===== MODAL =====
  document.querySelectorAll('[data-modal]').forEach(function (trigger) {
    trigger.addEventListener('click', function (e) {
      e.preventDefault();
      var modal = document.getElementById(trigger.getAttribute('data-modal'));
      if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  document.querySelectorAll('.modal-overlay').forEach(function (overlay) {
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay || e.target.classList.contains('modal-close')) {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay.active').forEach(function (o) {
        o.classList.remove('active');
        document.body.style.overflow = '';
      });
    }
  });

  // ===== CAPTCHA =====
  function generateCaptcha(display) {
    var n1 = Math.floor(Math.random() * 9) + 1;
    var n2 = Math.floor(Math.random() * 9) + 1;
    display.textContent = n1 + ' + ' + n2;
    display.dataset.answer = n1 + n2;
  }

  document.querySelectorAll('.captcha-display').forEach(function (d) { generateCaptcha(d); });

  document.querySelectorAll('.captcha-refresh').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var d = btn.parentElement.querySelector('.captcha-display');
      if (d) generateCaptcha(d);
    });
  });

  // ===== FORM VALIDATION =====
  window.validateForm = function (form) {
    var isValid = true;
    form.querySelectorAll('[required]').forEach(function (field) {
      field.classList.remove('error');
      if (!field.value.trim()) {
        field.classList.add('error');
        isValid = false;
      } else if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
        field.classList.add('error');
        isValid = false;
      } else if (field.type === 'tel' && field.value.replace(/\D/g, '').length < 10) {
        field.classList.add('error');
        isValid = false;
      }
    });

    var captchaInput = form.querySelector('.captcha-input');
    var captchaDisplay = form.querySelector('.captcha-display');
    if (captchaInput && captchaDisplay && captchaInput.value.trim() !== captchaDisplay.dataset.answer) {
      captchaInput.classList.add('error');
      isValid = false;
    }

    var consent = form.querySelector('.consent-checkbox');
    if (consent && !consent.checked) {
      isValid = false;
      consent.parentElement.style.color = '#e74c3c';
      setTimeout(function () { consent.parentElement.style.color = ''; }, 2000);
    }

    return isValid;
  };

  document.querySelectorAll('form[data-form]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (window.validateForm(form)) {
        // Check if this is the testimonial form
        var testimonialGrid = document.getElementById('testimonialsGrid');
        if (testimonialGrid) {
          var nameField = form.querySelector('input[type="text"]');
          var treatmentField = form.querySelector('select');
          var ratingField = form.querySelectorAll('select')[1];
          var textArea = form.querySelector('textarea');

          if (nameField && treatmentField && ratingField && textArea) {
            var name = nameField.value.trim();
            var treatment = treatmentField.value;
            var rating = parseInt(ratingField.value, 10);
            var text = textArea.value.trim();
            var now = new Date();
            var dateStr = now.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
            var timestamp = now.toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });

            // Determine category from treatment
            var category = 'general';
            var treatLower = treatment.toLowerCase();
            if (treatLower.includes('smile')) category = 'smile';
            else if (treatLower.includes('root') || treatLower.includes('rct')) category = 'rct';
            else if (treatLower.includes('implant')) category = 'implant';
            else if (treatLower.includes('aesthetic') || treatLower.includes('whiten') || treatLower.includes('veneer')) category = 'aesthetic';

            // Build initials
            var initials = name.split(' ').map(function(w) { return w.charAt(0).toUpperCase(); }).join('').substring(0, 2);

            // Build stars
            var starsHtml = '';
            for (var s = 0; s < 5; s++) {
              starsHtml += s < rating ? '<i class="fas fa-star"></i>' : '<i class="far fa-star" style="opacity:0.4;"></i>';
            }

            // Create card
            var card = document.createElement('div');
            card.className = 'testimonial-card new-testimonial';
            card.setAttribute('data-category', category);
            card.innerHTML = '<div class="stars">' + starsHtml + '</div>' +
              '<p class="testimonial-text">"' + text.replace(/</g, '&lt;') + '"</p>' +
              '<div class="testimonial-author">' +
                '<div class="testimonial-avatar">' + initials + '</div>' +
                '<div>' +
                  '<h5>' + name.replace(/</g, '&lt;') + '</h5>' +
                  '<small>' + treatment.replace(/</g, '&lt;') + ' | ' + dateStr + '</small>' +
                  '<br><small style="color:#888; font-size:11px;">Submitted: ' + timestamp + '</small>' +
                '</div>' +
              '</div>';

            // Insert at top
            testimonialGrid.insertBefore(card, testimonialGrid.firstChild);

            // Scroll to the new testimonial
            card.scrollIntoView({ behavior: 'smooth', block: 'center' });

            // Remove highlight after animation settles
            setTimeout(function() { card.classList.add('settled'); }, 3000);
          }
        }

        if (window.showToast) {
          window.showToast('Form submitted successfully! We will contact you soon.', 'success');
        }
        var successMessage = form.querySelector('.form-success');
        if (successMessage) {
          successMessage.style.display = 'block';
          successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        form.reset();
        var cd = form.querySelector('.captcha-display');
        if (cd) generateCaptcha(cd);
        setTimeout(function () { if (successMessage) successMessage.style.display = 'none'; }, 5000);
      } else {
        if (window.showToast) {
          window.showToast('Please fill in all required fields correctly.', 'error');
        }
      }
    });
  });

  // ===== DOCTOR SEARCH/FILTER =====
  var doctorSearch = document.getElementById('doctorSearch');
  if (doctorSearch) {
    var doctorCards = document.querySelectorAll('.doctor-card');
    var filterChips = document.querySelectorAll('.filter-chip');

    function filterDoctors() {
      var query = doctorSearch.value.toLowerCase();
      var activeFilter = document.querySelector('.filter-chip.active');
      var filterValue = activeFilter ? activeFilter.getAttribute('data-filter') : 'all';

      doctorCards.forEach(function (card) {
        var name = card.querySelector('h4').textContent.toLowerCase();
        var specialty = card.querySelector('.doctor-specialty').textContent.toLowerCase();
        var tags = card.getAttribute('data-tags') ? card.getAttribute('data-tags').toLowerCase() : '';
        var matchesSearch = name.includes(query) || specialty.includes(query);
        var matchesFilter = filterValue === 'all' || tags.includes(filterValue.toLowerCase());
        card.style.display = (matchesSearch && matchesFilter) ? '' : 'none';
      });
    }

    doctorSearch.addEventListener('input', filterDoctors);
    filterChips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        filterChips.forEach(function (c) { c.classList.remove('active'); });
        chip.classList.add('active');
        filterDoctors();
      });
    });
  }

  // ===== APPOINTMENT STEPS =====
  var stepButtons = document.querySelectorAll('[data-step]');
  var stepPanels = document.querySelectorAll('.step-panel');
  var stepIndicators = document.querySelectorAll('.steps-indicator .step');

  window.goToStep = function (stepNum) {
    stepPanels.forEach(function (panel, i) {
      panel.style.display = (i + 1 === stepNum) ? 'block' : 'none';
    });
    stepIndicators.forEach(function (ind, i) {
      ind.classList.remove('active', 'completed');
      if (i + 1 < stepNum) ind.classList.add('completed');
      else if (i + 1 === stepNum) ind.classList.add('active');
    });
    var section = document.querySelector('.appointment-section');
    if (section) {
      window.scrollTo({ top: section.offsetTop - 100, behavior: 'smooth' });
    }
  };

  stepButtons.forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var step = parseInt(btn.getAttribute('data-step'), 10);
      if (btn.classList.contains('btn-next')) {
        var currentPanel = stepPanels[step - 2];
        if (currentPanel) {
          var valid = true;
          currentPanel.querySelectorAll('[required]').forEach(function (field) {
            field.classList.remove('error');
            if (!field.value.trim()) { field.classList.add('error'); valid = false; }
            if (field.type === 'email' && field.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) { field.classList.add('error'); valid = false; }
            if (field.type === 'tel' && field.value.trim() && field.value.replace(/\D/g, '').length < 10) { field.classList.add('error'); valid = false; }
          });
          // Check captcha in current panel
          var captchaInput = currentPanel.querySelector('.captcha-input');
          var captchaDisplay = currentPanel.querySelector('.captcha-display');
          if (captchaInput && captchaDisplay && captchaInput.value.trim() !== captchaDisplay.dataset.answer) {
            captchaInput.classList.add('error');
            valid = false;
          }
          // Check consent checkbox in current panel
          var consent = currentPanel.querySelector('.consent-checkbox');
          if (consent && !consent.checked) {
            valid = false;
            consent.parentElement.style.color = '#e74c3c';
            setTimeout(function () { consent.parentElement.style.color = ''; }, 3000);
            if (window.showToast) window.showToast('Please accept the consent checkbox to continue.', 'error');
          }
          if (!valid) return;
        }
      }
      window.goToStep(step);

      // Confetti on step 4
      if (step === 4 && window.fireConfetti) {
        setTimeout(window.fireConfetti, 300);
      }
    });
  });

  // ===== CONFETTI =====
  window.fireConfetti = function () {
    var colors = ['#004d54', '#28b5c4', '#fbbf24', '#ffffff', '#27ae60'];
    for (var i = 0; i < 50; i++) {
      (function (index) {
        setTimeout(function () {
          var piece = document.createElement('div');
          piece.className = 'confetti-piece';
          piece.style.left = Math.random() * 100 + '%';
          piece.style.background = colors[Math.floor(Math.random() * colors.length)];
          piece.style.animationDuration = (2 + Math.random() * 2) + 's';
          piece.style.animationDelay = (Math.random() * 0.5) + 's';
          piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
          document.body.appendChild(piece);
          setTimeout(function () { piece.remove(); }, 4000);
        }, index * 20);
      })(i);
    }
  };

  // ===== SERVICE FILTER =====
  var serviceFilter = document.getElementById('serviceFilter');
  if (serviceFilter) {
    serviceFilter.querySelectorAll('.filter-chip').forEach(function (chip) {
      chip.addEventListener('click', function () {
        serviceFilter.querySelectorAll('.filter-chip').forEach(function (c) { c.classList.remove('active'); });
        chip.classList.add('active');
        var filter = chip.getAttribute('data-filter');
        document.querySelectorAll('.service-detail-card').forEach(function (card) {
          card.style.display = (filter === 'all' || card.getAttribute('data-category') === filter) ? '' : 'none';
        });
      });
    });
  }

  // ===== TESTIMONIAL FILTER =====
  document.querySelectorAll('#testimonialFilter .filter-chip').forEach(function (chip) {
    chip.addEventListener('click', function () {
      document.querySelectorAll('#testimonialFilter .filter-chip').forEach(function (c) { c.classList.remove('active'); });
      chip.classList.add('active');
      var filter = chip.getAttribute('data-filter');
      document.querySelectorAll('.testimonial-card').forEach(function (card) {
        card.style.display = (filter === 'all' || card.getAttribute('data-category') === filter) ? '' : 'none';
      });
    });
  });

  // ===== 3D CAROUSEL =====
  var carousel3d = document.querySelector('.carousel-3d');
  if (carousel3d) {
    var items = carousel3d.querySelectorAll('.carousel-3d-item');
    var dotsContainer = carousel3d.parentElement.querySelector('.carousel-3d-dots');
    var currentIdx = 0;

    // Create dots
    if (dotsContainer) {
      items.forEach(function (_, i) {
        var dot = document.createElement('button');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', function () { goToSlide3d(i); });
        dotsContainer.appendChild(dot);
      });
    }

    function goToSlide3d(idx) {
      if (idx < 0) idx = items.length - 1;
      if (idx >= items.length) idx = 0;
      currentIdx = idx;
      items.forEach(function (item, i) {
        item.classList.toggle('active', i === idx);
      });
      if (dotsContainer) {
        dotsContainer.querySelectorAll('button').forEach(function (d, i) {
          d.classList.toggle('active', i === idx);
        });
      }
    }

    var prevBtn = carousel3d.parentElement.querySelector('.carousel-3d-prev');
    var nextBtn = carousel3d.parentElement.querySelector('.carousel-3d-next');
    if (prevBtn) prevBtn.addEventListener('click', function () { goToSlide3d(currentIdx - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { goToSlide3d(currentIdx + 1); });

    // Autoplay
    var autoplay3d = setInterval(function () { goToSlide3d(currentIdx + 1); }, 5000);
    carousel3d.addEventListener('mouseenter', function () { clearInterval(autoplay3d); });
    carousel3d.addEventListener('mouseleave', function () {
      autoplay3d = setInterval(function () { goToSlide3d(currentIdx + 1); }, 5000);
    });

    // Swipe support
    var touchStartX = 0;
    carousel3d.addEventListener('touchstart', function (e) {
      touchStartX = e.touches[0].clientX;
    }, { passive: true });
    carousel3d.addEventListener('touchend', function (e) {
      var diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) {
        if (diff > 0) goToSlide3d(currentIdx + 1);
        else goToSlide3d(currentIdx - 1);
      }
    }, { passive: true });
  }

  // ===== BEFORE/AFTER SLIDER =====
  document.querySelectorAll('.ba-slider').forEach(function (slider) {
    var after = slider.querySelector('.ba-after');
    var handle = slider.querySelector('.ba-handle');
    var isDragging = false;

    function setPosition(x) {
      var rect = slider.getBoundingClientRect();
      var pos = Math.max(0, Math.min(100, ((x - rect.left) / rect.width) * 100));
      after.style.clipPath = 'polygon(0 0, ' + pos + '% 0, ' + pos + '% 100%, 0 100%)';
      handle.style.left = pos + '%';
    }

    slider.addEventListener('mousedown', function (e) { isDragging = true; setPosition(e.clientX); });
    document.addEventListener('mousemove', function (e) { if (isDragging) setPosition(e.clientX); });
    document.addEventListener('mouseup', function () { isDragging = false; });

    slider.addEventListener('touchstart', function (e) { isDragging = true; setPosition(e.touches[0].clientX); }, { passive: true });
    slider.addEventListener('touchmove', function (e) { if (isDragging) setPosition(e.touches[0].clientX); }, { passive: true });
    slider.addEventListener('touchend', function () { isDragging = false; });
  });

  // ===== BACK TO TOP =====
  var backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 400) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    });
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ===== VISITOR COUNTER =====
  var visitorCount = document.querySelector('.visitor-count');
  if (visitorCount) {
    var baseCount = 1547 + Math.floor(Math.random() * 200);
    visitorCount.textContent = baseCount.toLocaleString();
    setInterval(function () {
      if (Math.random() > 0.6) {
        baseCount++;
        visitorCount.textContent = baseCount.toLocaleString();
      }
    }, 5000);
  }

  // ===== SMOOTH SCROLL =====
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
      }
    });
  });

  // ===== DATE PICKER MIN DATE =====
  document.querySelectorAll('input[type="date"]').forEach(function (input) {
    input.setAttribute('min', new Date().toISOString().split('T')[0]);
  });

  // ===== PAGINATION =====
  document.querySelectorAll('.pagination button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.pagination button').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
    });
  });

  // ===== APPOINTMENT CONFIRMATION =====
  var confirmBtn = document.querySelector('[data-step="4"]');
  if (confirmBtn) {
    confirmBtn.addEventListener('click', function () {
      var service = document.getElementById('serviceSelect');
      var doctor = document.getElementById('doctorSelect');
      var date = document.getElementById('appointmentDate');
      var time = document.getElementById('appointmentTime');
      var nameInput = document.querySelector('#step-3 input[type="text"]');
      var phoneInput = document.querySelector('#step-3 input[type="tel"]');
      var emailInput = document.querySelector('#step-3 input[type="email"]');

      var setText = function (id, val) {
        var el = document.getElementById(id);
        if (el) el.textContent = val || '--';
      };

      setText('confirmService', service ? service.value : '');
      setText('confirmDoctor', doctor ? doctor.value : '');
      if (date && date.value) {
        try {
          setText('confirmDate', new Date(date.value).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }));
        } catch (e) { setText('confirmDate', date.value); }
      }
      setText('confirmTime', time ? time.value : '');
      setText('confirmName', nameInput ? nameInput.value : '');
      setText('confirmPhone', phoneInput ? phoneInput.value : '');
      setText('confirmEmail', emailInput ? emailInput.value : '');

      var refEl = document.getElementById('refId');
      if (refEl) refEl.textContent = Math.floor(100000 + Math.random() * 900000);

      if (window.showToast) {
        window.showToast('Appointment confirmed! Check your email for details.', 'success');
      }
    });
  }

  // ===== NEWSLETTER FORM =====
  document.querySelectorAll('.newsletter-form').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = form.querySelector('input').value.trim();
      if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (window.showToast) window.showToast('Successfully subscribed to our newsletter!', 'success');
        form.reset();
      } else {
        if (window.showToast) window.showToast('Please enter a valid email address.', 'error');
      }
    });
  });

  // ===== PATIENT PORTAL LOGIN =====
  var portalForm = document.getElementById('portalLoginForm');
  if (portalForm) {
    portalForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var userId = portalForm.querySelector('input[type="text"]').value.trim();
      var password = portalForm.querySelector('input[type="password"]').value.trim();
      if (userId && password) {
        if (window.showToast) window.showToast('Welcome back! Loading your patient dashboard...', 'success');
        portalForm.reset();
      } else {
        if (window.showToast) window.showToast('Please enter your credentials.', 'error');
      }
    });
  }

  // ===== ACCESSIBILITY PANEL TOGGLE =====
  var a11yToggle = document.querySelector('.accessibility-toggle');
  var a11yPanel = document.querySelector('.accessibility-panel');
  if (a11yToggle && a11yPanel) {
    a11yToggle.addEventListener('click', function () {
      a11yToggle.classList.toggle('active');
      a11yPanel.classList.toggle('active');
    });
  }

  // Font size buttons
  document.querySelectorAll('[data-fontsize-btn]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var size = btn.getAttribute('data-fontsize-btn');
      if (size === 'normal') {
        document.documentElement.removeAttribute('data-fontsize');
      } else {
        document.documentElement.setAttribute('data-fontsize', size);
      }
      document.querySelectorAll('[data-fontsize-btn]').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
    });
  });

});
