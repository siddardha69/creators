/**
 * CREATO - Interactive JavaScript Features
 * "Create weird. Grow loud."
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initCounters();
  initTiltEffect();
  initStickyNoteWiggle();
  initIdeaWall();
  initCommunityPage();
  initDashboard();
  initScrollReveal();
});

/* ==========================================
   1. NAVBAR & ACTIVE NAVIGATION
   ========================================== */
function initNavbar() {
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }

  // Active path highlight
  const currentPath = window.location.pathname;
  const pageName = currentPath.split('/').pop() || 'index.html';
  
  const links = document.querySelectorAll('.nav-links a, .sidebar-link');
  links.forEach(link => {
    const href = link.getAttribute('href');
    if (href === pageName || (pageName === 'index.html' && href === '#')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

/* ==========================================
   2. COUNTER ANIMATIONS (Landing Page Stats)
   ========================================== */
function initCounters() {
  const counters = document.querySelectorAll('.stat-number');
  if (counters.length === 0) return;

  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = parseInt(counter.getAttribute('data-target'), 10);
        const suffix = counter.getAttribute('data-suffix') || '';
        let count = 0;
        const duration = 2000; // 2s
        const increment = target / (duration / 16); // 60fps

        const updateCount = () => {
          count += increment;
          if (count < target) {
            counter.innerText = Math.floor(count) + suffix;
            requestAnimationFrame(updateCount);
          } else {
            counter.innerText = target + suffix;
          }
        };

        updateCount();
        observer.unobserve(counter);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => counterObserver.observe(counter));
}

/* ==========================================
   3. TILT EFFECT FOR CARDS (Neo-Brutalist Feel)
   ========================================== */
function initTiltEffect() {
  const cards = document.querySelectorAll('.creator-card, .brutal-card:not(.stat-card):not(.chart-card)');
  
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left; // x position within the element
      const y = e.clientY - rect.top;  // y position within the element
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      // Calculate rotation angles (-4 to 4 degrees)
      const rotateY = ((x - centerX) / centerX) * 4;
      const rotateX = -((y - centerY) / centerY) * 4;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translate(-2px, -2px)`;
    });

    card.addEventListener('mouseleave', () => {
      // Return to original state (or default rotation if specified)
      card.style.transform = '';
    });
  });
}

/* ==========================================
   4. STICKY NOTE WIGGLE
   ========================================== */
function initStickyNoteWiggle() {
  const stickyNotes = document.querySelectorAll('.doodle-note');
  stickyNotes.forEach(note => {
    note.addEventListener('mouseenter', () => {
      note.classList.add('wiggle-effect');
    });
    note.addEventListener('mouseleave', () => {
      note.classList.remove('wiggle-effect');
    });
  });
}

/* ==========================================
   5. IDEA WALL PAGE FUNCTIONALITY
   ========================================== */
function initIdeaWall() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const searchInput = document.getElementById('idea-search');
  const ideaNotes = document.querySelectorAll('.idea-note');

  if (ideaNotes.length === 0) return;

  // Favorite toggle
  ideaNotes.forEach(note => {
    const favIcon = note.querySelector('.favorite-icon');
    if (favIcon) {
      favIcon.addEventListener('click', (e) => {
        e.stopPropagation(); // Stop trigger card effects
        favIcon.innerText = favIcon.innerText === '☆' ? '★' : '☆';
        favIcon.style.color = favIcon.innerText === '★' ? 'var(--red)' : '';
        
        // Bounce animation on heart
        favIcon.animate([
          { transform: 'scale(1)' },
          { transform: 'scale(1.4)' },
          { transform: 'scale(1)' }
        ], { duration: 200 });
      });
    }
  });

  // Filtering function
  const filterIdeas = () => {
    const activeCategory = document.querySelector('.filter-btn.active')?.dataset.category || 'all';
    const searchQuery = searchInput?.value.toLowerCase() || '';

    ideaNotes.forEach(note => {
      const noteCategory = note.dataset.category;
      const noteText = note.innerText.toLowerCase();
      
      const matchesCategory = activeCategory === 'all' || noteCategory === activeCategory;
      const matchesSearch = noteText.includes(searchQuery);

      if (matchesCategory && matchesSearch) {
        note.style.display = 'flex';
      } else {
        note.style.display = 'none';
      }
    });
  };

  // Filter click handlers
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active', 'btn-yellow'));
      filterButtons.forEach(b => b.classList.add('btn-white'));
      
      btn.classList.add('active', 'btn-yellow');
      btn.classList.remove('btn-white');
      filterIdeas();
    });
  });

  // Search input handler
  if (searchInput) {
    searchInput.addEventListener('input', filterIdeas);
  }
}

/* ==========================================
   6. COMMUNITY PAGE FUNCTIONALITY
   ========================================== */
function initCommunityPage() {
  const followButtons = document.querySelectorAll('.connect-btn');
  const searchInput = document.getElementById('creator-search');
  const creatorCards = document.querySelectorAll('.directory-grid .creator-card');

  if (followButtons.length > 0) {
    followButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.innerText === 'Connect') {
          btn.innerText = 'Connected! ✓';
          btn.classList.remove('btn-yellow');
          btn.classList.add('btn-green');
        } else {
          btn.innerText = 'Connect';
          btn.classList.remove('btn-green');
          btn.classList.add('btn-yellow');
        }
      });
    });
  }

  // Live search in directory
  if (searchInput && creatorCards.length > 0) {
    searchInput.addEventListener('input', () => {
      const query = searchInput.value.toLowerCase();
      creatorCards.forEach(card => {
        const text = card.innerText.toLowerCase();
        if (text.includes(query)) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  }
}

/* ==========================================
   7. CONTENT DASHBOARD FUNCTIONALITY
   ========================================== */
function initDashboard() {
  const progressFills = document.querySelectorAll('.progress-bar-fill');
  
  // Set progress bars dynamically based on data attribute
  progressFills.forEach(fill => {
    const progress = fill.getAttribute('data-progress');
    if (progress) {
      setTimeout(() => {
        fill.style.width = `${progress}%`;
      }, 300);
    }
  });

  // Interactive Content Cards (Drag Style Hover & Complete Status toggle)
  const contentCards = document.querySelectorAll('.content-card');
  contentCards.forEach(card => {
    const statusBadge = card.querySelector('.brutal-badge');
    const fill = card.querySelector('.progress-bar-fill');
    
    // Toggle status on card click for a highly playful experience
    card.addEventListener('click', (e) => {
      if (e.target.closest('a') || e.target.closest('button')) return;

      if (statusBadge && fill) {
        const isDone = statusBadge.innerText.trim() === 'DONE';
        if (isDone) {
          statusBadge.innerText = 'IN PROGRESS';
          statusBadge.className = 'brutal-badge bg-blue';
          fill.style.width = '40%';
          fill.setAttribute('data-progress', '40');
        } else {
          statusBadge.innerText = 'DONE';
          statusBadge.className = 'brutal-badge bg-green';
          fill.style.width = '100%';
          fill.setAttribute('data-progress', '100');
        }
        
        // Bounce card
        card.animate([
          { transform: 'translateY(0)' },
          { transform: 'translateY(-10px)' },
          { transform: 'translateY(0)' }
        ], { duration: 300, easing: 'ease-out' });
      }
    });
  });
}

/* ==========================================
   8. SCROLL REVEAL ANIMATIONS
   ========================================== */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.brutal-card, .section-header, .stat-card, .hero-content');
  if (revealElements.length === 0) return;

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
    revealObserver.observe(el);
  });
}
