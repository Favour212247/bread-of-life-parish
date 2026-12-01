(function () {
  'use strict';

  /* ========================================================================
     1. FLOATING, ROTATING, HOVERING 3D BIBLE INTERACTION
     ======================================================================== */
  const bibleScene = document.getElementById('bibleScene');
  const bibleHoverRig = document.getElementById('bibleHoverRig');

  if (bibleScene && bibleHoverRig) {
    // Lively interactive 3D lift & tilt when hovering over the floating Bible
    bibleScene.addEventListener('mousemove', (e) => {
      const rect = bibleScene.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2; // -1..1
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      const tiltY = nx * 20;
      const tiltX = -ny * 16;
      bibleHoverRig.style.transform = `translateY(-10px) scale(1.07) rotateX(${tiltX.toFixed(1)}deg) rotateY(${tiltY.toFixed(1)}deg)`;
    });

    bibleScene.addEventListener('mouseleave', () => {
      bibleHoverRig.style.transform = 'translateY(0px) scale(1) rotateX(0deg) rotateY(0deg)';
    });
  }

  /* ========================================================================
     2. AUTO-CYCLING RIGHT HERO EDITORIAL SHOWCASE
     ======================================================================== */
  const slides = Array.from(document.querySelectorAll('.field-slide'));
  const dashes = Array.from(document.querySelectorAll('.pager-dash'));
  const pagerCurrent = document.getElementById('pagerCurrent');
  const slideToggle = document.getElementById('slideToggle');

  let currentSlide = 0;
  let slidesPaused = false;
  let slideTimer = null;

  function showSlide(index) {
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('is-active', i === currentSlide));
    dashes.forEach((d, i) => d.classList.toggle('is-active', i === currentSlide));
    if (pagerCurrent) pagerCurrent.textContent = `0${currentSlide + 1}`;
  }

  function startCycle() {
    clearInterval(slideTimer);
    if (!slidesPaused) {
      slideTimer = setInterval(() => showSlide(currentSlide + 1), 5000);
    }
  }

  dashes.forEach((dash) => {
    dash.addEventListener('click', () => {
      showSlide(Number(dash.dataset.goto));
      startCycle();
    });
  });

  if (slideToggle) {
    slideToggle.addEventListener('click', () => {
      slidesPaused = !slidesPaused;
      slideToggle.textContent = slidesPaused ? 'PLAY' : 'PAUSE';
      slideToggle.setAttribute('aria-pressed', String(slidesPaused));
      startCycle();
    });
  }
  startCycle();

  /* ========================================================================
     3. OFFERING, TITHE & SUPPORT SECTION + HOVERING 3D OFFERING BASKET
     ======================================================================== */
  const basketStage = document.getElementById('basketStage');
  const basketTilt = document.getElementById('basketTilt');
  if (basketStage && basketTilt) {
    basketStage.addEventListener('mousemove', (e) => {
      const rect = basketStage.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      basketTilt.style.transform = `scale(1.05) rotateX(${(-ny * 12).toFixed(1)}deg) rotateY(${(nx * 14).toFixed(1)}deg)`;
    });
    basketStage.addEventListener('mouseleave', () => {
      basketTilt.style.transform = 'scale(1) rotateX(0deg) rotateY(0deg)';
    });
  }

  const GIVING_FUNDS = {
    offering: {
      heading: 'Sunday Offering & Thanksgiving',
      copy: 'Give cheerfully toward weekly worship and ministry at RCCG Bread of Life Parish (Area 16 Hqtrs). Include "Offering" in your transfer narration.',
      fundTag: 'OFFERING · RCCG BREAD OF LIFE PARISH',
      bankName: 'FIRST BANK NIG. PLC',
      accountDisplay: '2023603699',
      accountRaw: '2023603699',
      holder: 'RCCG Bread of Life Parish',
      ref: 'OFFERING',
    },
    tithe: {
      heading: 'Covenant Tithe & Firstfruits',
      copy: 'Return the Lord’s tenth in faithfulness to RCCG Bread of Life Parish (Area 16 Hqtrs). Include "Tithe" in your transfer narration.',
      fundTag: 'TITHE · RCCG BREAD OF LIFE PARISH',
      bankName: 'FIRST BANK NIG. PLC',
      accountDisplay: '2023603699',
      accountRaw: '2023603699',
      holder: 'RCCG Bread of Life Parish',
      ref: 'TITHE',
    },
    support: {
      heading: 'Parish & Ministry Support',
      copy: 'Partner with the work of God at RCCG Bread of Life Parish (Area 16 Hqtrs), Zone 8, Lagos Province 23, Region 19. Include "Support" in your transfer narration.',
      fundTag: 'SUPPORT · RCCG BREAD OF LIFE PARISH',
      bankName: 'FIRST BANK NIG. PLC',
      accountDisplay: '2023603699',
      accountRaw: '2023603699',
      holder: 'RCCG Bread of Life Parish',
      ref: 'SUPPORT',
    },
  };

  let activeFundKey = 'offering';
  const fundTabs = Array.from(document.querySelectorAll('[data-fund]'));
  const giveHeading = document.getElementById('giveHeading');
  const giveCopy = document.getElementById('giveCopy');
  const acctFundTag = document.getElementById('acctFundTag');
  const acctBankName = document.getElementById('acctBankName');
  const acctNumberDisplay = document.getElementById('acctNumberDisplay');
  const acctHolderName = document.getElementById('acctHolderName');
  const acctRefNote = document.getElementById('acctRefNote');
  const copyInlineBtn = document.getElementById('copyInlineBtn');
  const formFeedback = document.getElementById('formFeedback');

  function selectFund(key) {
    const f = GIVING_FUNDS[key];
    if (!f) return;
    activeFundKey = key;
    fundTabs.forEach((tab) => {
      const active = tab.dataset.fund === key;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    if (giveHeading) giveHeading.textContent = f.heading;
    if (giveCopy) giveCopy.textContent = f.copy;
    if (acctFundTag) acctFundTag.textContent = f.fundTag;
    if (acctBankName) acctBankName.textContent = f.bankName;
    if (acctNumberDisplay) acctNumberDisplay.textContent = f.accountDisplay;
    if (acctHolderName) acctHolderName.textContent = f.holder;
    if (acctRefNote) acctRefNote.textContent = f.ref;
    if (formFeedback) formFeedback.classList.remove('is-visible');
  }

  fundTabs.forEach((tab) => tab.addEventListener('click', () => selectFund(tab.dataset.fund)));

  function copyActiveAccount() {
    const f = GIVING_FUNDS[activeFundKey];
    if (!f) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(f.accountRaw).catch(() => {});
    } else {
      const ta = document.createElement('textarea');
      ta.value = f.accountRaw;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (_) {}
      document.body.removeChild(ta);
    }
    if (copyInlineBtn) {
      copyInlineBtn.textContent = 'COPIED';
      copyInlineBtn.classList.add('is-copied');
    }
    if (formFeedback) {
      formFeedback.textContent = `Copied ${f.accountDisplay} (${f.bankName} — ${f.holder}).`;
      formFeedback.classList.add('is-visible');
    }
    setTimeout(() => {
      if (copyInlineBtn) {
        copyInlineBtn.textContent = 'COPY';
        copyInlineBtn.classList.remove('is-copied');
      }
    }, 2400);
  }

  if (copyInlineBtn) copyInlineBtn.addEventListener('click', copyActiveAccount);

  /* Quick Visit & Prayer Modal (from Nav / Hero / Footer) */
  const quickBackdrop = document.getElementById('quickBackdrop');
  const quickClose = document.getElementById('quickClose');
  const quickEyebrow = document.getElementById('quickEyebrow');
  const quickTitle = document.getElementById('quickTitle');
  const quickMeta = document.getElementById('quickMeta');
  const quickFeedback = document.getElementById('quickFeedback');
  const quickVisitForm = document.getElementById('quickVisitForm');
  const quickPrayerForm = document.getElementById('quickPrayerForm');

  function openQuickModal(type) {
    if (!quickBackdrop) return;
    if (quickFeedback) quickFeedback.classList.remove('is-visible');
    const isPrayer = type === 'prayer';
    if (quickEyebrow) quickEyebrow.textContent = isPrayer ? 'PARISH INTERCESSION' : 'SUNDAY HOSPITALITY';
    if (quickTitle) quickTitle.textContent = isPrayer ? 'Submit a Prayer Request' : 'Plan Your Sunday Visit';
    if (quickMeta) quickMeta.textContent = isPrayer ? 'CONFIDENTIAL · PRAYED OVER BY OUR PASTORS' : '1ST SERVICE 8:00 AM · SUNDAY SCHOOL 9:15 AM · 2ND SERVICE 10:00 AM';
    if (quickVisitForm) quickVisitForm.hidden = isPrayer;
    if (quickPrayerForm) quickPrayerForm.hidden = !isPrayer;
    quickBackdrop.classList.add('is-open');
  }

  function closeQuickModal() {
    if (quickBackdrop) quickBackdrop.classList.remove('is-open');
  }

  document.querySelectorAll('[data-open-quick]').forEach((btn) => {
    btn.addEventListener('click', () => openQuickModal(btn.dataset.openQuick));
  });
  if (quickClose) quickClose.addEventListener('click', closeQuickModal);
  if (quickBackdrop) {
    quickBackdrop.addEventListener('click', (e) => {
      if (e.target === quickBackdrop) closeQuickModal();
    });
  }
  if (quickVisitForm) {
    quickVisitForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(quickVisitForm);
      quickFeedback.textContent = `Thank you, ${fd.get('name')}. We look forward to welcoming you at ${fd.get('service')}.`;
      quickFeedback.classList.add('is-visible');
      quickVisitForm.reset();
    });
  }
  if (quickPrayerForm) {
    quickPrayerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      quickFeedback.textContent = 'Your prayer request has been received. Our pastoral team is standing with you in prayer.';
      quickFeedback.classList.add('is-visible');
      quickPrayerForm.reset();
    });
  }

  /* Dedicated On-Page Prayer Request Section */
  const pagePrayerForm = document.getElementById('pagePrayerForm');
  const prayerFeedback = document.getElementById('prayerFeedback');
  if (pagePrayerForm && prayerFeedback) {
    pagePrayerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(pagePrayerForm);
      const name = String(fd.get('name') || '').trim();
      const privacy = fd.get('privacy');
      const who = name ? `${name}, your` : 'Your';
      prayerFeedback.textContent = `${who} request has been received (${privacy}). Our pastors are standing with you in prayer.`;
      prayerFeedback.classList.add('is-visible');
      pagePrayerForm.reset();
    });
  }

  /* ========================================================================
     4. MINISTRY DETAILS MODAL
     ======================================================================== */
  const MINISTRIES = {
    word: {
      eyebrow: 'BIBLE STUDY · 01 THE WORD',
      title: 'Sunday School & Digging Deep',
      meta: 'SUNDAY SCHOOL 9:15 AM – 10:00 AM · TUESDAYS DIGGING DEEP 6:30 PM – 8:00 PM',
      text: 'Grow in Scripture every Sunday morning during Sunday School (9:15 AM – 10:00 AM) and every Tuesday evening at Digging Deep Bible Study (6:30 PM – 8:00 PM).',
    },
    worship: {
      eyebrow: 'SUNDAY SERVICES · 02 WORSHIP',
      title: 'Morning Dew & Celebration Services',
      meta: '1ST SERVICE 8:00 AM – 9:15 AM · 2ND SERVICE 10:00 AM – 11:45 AM',
      text: 'Begin your Sunday with 1st Service (Morning Dew Service) from 8:00 AM to 9:15 AM, or join our 2nd Service (Celebration Service) from 10:00 AM to 11:45 AM.',
    },
    fellowship: {
      eyebrow: 'FIRST SUNDAY · 03 COMMUNION',
      title: 'Holy Communion Service',
      meta: 'EVERY FIRST SUNDAY OF THE MONTH · 5:30 PM – 7:00 PM',
      text: 'Every first Sunday of the month, our parish gathers in the evening from 5:30 PM to 7:00 PM to break bread together at the Lord’s table in worship and prayer.',
    },
  };

  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalEyebrow = document.getElementById('modalEyebrow');
  const modalTitle = document.getElementById('modalTitle');
  const modalMeta = document.getElementById('modalMeta');
  const modalText = document.getElementById('modalText');
  const modalClose = document.getElementById('modalClose');

  function openModal(data) {
    if (!modalBackdrop) return;
    modalEyebrow.textContent = data.eyebrow;
    modalTitle.textContent = data.title;
    modalMeta.textContent = data.meta;
    modalText.textContent = data.text;
    modalBackdrop.classList.add('is-open');
  }

  function closeModal() {
    if (modalBackdrop) modalBackdrop.classList.remove('is-open');
  }

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      closeQuickModal();
    }
  });

  document.querySelectorAll('[data-ministry]').forEach((card) => {
    card.addEventListener('click', () => {
      const key = card.dataset.ministry;
      if (MINISTRIES[key]) openModal(MINISTRIES[key]);
    });
  });
})();
