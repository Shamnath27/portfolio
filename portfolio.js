const toggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.site-nav');

toggle.addEventListener('click', () => {
  const opened = navigation.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(opened));
});

navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  });
});

document.querySelector('#contact-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent(data.get('subject'));
  const body = encodeURIComponent(
    `Hello Shamnath,\n\n${data.get('message')}\n\nFrom: ${data.get('name')} (${data.get('email')})`
  );
  window.location.href = `mailto:shamnath243@gmail.com?subject=${subject}&body=${body}`;
});

document.querySelectorAll('[data-copy-email]').forEach((button) => {
  button.addEventListener('click', async () => {
    const email = button.getAttribute('data-copy-email');
    if (!email) return;

    let copied = false;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(email);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied) {
      const helper = document.createElement('textarea');
      helper.value = email;
      helper.setAttribute('readonly', '');
      helper.style.position = 'absolute';
      helper.style.left = '-9999px';
      document.body.appendChild(helper);
      helper.select();
      copied = document.execCommand('copy');
      document.body.removeChild(helper);
    }

    if (copied) {
      const original = button.textContent;
      button.textContent = 'Copied ✓';
      button.classList.add('is-copied');
      setTimeout(() => {
        button.textContent = original;
        button.classList.remove('is-copied');
      }, 2200);
    }
  });
});

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

document.querySelectorAll('[data-carousel]').forEach((carousel) => {
  const slides = [...carousel.querySelectorAll('.slide')];
  const buttons = [...carousel.querySelectorAll('.slide-controls button')];
  if (!slides.length) return;

  let current = 0;
  let timer = null;

  const showSlide = (index) => {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      slide.classList.toggle('is-active', slideIndex === current);
    });
    buttons.forEach((button, buttonIndex) => {
      button.classList.toggle('is-active', buttonIndex === current);
    });
  };

  const stopAuto = () => {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  };

  const startAuto = () => {
    if (reduceMotion || slides.length < 2) return;
    stopAuto();
    timer = setInterval(() => showSlide(current + 1), 4500);
  };

  buttons.forEach((button, index) => {
    button.addEventListener('click', () => {
      showSlide(index);
      startAuto();
    });
  });

  carousel.addEventListener('mouseenter', stopAuto);
  carousel.addEventListener('mouseleave', startAuto);
  carousel.addEventListener('focusin', stopAuto);
  carousel.addEventListener('focusout', startAuto);

  startAuto();
});
