window.addEventListener('DOMContentLoaded', () => {
  
  // --- HEADER & SCROLL STATE ---
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }, { passive: true });

  // --- MOBILE MENU TOGGLE ---
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  // Close menu when clicking navigation links
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });

  // --- GENERIC ACCORDION COMPONENT ---
  const accordionHeaders = document.querySelectorAll('.accordion-header');
  
  // Calculate and set initial height for pre-activated accordion items
  document.querySelectorAll('.accordion-item.active').forEach(item => {
    const content = item.querySelector('.accordion-content');
    if (content) {
      content.style.maxHeight = content.scrollHeight + 'px';
    }
  });

  accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const content = item.querySelector('.accordion-content');
      const isAlreadyActive = item.classList.contains('active');
      
      // Close all other items in this specific accordion
      const accordion = item.parentElement;
      accordion.querySelectorAll('.accordion-item').forEach(otherItem => {
        otherItem.classList.remove('active');
        const otherContent = otherItem.querySelector('.accordion-content');
        if (otherContent) {
          otherContent.style.maxHeight = null;
        }
      });
      
      // If the clicked item wasn't active, expand it
      if (!isAlreadyActive) {
        item.classList.add('active');
        content.style.maxHeight = content.scrollHeight + 'px';
      }
    });
  });

  // Recalculate accordion height on window resize to ensure correct rendering
  window.addEventListener('resize', () => {
    document.querySelectorAll('.accordion-item.active').forEach(item => {
      const content = item.querySelector('.accordion-content');
      if (content) {
        content.style.maxHeight = content.scrollHeight + 'px';
      }
    });
  });

  // --- REVEAL ON SCROLL ANIMATIONS (with stagger) ---
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Add stagger delay based on index within viewport
        const delay = index * 80; // 80ms stagger
        setTimeout(() => {
          entry.target.classList.add('active');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -30px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // --- NAV LINK HIGH LIGHT ON SCROLL ---
  const sections = document.querySelectorAll('section[id], header[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, {
    threshold: 0.25,
    rootMargin: '-80px 0px -55% 0px'
  });

  sections.forEach(sec => sectionObserver.observe(sec));

  // --- CONSULTATION FORM VALIDATION ---
  const consultationForm = document.getElementById('consultationForm');
  const formSuccess = document.getElementById('formSuccess');

  if (consultationForm) {
    consultationForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      // Validate Full Name
      const fullName = document.getElementById('fullName');
      const fullNameError = document.getElementById('fullNameError');
      if (fullName.value.trim() === '') {
        showError(fullName, fullNameError, 'El nombre completo es requerido.');
        isValid = false;
      } else {
        clearError(fullName, fullNameError);
      }

      // Validate Email
      const email = document.getElementById('email');
      const emailError = document.getElementById('emailError');
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (email.value.trim() === '') {
        showError(email, emailError, 'El correo electrónico es requerido.');
        isValid = false;
      } else if (!emailRegex.test(email.value.trim())) {
        showError(email, emailError, 'Ingresa un correo electrónico válido.');
        isValid = false;
      } else {
        clearError(email, emailError);
      }

      // Validate Phone
      const phone = document.getElementById('phone');
      const phoneError = document.getElementById('phoneError');
      if (phone.value.trim() === '') {
        showError(phone, phoneError, 'El número de teléfono es requerido.');
        isValid = false;
      } else {
        clearError(phone, phoneError);
      }

      // Validate Service Dropdown
      const service = document.getElementById('service');
      const serviceError = document.getElementById('serviceError');
      if (service.value === '') {
        showError(service, serviceError, 'Por favor, selecciona un servicio.');
        isValid = false;
      } else {
        clearError(service, serviceError);
      }

      // Validate Message
      const message = document.getElementById('message');
      const messageError = document.getElementById('messageError');
      if (message.value.trim() === '') {
        showError(message, messageError, 'Escribe un breve mensaje describiendo tus necesidades.');
        isValid = false;
      } else {
        clearError(message, messageError);
      }

      // If valid, submit form
      if (isValid) {
        const serviceText = service.options[service.selectedIndex].text;
        const whatsappMsg = encodeURIComponent(
          `*Consulta desde SUNNIX*\n\n` +
          `*Nombre:* ${fullName.value.trim()}\n` +
          `*Email:* ${email.value.trim()}\n` +
          `*Teléfono:* ${phone.value.trim()}\n` +
          `*Servicio:* ${serviceText}\n\n` +
          `*Mensaje:*\n${message.value.trim()}`
        );
        const whatsappUrl = `https://wa.me/5493813045007?text=${whatsappMsg}`;

        consultationForm.reset();
        formSuccess.style.display = 'flex';
        document.querySelectorAll('.form-control').forEach(el => el.classList.remove('error'));

        window.open(whatsappUrl, '_blank');
        formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });

        setTimeout(() => { formSuccess.style.display = 'none'; }, 6000);
      }
    });

    // Clear validation error on user typing
    const formControls = consultationForm.querySelectorAll('.form-control');
    formControls.forEach(control => {
      control.addEventListener('input', () => {
        if (control.classList.contains('error')) {
          const errorSpan = document.getElementById(control.id + 'Error');
          if (control.value.trim() !== '') {
            clearError(control, errorSpan);
          }
        }
      });

      control.addEventListener('change', () => {
        if (control.classList.contains('error') && control.value !== '') {
          const errorSpan = document.getElementById(control.id + 'Error');
          clearError(control, errorSpan);
        }
      });
    });
  }

  function showError(input, errorSpan, msg) {
    input.classList.add('error');
    if (errorSpan) {
      errorSpan.textContent = msg;
    }
  }

  function clearError(input, errorSpan) {
    input.classList.remove('error');
    if (errorSpan) {
      errorSpan.textContent = '';
    }
  }

  // --- NEWSLETTER FORM SUBMIT ---
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = newsletterForm.querySelector('.newsletter-input');
      alert(`¡Gracias por suscribirte! El correo ${emailInput.value} ha sido registrado en nuestro boletín.`);
      newsletterForm.reset();
    });
  }
});
