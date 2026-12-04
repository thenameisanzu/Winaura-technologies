/**
 * Winaura Technologies LLP — Main Interactive Script
 * Handles: Mobile More Drawer, FAQ Accordion, Insights Reader Modal, Contact Form Validation
 */

document.addEventListener('DOMContentLoaded', () => {
  /* ========================================================================
     1. Mobile Bottom Nav "More" Sheet
     ======================================================================== */
  const moreBtn = document.getElementById('mobileMoreBtn');
  const moreSheet = document.getElementById('mobileMoreSheet');
  const moreBackdrop = document.getElementById('mobileMoreBackdrop');

  function toggleMoreSheet(forceClose = false) {
    if (!moreBtn || !moreSheet || !moreBackdrop) return;
    const isOpen = forceClose ? false : !moreSheet.classList.contains('active');
    moreSheet.classList.toggle('active', isOpen);
    moreBackdrop.classList.toggle('active', isOpen);
    moreBtn.setAttribute('aria-expanded', String(isOpen));
  }

  if (moreBtn) {
    moreBtn.addEventListener('click', () => toggleMoreSheet());
  }
  if (moreBackdrop) {
    moreBackdrop.addEventListener('click', () => toggleMoreSheet(true));
  }

  /* ========================================================================
     2. FAQ Accordion
     ======================================================================== */
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');

      // Close others for a cleaner reading experience
      document.querySelectorAll('.faq-item.open').forEach((openItem) => {
        if (openItem !== item) {
          openItem.classList.remove('open');
          const q = openItem.querySelector('.faq-question');
          if (q) q.setAttribute('aria-expanded', 'false');
        }
      });

      item.classList.toggle('open', !isOpen);
      btn.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  /* ========================================================================
     3. Insights Article Modal Reader
     ======================================================================== */
  const articles = [
    {
      category: 'Artificial Intelligence',
      title: 'How Artificial Intelligence Is Transforming the Way Businesses Work',
      body: 'AI is changing how businesses operate, make decisions and serve customers. It can support content creation, customer enquiries, data analysis and repetitive tasks, helping teams use their time more effectively. Its value, however, depends on choosing the right applications. Businesses should consider accuracy, privacy, security and human oversight before adopting AI. The best starting point is a genuine business need—not the technology itself. Used thoughtfully, AI can support people, improve processes and create room for more valuable work.'
    },
    {
      category: 'Websites',
      title: 'What Makes a Business Website Effective?',
      body: 'An effective website combines clear messaging, intuitive navigation, professional design and reliable performance. Visitors should quickly understand what a business offers and how to take the next step. Mobile usability, accessibility, page speed, useful content and a solid technical foundation all matter. Search optimisation helps people discover the site, while clear calls to action guide them towards enquiries, bookings or purchases. A website is not simply an online brochure; it is an important business and communication tool that needs regular attention.'
    },
    {
      category: 'Search & SEO',
      title: 'SEO in the Age of AI: How Search Is Changing',
      body: 'Search is evolving as AI-powered experiences change how people discover and consume information. Keywords still matter, but visibility also depends on relevance, context, technical quality and genuinely useful content. Businesses should publish accurate information, organise pages clearly and demonstrate experience and credibility. Strong technical foundations—including mobile usability, secure connections and crawlability—remain essential. No single tactic guarantees visibility in AI-powered search. The priority is to become a useful, trustworthy and discoverable source for the audiences a business serves.'
    },
    {
      category: 'Digital Strategy',
      title: 'Why Every Business Needs a Digital Strategy',
      body: 'Having digital tools is not the same as having a digital strategy. A strategy connects websites, marketing, social media, e-commerce and automation to clear business objectives. It begins with understanding the current digital presence, customer needs and available resources. Businesses can then set priorities, select suitable technologies and measure outcomes. Without direction, organisations risk investing in platforms that do not work together or deliver meaningful results. Digital progress comes from choosing the right tools and using them with purpose.'
    },
    {
      category: 'Publishing',
      title: 'Digital Publishing: New Ways to Share Knowledge and Information',
      body: 'Digital publishing gives businesses, educators, authors and institutions new ways to share knowledge across geographical boundaries. E-books, EPUB files, digital magazines, interactive PDFs, reports and learning materials can make information easier to access and distribute. Professional publishing involves more than converting a document into a PDF: structure, typography, readability, layout, compatibility and distribution requirements all affect quality. The right format depends on the audience, purpose and channel. Well-produced digital publications help organisations communicate clearly and extend their content’s reach.'
    },
    {
      category: 'Automation',
      title: 'Business Automation: Turning Repetitive Work into Smarter Processes',
      body: 'Automation can reduce the time spent on repetitive tasks such as organising information, sending reminders, processing enquiries and preparing reports. AI-enabled tools can extend these capabilities by classifying requests, extracting information and supporting customer communication. Successful automation begins with understanding and improving the existing workflow. Automating a poorly designed process can accelerate the problem. Businesses should assess value, reliability, security and the need for human oversight. The goal is not to remove people from business, but to give them more time for work that requires judgement and personal interaction.'
    },
    {
      category: 'Marketing',
      title: 'Digital Marketing: Reaching the Right Audience',
      body: 'Digital marketing helps businesses connect with audiences through search, social media, content, email and online advertising. Each channel serves a different purpose: SEO supports organic discovery, paid campaigns create targeted reach, social media encourages engagement and useful content builds credibility. An effective strategy starts with clear objectives and an understanding of the audience, not an attempt to use every platform. Assess performance through relevant measures such as enquiries, conversions, acquisition costs and campaign returns. The aim is meaningful engagement that supports business growth.'
    }
  ];

  const modal = document.getElementById('articleModal');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalCloseBtn = document.getElementById('modalCloseBtn');

  function closeModal() {
    if (modal) modal.classList.remove('active');
  }

  document.querySelectorAll('[data-article]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-article'));
      const article = articles[idx];
      if (!article || !modal) return;
      modalCategory.textContent = article.category;
      modalTitle.textContent = article.title;
      modalBody.textContent = article.body;
      modal.classList.add('active');
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      toggleMoreSheet(true);
      closeModal();
    }
  });

  /* ========================================================================
     4. Contact Form Pre-fill & Validation
     ======================================================================== */
  const enquiryForm = document.getElementById('projectEnquiryForm');
  if (enquiryForm) {
    // Pre-select service if passed via URL query string (?service=...)
    const params = new URLSearchParams(window.location.search);
    const requestedService = params.get('service');
    if (requestedService) {
      const checkboxes = enquiryForm.querySelectorAll('input[name="services"]');
      checkboxes.forEach((cb) => {
        if (cb.value.toLowerCase() === requestedService.toLowerCase()) {
          cb.checked = true;
        }
      });
    }

    const statusBox = document.getElementById('formStatus');
    enquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      statusBox.className = 'form-status';
      statusBox.textContent = '';

      // Honeypot check
      const honeypot = document.getElementById('websiteUrl').value.trim();
      if (honeypot) {
        statusBox.className = 'form-status error';
        statusBox.textContent = 'Submission could not be processed. Please try again.';
        return;
      }

      const fullName = document.getElementById('fullName').value.trim();
      const email = document.getElementById('email').value.trim();
      const country = document.getElementById('country').value.trim();
      const description = document.getElementById('description').value.trim();
      const consent = document.getElementById('consent').checked;
      const selectedServices = Array.from(
        enquiryForm.querySelectorAll('input[name="services"]:checked')
      ).map((el) => el.value);

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!fullName) {
        showError('Please enter your full name.');
        return;
      }
      if (!email || !emailRegex.test(email)) {
        showError('Please enter a valid business email address.');
        return;
      }
      if (!country) {
        showError('Please enter your country or region.');
        return;
      }
      if (selectedServices.length === 0) {
        showError('Please select at least one service of interest.');
        return;
      }
      if (!description) {
        showError('Please provide a brief project description.');
        return;
      }
      if (!consent) {
        showError('Please confirm your consent to the Privacy Policy before submitting.');
        return;
      }

      // Success confirmation matching Section 9 of the specification
      statusBox.className = 'form-status success';
      statusBox.textContent =
        'Thank you for contacting Winaura Technologies. Your enquiry has been submitted. We will review it and get back to you using the contact details provided.';
      enquiryForm.reset();
    });

    function showError(msg) {
      statusBox.className = 'form-status error';
      statusBox.textContent = msg;
      statusBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }
});
