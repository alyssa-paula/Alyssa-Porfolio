document.addEventListener('DOMContentLoaded', function() {
  const themeToggle = document.getElementById('theme-toggle');
  const backToTop = document.getElementById('back-to-top');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const contactForm = document.getElementById('contact-form');
  
  const projectImages = [
    'assets/FinalAdvertisement-01_1766291052269.jpg',
    'assets/LILY_1766291052270.jpg',
    'assets/BROCHURECOTTONCANDY_1766291052272.jpg',
    'assets/CODEX_1766291052273.jpg',
    'assets/Explore_1766291052274.jpg',
    'assets/FINAL_MIDTERM_LOGO_1766291052275.png',
    'assets/Hackathon-01_1766291052276.jpg',
    'assets/MockUp_Branding_1766291052277.jpg',
    'assets/PARADOX_1766291052278.jpg',
    'assets/paulacodfinal_1766291052279.jpg',
    'assets/POSTER_1766291052280.png',
    'assets/ProductStrawberry-01_1766291052281.jpg',
    'assets/RIZAL_1766291052282.png',
    'assets/SOLOCODEQUEST-01_1766291052283.jpg',
    'assets/VRCADE_1766291052283.jpg'
  ];
  
  let currentImageIndex = 0;

  function initTheme() {
    const stored = localStorage.getItem('theme');
    const isDark = stored === 'dark';
    if (isDark) {
      document.body.classList.add('dark');
      themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
    }
  }

  function toggleTheme() {
    const isDark = document.body.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    themeToggle.innerHTML = isDark ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
  }

  function handleScroll() {
    if (window.scrollY > 400) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openLightbox(index) {
    currentImageIndex = index;
    lightboxImg.src = projectImages[index];
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  function prevImage() {
    currentImageIndex = currentImageIndex === 0 ? projectImages.length - 1 : currentImageIndex - 1;
    lightboxImg.src = projectImages[currentImageIndex];
  }

  function nextImage() {
    currentImageIndex = currentImageIndex === projectImages.length - 1 ? 0 : currentImageIndex + 1;
    lightboxImg.src = projectImages[currentImageIndex];
  }

  function validateForm(e) {
    e.preventDefault();
    
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const subject = document.getElementById('subject');
    const message = document.getElementById('message');
    
    let isValid = true;
    
    if (!name.value.trim() || name.value.trim().length < 2) {
      showError('name', 'Name must be at least 2 characters');
      isValid = false;
    } else {
      hideError('name');
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim() || !emailRegex.test(email.value)) {
      showError('email', 'Please enter a valid email address');
      isValid = false;
    } else {
      hideError('email');
    }
    
    if (!subject.value.trim() || subject.value.trim().length < 3) {
      showError('subject', 'Subject must be at least 3 characters');
      isValid = false;
    } else {
      hideError('subject');
    }
    
    if (!message.value.trim() || message.value.trim().length < 10) {
      showError('message', 'Message must be at least 10 characters');
      isValid = false;
    } else {
      hideError('message');
    }
    
    if (isValid) {
      const mailtoSubject = encodeURIComponent(subject.value);
      const mailtoBody = encodeURIComponent(
        `Hi Alyssa,\n\nMy name is ${name.value}.\n\n${message.value}\n\nBest regards,\n${name.value}\n\nReply to: ${email.value}`
      );
      window.location.href = `mailto:alyssapaulaponce9@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;
      
      contactForm.reset();
    }
  }

  function showError(field, message) {
    const errorEl = document.getElementById(field + '-error');
    errorEl.textContent = message;
    errorEl.classList.add('show');
  }

  function hideError(field) {
    const errorEl = document.getElementById(field + '-error');
    errorEl.classList.remove('show');
  }

  themeToggle.addEventListener('click', toggleTheme);
  window.addEventListener('scroll', handleScroll, { passive: true });
  backToTop.addEventListener('click', scrollToTop);
  contactForm.addEventListener('submit', validateForm);

  document.querySelectorAll('.project-item').forEach((item) => {
    item.addEventListener('click', function() {
      const index = parseInt(this.dataset.index);
      openLightbox(index);
    });
  });

  document.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
  document.querySelector('.lightbox-prev').addEventListener('click', prevImage);
  document.querySelector('.lightbox-next').addEventListener('click', nextImage);
  
  lightbox.addEventListener('click', function(e) {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', function(e) {
    if (!lightbox.classList.contains('active')) return;
    
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') prevImage();
    if (e.key === 'ArrowRight') nextImage();
  });

  initTheme();
});
