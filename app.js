/* ==========================================================================
   Wedding Web-Invite Interactivity, Tamil/English Toggle, Countdown & Audio
   ========================================================================== */

(function () {
  'use strict';

  const TRANSLATIONS = {
    en: {
      hudSchedule: 'Schedule & Venue',
      heroBadge: 'Wedding Invitation',
      coupleHeadline: 'Jeevan Raj & Janani Priya',
      heroDateSub: 'February 8, 2027 · Madurai',
      scrollCue: 'Scroll',
      sanctumMantra: 'Sri Vinayagar Thunai',
      sanctumSub:
        'With the divine blessings of Lord Vinayagar and our beloved elders, we begin our sacred journey together.',
      dearGuest: 'Dear Loved Ones,',
      dearNamed: (name) => `Dear ${name},`,
      cordiallyInvited:
        'you are cordially invited to grace the wedding celebrations of',
      groomName: 'Jeevan Raj SS',
      brideName: 'Janani Priya T',
      venueShort: 'V.V.M Mahal · Virattipathu, Madurai',
      venueFull: 'V.V.M Mahal, Virattipathu, Madurai',
      poochoodalTitle: 'Poochoodal',
      poochoodalSub: 'Floral Blessing Ceremony',
      poochoodalTba: 'Date & Time: To Be Announced',
      poochoodalNote: 'The auspicious date and time will be updated here shortly.',
      tbaShort: 'Date TBA',
      walkwayCaption: 'As dusk settles in Madurai, the celebrations illuminate…',
      engagementKicker: 'The Engagement',
      nichayatharthamTitle: 'Nichayathartham',
      nichayatharthamDate: 'Sunday, 7 February 2027<br />6:30 PM onwards',
      locationBtn: 'Location',
      storyKicker: 'Two Hearts · One Sacred Dawn',
      storyTitle: 'Our Story',
      storyCopy:
        'From quiet conversations and shared dreams to the warmth of two families becoming one, every step has led us to this auspicious morning in Madurai. With love, gratitude, and joy, we invite you to celebrate the beginning of our forever.',
      countdownKicker: 'Counting Every Moment',
      tabMuhurtham: 'Muhurtham',
      tabEngagement: 'Nichayathartham',
      unitDays: 'Days',
      unitHours: 'Hours',
      unitMins: 'Mins',
      unitSecs: 'Secs',
      countdownMuhurthamSub: 'Until Mon, 8 Feb 2027 · 9:00 AM IST',
      countdownEngagementSub: 'Until Sun, 7 Feb 2027 · 6:30 PM IST',
      weddingKicker: 'Subha Muhurtham',
      muhurthamTitle: 'The Wedding',
      muhurthamDate: 'Monday, 8 February 2027<br />9:00 AM – 10:00 AM',
      rsvpTitle: 'RSVP',
      rsvpLead: 'We would be honoured by your presence and blessings',
      withLove: 'With love,',
      coupleShort: 'Jeevan Raj<br />&amp;<br />Janani Priya',
      rsvpBtn: "I'm Attending",
      saveDateBtn: 'Save the Date (.ics)',
      vanakkamKicker: 'Vanakkam',
      vanakkamMessage:
        '“Some moments stay with us for a lifetime... and we’d love for you to be part of this one.”',
      modalScheduleTitle: 'Wedding Schedule',
      schedEngMeta: 'Sun, 7 Feb 2027 · About 6:30 PM onwards',
      schedWedMeta: 'Mon, 8 Feb 2027 · 9:00 AM – 10:00 AM',
      venueTitle: 'Wedding Venue',
      venueMapNote:
        'Exact Google Maps pin will be linked shortly. You can preview the Virattipathu, Madurai area on Maps below.',
      openMapsBtn: 'Open in Google Maps ↗',
      rsvpFormTitle: 'Confirm Your Presence',
      labelName: 'Your Name',
      labelGuests: 'Number of Guests',
      labelEvents: 'Events Attending',
      checkEng: 'Nichayathartham · Sun, 7 Feb (6:30 PM)',
      checkWed: 'Muhurtham · Mon, 8 Feb (9:00 AM)',
      labelWishes: 'Blessings or Note (optional)',
      submitRsvpBtn: 'Send Blessings & RSVP',
      rsvpSending: 'Saving RSVP…',
      daysWord: 'days',
      rsvpThanks: (name) =>
        `Thank you, ${name}! Your RSVP has been saved with love.`,
      musicOn: 'Playing wedding music',
      musicOff: 'Music paused',
      tapForMusic: 'Tap for music ♪',
    },
    ta: {
      hudSchedule: 'நிகழ்ச்சி & இடம்',
      heroBadge: 'திருமண அழைப்பிதழ்',
      coupleHeadline: 'ஜீவன் ராஜ் & ஜனனி பிரியா',
      heroDateSub: 'பிப்ரவரி 8, 2027 · மதுரை',
      scrollCue: 'கீழே நகர்த்தவும்',
      sanctumMantra: 'ஸ்ரீ விநாயகர் துணை',
      sanctumSub:
        'எல்லாம் வல்ல விநாயகப் பெருமானின் அருளுடனும், பெரியோர்களின் நல்லாசியுடனும் எங்கள் இல்லறப் பயணம் இனிதே தொடங்குகிறது.',
      dearGuest: 'அன்புள்ள உறவுகளே,',
      dearNamed: (name) => `அன்புள்ள ${name},`,
      cordiallyInvited:
        'எங்கள் இல்லத் திருமண விழாவில் தாங்கள் குடும்பத்துடன் கலந்துகொண்டு சிறப்பிக்க அன்புடன் அழைக்கிறோம்',
      groomName: 'ஜீவன் ராஜ் SS',
      brideName: 'ஜனனி பிரியா T',
      venueShort: 'V.V.M மஹால் · விராட்டிபத்து, மதுரை',
      venueFull: 'V.V.M மஹால், விராட்டிபத்து, மதுரை',
      poochoodalTitle: 'பூச்சூடல்',
      poochoodalSub: 'மங்கல பூச்சூடல் வைபவம்',
      poochoodalTba: 'தேதி & நேரம்: விரைவில் அறிவிக்கப்படும்',
      poochoodalNote: 'சுப தினமும் நேரமும் விரைவில் இங்கு புதுப்பிக்கப்படும்.',
      tbaShort: 'தேதி விரைவில்',
      walkwayCaption: 'மதுரையில் மாலை பொழுதில், கொண்டாட்டங்கள் ஒளிர்கின்றன…',
      engagementKicker: 'நிச்சயதார்த்த விழா',
      nichayatharthamTitle: 'நிச்சயதார்த்தம்',
      nichayatharthamDate: 'ஞாயிறு, 7 பிப்ரவரி 2027<br />மாலை 6:30 மணி முதல்',
      locationBtn: 'வழித்தடம்',
      storyKicker: 'இரு மனங்கள் · ஓர் இனிய உதயம்',
      storyTitle: 'எங்கள் கதை',
      storyCopy:
        'அழகிய உரையாடல்களும் பகிர்ந்த கனவுகளும் இரு குடும்பங்களின் அன்பால் ஒன்றாக இணையும் இனிய தருணம். மதுரையில் நடைபெறும் எங்கள் சுப முகூர்த்த விழாவில் தங்கள் அன்பும் வாழ்த்துக்களும் எங்களுடன் இருக்க வேண்டுகிறோம்.',
      countdownKicker: 'திருமண கவுண்டவுன்',
      tabMuhurtham: 'முகூர்த்தம்',
      tabEngagement: 'நிச்சயதார்த்தம்',
      unitDays: 'நாட்கள்',
      unitHours: 'மணி',
      unitMins: 'நிமிடம்',
      unitSecs: 'நொடி',
      countdownMuhurthamSub: 'திங்கள், 8 பிப் 2027 · காலை 9:00 மணி வரை',
      countdownEngagementSub: 'ஞாயிறு, 7 பிப் 2027 · மாலை 6:30 மணி வரை',
      weddingKicker: 'சுப முகூர்த்தம்',
      muhurthamTitle: 'திருமண முகூர்த்தம்',
      muhurthamDate: 'திங்கள், 8 பிப்ரவரி 2027<br />காலை 9:00 – 10:00 மணி',
      rsvpTitle: 'வருகை உறுதி',
      rsvpLead: 'தங்கள் வருகையும் நல்லாசியும் எங்களுக்குப் பெருமை சேர்க்கும்',
      withLove: 'அன்புடன்,',
      coupleShort: 'ஜீவன் ராஜ்<br />&amp;<br />ஜனனி பிரியா',
      rsvpBtn: 'நான் கலந்துகொள்கிறேன்',
      saveDateBtn: 'நாள்காட்டியில் சேர் (.ics)',
      vanakkamKicker: 'வணக்கம்',
      vanakkamMessage:
        '“சில தருணங்களை வாழ்க்கை முழுக்க மறக்க முடியாது... அந்தத் தருணங்கள்ல நீங்களும் எங்களோட இருக்கணும்னு ஆசைப்படுறோம்.”',
      modalScheduleTitle: 'திருமண நிகழ்ச்சி நிரல்',
      schedEngMeta: 'ஞாயிறு, 7 பிப் 2027 · மாலை 6:30 மணி முதல்',
      schedWedMeta: 'திங்கள், 8 பிப் 2027 · காலை 9:00 – 10:00 மணி',
      venueTitle: 'திருமண மண்டபம்',
      venueMapNote:
        'மண்டபத்தின் துல்லியமான Google Maps இடம் விரைவில் இணைக்கப்படும். கீழே மதுரை விராட்டிபத்து பகுதியைப் பார்க்கலாம்.',
      openMapsBtn: 'Google Maps-ல் திறக்க ↗',
      rsvpFormTitle: 'தங்கள் வருகையை உறுதி செய்யவும்',
      labelName: 'தங்கள் பெயர்',
      labelGuests: 'வருகை தருவோர் எண்ணிக்கை',
      labelEvents: 'பங்கேற்கும் நிகழ்வுகள்',
      checkEng: 'நிச்சயதார்த்தம் · ஞாயிறு, 7 பிப் (மாலை 6:30)',
      checkWed: 'முகூர்த்தம் · திங்கள், 8 பிப் (காலை 9:00)',
      labelWishes: 'வாழ்த்துக்கள் / குறிப்பு (விருப்பம்)',
      submitRsvpBtn: 'வாழ்த்துக்கள் & பதிவு சமர்ப்பிக்க',
      rsvpSending: 'சேமிக்கப்படுகிறது…',
      daysWord: 'நாட்கள்',
      rsvpThanks: (name) =>
        `நன்றி, ${name}! தங்கள் வருகை பதிவு செய்யப்பட்டது.`,
      musicOn: 'மங்கள இசை ஒலிக்கிறது',
      musicOff: 'இசை நிறுத்தப்பட்டது',
      tapForMusic: 'இசை ஒலிக்க தட்டவும் ♪',
    },
  };

  let currentLang = 'en';
  let activeCountdownTarget = 'muhurtham';

  const TARGET_DATES = {
    nichayathartham: new Date('2027-02-07T18:30:00+05:30').getTime(),
    muhurtham: new Date('2027-02-08T09:00:00+05:30').getTime(),
  };

  // Read optional ?guest=Name parameter for personalized invitations
  const params = new URLSearchParams(window.location.search);
  const customGuest = params.get('guest')?.trim() || '';

  /* ---------- Language Switcher ---------- */
  function applyLanguage(lang) {
    currentLang = lang;
    const dict = TRANSLATIONS[lang];
    document.body.classList.toggle('lang-ta', lang === 'ta');
    document.documentElement.lang = lang === 'ta' ? 'ta' : 'en';

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (key === 'dearGuest' && customGuest) {
        el.textContent = dict.dearNamed(customGuest);
        return;
      }
      const val = dict[key];
      if (typeof val === 'string') {
        if (val.includes('<br')) {
          el.innerHTML = val;
        } else {
          el.textContent = val;
        }
      }
    });

    updateCountdownCaption();
    updateCountdown();
  }

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  /* ---------- Live Countdowns (Nichayam & Muhurtham) ---------- */
  const pad2 = (n) => String(n).padStart(2, '0');

  function renderCountdownTarget(targetMs, ids) {
    const diff = Math.max(0, targetMs - Date.now());
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    const dEl = document.getElementById(ids.days);
    const hEl = document.getElementById(ids.hours);
    const mEl = document.getElementById(ids.mins);
    const sEl = document.getElementById(ids.secs);
    if (dEl) dEl.textContent = String(days);
    if (hEl) hEl.textContent = pad2(hours);
    if (mEl) mEl.textContent = pad2(mins);
    if (sEl) sEl.textContent = pad2(secs);
  }

  function updateCountdown() {
    const now = Date.now();
    renderCountdownTarget(TARGET_DATES.nichayathartham, {
      days: 'engCdDays',
      hours: 'engCdHours',
      mins: 'engCdMins',
      secs: 'engCdSecs',
    });
    renderCountdownTarget(TARGET_DATES.muhurtham, {
      days: 'wedCdDays',
      hours: 'wedCdHours',
      mins: 'wedCdMins',
      secs: 'wedCdSecs',
    });

    // Update schedule modal badges dynamically
    const dict = TRANSLATIONS[currentLang];
    const engDays = Math.max(0, Math.ceil((TARGET_DATES.nichayathartham - now) / 86400000));
    const wedDays = Math.max(0, Math.ceil((TARGET_DATES.muhurtham - now) / 86400000));
    const badgeEng = document.getElementById('badgeEngDays');
    const badgeWed = document.getElementById('badgeWedDays');
    if (badgeEng) badgeEng.textContent = `${engDays} ${dict.daysWord}`;
    if (badgeWed) badgeWed.textContent = `${wedDays} ${dict.daysWord}`;
  }

  function updateCountdownCaption() {}

  setInterval(updateCountdown, 1000);

  /* ---------- Continuous Connected Camera Timeline Engine ---------- */
  const ambientBackdrop = document.getElementById('ambientBackdrop');
  const progressBar = document.getElementById('scrollProgressBar');
  const journeyStage = document.getElementById('journeyStage');

  // Slide DOM refs
  const slides = {
    sanctum: document.getElementById('slide-sanctum'),
    invite: document.getElementById('slide-invite'),
    nichayathartham: document.getElementById('slide-nichayathartham'),
    muhurtham: document.getElementById('slide-muhurtham'),
    rsvp: document.getElementById('slide-rsvp'),
    vanakkam: document.getElementById('slide-vanakkam'),
  };

  const SCENE_BGS = {
    gopuram: './assets/scene1-sky-clouds.webp',
    sanctum: './assets/scene2-ganesha-sanctum-bg.webp',
    invite: './assets/scene3-arch-frame.webp',
    nichayathartham: './assets/scene4-nichayam-sofa-frame.webp',
    muhurtham: './assets/scene7-muhurtham-mandapam.webp',
    rsvp: './assets/scene8-rsvp-arch.webp',
    vanakkam: './assets/scene9-vanakkam-welcome.webp',
  };

  const JUMP_PROGRESS = {
    gopuram: 0.0,
    sanctum: 0.145,
    invite: 0.275,
    nichayathartham: 0.51,
    muhurtham: 0.715,
    rsvp: 0.855,
    vanakkam: 1.0,
  };

  // Sky, Temple Doorway & Sanctum elements
  const cameraViewport = document.getElementById('cameraViewport');
  const skyStage = document.getElementById('skyStage');
  const skyBgImg = document.getElementById('skyBgImg');
  const skyCloudBack = document.getElementById('skyCloudBack');
  const skyCloudFront = document.getElementById('skyCloudFront');
  const templeCamera = document.getElementById('templeCamera');
  const templeWorld = document.getElementById('templeWorld');
  const doorLeft = document.getElementById('templeDoorLeft');
  const doorRight = document.getElementById('templeDoorRight');
  const doorwayGlow = document.getElementById('doorwayGlow');
  const heroOverlay = document.getElementById('heroOverlay');
  const heroParallaxItems = Array.from(document.querySelectorAll('.hero-parallax-item'));
  const sanctumMediaPlane = document.getElementById('sanctumMediaPlane');
  const sanctumAura = document.getElementById('sanctumAura');
  const sanctumContent = document.getElementById('sanctumContent');
  const pillarCamera = document.getElementById('pillarCamera');
  const pillarFrameImg = document.getElementById('pillarFrameImg');
  const inviteMediaPlane = document.getElementById('inviteMediaPlane');
  const greenDoorLeft = document.getElementById('greenDoorLeft');
  const greenDoorRight = document.getElementById('greenDoorRight');
  const greenDoorGlow = document.getElementById('greenDoorGlow');
  const nichayamMediaPlane = document.getElementById('nichayamMediaPlane');
  const ringLeftImg = document.getElementById('ringLeftImg');
  const ringRightImg = document.getElementById('ringRightImg');
  const ringsJoinGlow = document.getElementById('ringsJoinGlow');
  const muhurthamMediaPlane = document.getElementById('muhurthamMediaPlane');
  const mandapamPortalGlow = document.getElementById('mandapamPortalGlow');
  const rsvpMediaPlane = document.getElementById('rsvpMediaPlane');
  const rsvpPortalGlow = document.getElementById('rsvpPortalGlow');
  const vanakkamMediaPlane = document.getElementById('vanakkamMediaPlane');
  let lastAmbientKey = 'gopuram';

  const clamp01 = (v) => Math.min(1, Math.max(0, v));
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
  const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

  // Cached layout geometry (recomputed only on resize/init to avoid forced reflows during scroll)
  const layoutCache = {
    maxTravel: 1,
    stageTop: 0,
    vpH: 818,
    templeW: 900,
    templeH: 900,
  };

  function measureStageLayout() {
    if (!journeyStage) return;
    const vh = window.innerHeight || 818;
    layoutCache.stageTop = journeyStage.offsetTop;
    layoutCache.maxTravel = Math.max(1, journeyStage.offsetHeight - vh);
    layoutCache.vpH = cameraViewport?.clientHeight || vh;
    layoutCache.templeW = templeWorld?.offsetWidth || 900;
    layoutCache.templeH = templeWorld?.offsetHeight || layoutCache.templeW;
  }

  const slideVisibility = new Map();
  const slideTextEls = new Map();
  Object.entries(slides).forEach(([key, el]) => {
    if (!el) return;
    slideVisibility.set(key, false);
    slideTextEls.set(key, el.querySelector('[data-parallax-text]'));
  });

  function setSlideState(el, { opacity = 0, x = 0, y = 0, scale = 1, z = 1, textShiftX = 0, textShiftY = 0, textOpacity = 1 }) {
    if (!el) return;
    const isVisible = opacity > 0.01;
    el.style.opacity = opacity.toFixed(3);
    el.style.visibility = isVisible ? 'visible' : 'hidden';
    el.classList.toggle('is-visible', isVisible);
    el.style.zIndex = String(z);
    el.style.pointerEvents = opacity > 0.55 ? 'auto' : 'none';
    el.style.transform = `translate3d(${x.toFixed(2)}%, ${y.toFixed(2)}%, 0) scale(${scale.toFixed(4)})`;

    const textEl = slideTextEls.get(el.id?.replace('slide-', '')) || el.querySelector('[data-parallax-text]');
    if (textEl) {
      textEl.style.opacity = textOpacity.toFixed(3);
      textEl.style.transform = `translate3d(${textShiftX.toFixed(1)}px, ${textShiftY.toFixed(1)}px, 0)`;
    }
  }

  function hideInactiveSlides(keepKeys) {
    Object.entries(slides).forEach(([key, el]) => {
      if (!el) return;
      if (keepKeys.has(key)) {
        slideVisibility.set(key, true);
        return;
      }
      if (slideVisibility.get(key)) {
        slideVisibility.set(key, false);
        el.style.opacity = '0';
        el.style.visibility = 'hidden';
        el.classList.remove('is-visible', 'is-signing');
        el.style.zIndex = '1';
        el.style.pointerEvents = 'none';
      }
    });
  }

  let skyClipActive = false;
  let greenDoorsReset = true;
  let mandapamGlowActive = false;
  let rsvpGlowActive = false;
  let nichayamLockedFinal = false;

  function setAmbientScene(key) {
    if (key !== lastAmbientKey && ambientBackdrop && SCENE_BGS[key]) {
      lastAmbientKey = key;
      ambientBackdrop.style.backgroundImage = `url('${SCENE_BGS[key]}')`;
    }
  }

  function updateJourneyCamera(overrideP) {
    if (!journeyStage) return;
    const rawScroll = (window.scrollY || window.pageYOffset || 0) - layoutCache.stageTop;
    const p = typeof overrideP === 'number' ? clamp01(overrideP) : clamp01(rawScroll / layoutCache.maxTravel);

    if (progressBar) {
      progressBar.style.transform = `scaleX(${p.toFixed(4)})`;
    }

    if (typeof syncAudioWithScroll === 'function') {
      syncAudioWithScroll(p);
    }

    const resetGreenDoors = () => {
      if (greenDoorsReset) return;
      greenDoorsReset = true;
      if (inviteMediaPlane) inviteMediaPlane.style.transformOrigin = '50% 48%';
      if (greenDoorLeft) greenDoorLeft.style.transform = 'rotateY(0deg)';
      if (greenDoorRight) greenDoorRight.style.transform = 'rotateY(0deg)';
      if (greenDoorGlow) greenDoorGlow.style.opacity = '0.12';
    };

    const setMuhurthamPlane = (scale, yOffsetPct, distant = false) => {
      if (slides.muhurtham) {
        slides.muhurtham.classList.toggle('is-distant', distant);
      }
      if (!muhurthamMediaPlane) return;
      muhurthamMediaPlane.style.transformOrigin = '50% 52%';
      muhurthamMediaPlane.style.transform = `translate3d(-50%, ${yOffsetPct.toFixed(2)}%, 0) scale(${scale.toFixed(4)})`;
    };

    const resetMandapamGlow = () => {
      if (!mandapamGlowActive) return;
      mandapamGlowActive = false;
      if (mandapamPortalGlow) {
        mandapamPortalGlow.style.opacity = '0';
        mandapamPortalGlow.style.transform = 'translate(-50%, -50%) scale(0.75)';
      }
    };

    const resetRsvpGlow = () => {
      if (!rsvpGlowActive) return;
      rsvpGlowActive = false;
      if (rsvpPortalGlow) {
        rsvpPortalGlow.style.opacity = '0';
        rsvpPortalGlow.style.transform = 'translate(-50%, -50%) scale(0.75)';
      }
    };

    const setNichayamFinalState = () => {
      if (nichayamLockedFinal) return;
      nichayamLockedFinal = true;
      if (nichayamMediaPlane) {
        nichayamMediaPlane.style.transform = 'translate(-50%, -50%) scale(1)';
      }
      if (ringLeftImg) {
        ringLeftImg.style.opacity = '1';
        ringLeftImg.style.transform = 'translate3d(8px, 0px, 0) rotate(-10deg) scale(1)';
      }
      if (ringRightImg) {
        ringRightImg.style.opacity = '1';
        ringRightImg.style.transform = 'translate3d(-8px, 0px, 0) rotate(10deg) scale(1)';
      }
      if (ringsJoinGlow) {
        ringsJoinGlow.style.opacity = '1';
        ringsJoinGlow.style.transform = 'scale(1.05)';
      }
    };

    // =========================================================================
    // SEGMENT 1 (0.00 -> 0.165): Blue Sky Parallax -> Small Temple Grows Big -> 3D Doors Open -> Vinayagar
    // =========================================================================
    if (p <= 0.165) {
      hideInactiveSlides(new Set(['sanctum']));
      resetMandapamGlow();
      resetRsvpGlow();
      resetGreenDoors();
      nichayamLockedFinal = false;

      const localP = clamp01(p / 0.165);
      const skyFade = 1 - easeInOut(clamp01((localP - 0.36) / 0.14));
      if (skyStage) {
        const skyHidden = skyFade <= 0.01;
        skyStage.style.opacity = skyFade.toFixed(3);
        skyStage.style.visibility = skyHidden ? 'hidden' : 'visible';
        skyStage.classList.toggle('is-hidden', skyHidden);
      }
      if (skyBgImg) {
        skyBgImg.style.transform = `translate3d(0, ${(-localP * 44).toFixed(1)}px, 0) scale(${(1 + localP * 0.12).toFixed(4)})`;
      }
      if (skyCloudBack) {
        skyCloudBack.style.transform = `translate3d(${(-localP * 18).toFixed(1)}px, ${(-localP * 76).toFixed(1)}px, 0) scale(${(1 + localP * 0.16).toFixed(4)})`;
      }
      if (skyCloudFront) {
        skyCloudFront.style.transform = `translate3d(${(localP * 26).toFixed(1)}px, ${(-localP * 132).toFixed(1)}px, 0) scale(${(1 + localP * 0.24).toFixed(4)})`;
      }

      const heroFade = 1 - clamp01(localP / 0.26);
      if (heroOverlay) {
        heroOverlay.style.opacity = heroFade.toFixed(3);
        heroOverlay.style.pointerEvents = heroFade < 0.1 ? 'none' : 'auto';
      }
      if (heroFade > 0.01) {
        for (let i = 0; i < heroParallaxItems.length; i++) {
          const item = heroParallaxItems[i];
          const speed = parseFloat(item.dataset.heroSpeed || '1');
          item.style.transform = `translate3d(0, ${(-localP * 180 * speed).toFixed(1)}px, 0)`;
        }
      }

      const vpH = layoutCache.vpH;
      const wW = layoutCache.templeW;
      const wH = layoutCache.templeH;
      const growT = easeInOut(clamp01(localP / 0.36));
      const zoomT = easeInOut(clamp01((localP - 0.32) / 0.46));
      const totalScale = (0.54 + 0.62 * growT) * Math.pow(8.6, zoomT);

      const pivotY0 = 0.5 * vpH + (0.8022 - 0.5) * wH;
      const tyStart = vpH - pivotY0 - (1 - 0.8022) * wH * 0.54;
      const tyPinned = vpH - pivotY0 - (1 - 0.8022) * wH * totalScale;
      const tyZoom = 0.5 * vpH - pivotY0;
      const panT = easeInOut(clamp01((localP - 0.14) / 0.52));
      const tyDesired = tyStart + (tyZoom - tyStart) * panT;
      const ty = Math.max(tyPinned, tyDesired);

      if (skyStage) {
        if (localP >= 0.32 && skyFade > 0.01) {
          const wallTopScreenY = pivotY0 + ty - (0.8022 - 0.67) * wH * totalScale;
          const clipBottom = Math.max(0, vpH - (wallTopScreenY + 14));
          const clipped = clipBottom > 0 ? `inset(0px 0px ${clipBottom.toFixed(1)}px 0px)` : 'none';
          skyStage.style.clipPath = clipped;
          skyStage.style.webkitClipPath = clipped;
          skyClipActive = clipBottom > 0;
        } else if (skyClipActive) {
          skyClipActive = false;
          skyStage.style.clipPath = 'none';
          skyStage.style.webkitClipPath = 'none';
        }
      }

      if (templeCamera && templeWorld) {
        const camFade = 1 - easeInOut(clamp01((localP - 0.64) / 0.2));
        templeCamera.style.opacity = camFade.toFixed(3);
        templeCamera.style.visibility = camFade <= 0.01 ? 'hidden' : 'visible';
        templeCamera.style.transform = `translate3d(0px, ${ty.toFixed(2)}px, 0)`;
        templeWorld.style.transform = `translate3d(-50%, -50%, 0) scale(${totalScale.toFixed(4)})`;
      }

      const doorT = easeInOut(clamp01((localP - 0.34) / 0.36));
      if (doorLeft) doorLeft.style.transform = `rotateY(${(doorT * 104).toFixed(2)}deg)`;
      if (doorRight) doorRight.style.transform = `rotateY(${(-doorT * 104).toFixed(2)}deg)`;
      if (doorwayGlow) doorwayGlow.style.opacity = (0.18 + doorT * 0.28).toFixed(2);

      const sanctumT = easeOutCubic(clamp01((localP - 0.34) / 0.56));
      if (sanctumMediaPlane) {
        sanctumMediaPlane.style.transform = `translate3d(-50%, -50%, 0) scale(${(0.84 + 0.16 * sanctumT).toFixed(4)})`;
      }
      if (sanctumAura) {
        sanctumAura.style.opacity = (Math.sin(clamp01((localP - 0.42) / 0.46) * Math.PI) * 0.72).toFixed(3);
      }

      const cardT = easeOutCubic(clamp01((localP - 0.72) / 0.2));
      if (sanctumContent) {
        sanctumContent.style.opacity = cardT.toFixed(3);
        sanctumContent.style.transform = `translate3d(0, ${((1 - cardT) * 24).toFixed(1)}px, 0)`;
      }

      setSlideState(slides.sanctum, { opacity: 1, z: 1 });
      if (pillarCamera && pillarCamera.style.visibility !== 'hidden') {
        pillarCamera.style.opacity = '0';
        pillarCamera.style.visibility = 'hidden';
      }
      setAmbientScene(localP < 0.5 ? 'gopuram' : 'sanctum');
      return;
    }

    // Beyond segment 1: hide sky, temple entrance & hero overlay cleanly
    if (skyStage && !skyStage.classList.contains('is-hidden')) {
      skyStage.style.opacity = '0';
      skyStage.style.visibility = 'hidden';
      skyStage.classList.add('is-hidden');
      if (skyClipActive) {
        skyClipActive = false;
        skyStage.style.clipPath = 'none';
        skyStage.style.webkitClipPath = 'none';
      }
    }
    if (templeCamera && templeCamera.style.visibility !== 'hidden') {
      templeCamera.style.opacity = '0';
      templeCamera.style.visibility = 'hidden';
    }
    if (heroOverlay && heroOverlay.style.opacity !== '0') {
      heroOverlay.style.opacity = '0';
      heroOverlay.style.pointerEvents = 'none';
    }
    if (sanctumMediaPlane) {
      sanctumMediaPlane.style.transform = 'translate3d(-50%, -50%, 0) scale(1)';
    }
    if (sanctumAura && sanctumAura.style.opacity !== '0') sanctumAura.style.opacity = '0';

    // =========================================================================
    // SEGMENT 2 (0.165 -> 0.295): Keep 4 Stone Pillars -> Open Into Garden Welcome Board (3D Parallax)
    // =========================================================================
    if (p <= 0.295) {
      hideInactiveSlides(new Set(['sanctum', 'invite']));
      resetMandapamGlow();
      resetRsvpGlow();
      resetGreenDoors();
      nichayamLockedFinal = false;

      const rawT = clamp01((p - 0.165) / 0.10);
      const captionFade = 1 - clamp01(rawT / 0.18);
      if (sanctumContent) {
        sanctumContent.style.opacity = captionFade.toFixed(3);
        sanctumContent.style.transform = `translate3d(0, ${(rawT * 24).toFixed(1)}px, 0)`;
      }

      const sanctumFade = 1 - easeInOut(clamp01((rawT - 0.05) / 0.24));
      setSlideState(slides.sanctum, {
        opacity: sanctumFade,
        z: 1,
      });

      const walkT = easeInOut(clamp01((rawT - 0.14) / 0.78));
      const inviteOpacity = easeInOut(clamp01(rawT / 0.2));
      const inviteScale = 0.56 + 0.44 * walkT;
      if (inviteMediaPlane) {
        inviteMediaPlane.style.transform = `translate3d(-50%, -50%, 0) scale(${inviteScale.toFixed(4)})`;
      }

      const textReveal = clamp01((rawT - 0.22) / 0.52);
      setSlideState(slides.invite, {
        opacity: inviteOpacity,
        z: 2,
        textShiftY: (1 - textReveal) * 18,
        textOpacity: 0.15 + 0.85 * textReveal,
      });

      const pillarFadeIn = easeInOut(clamp01(rawT / 0.16));
      const pillarFadeOut = 1 - easeInOut(clamp01((rawT - 0.68) / 0.24));
      const pillarOpacity = pillarFadeIn * pillarFadeOut;
      const pillarZoom = 1 + 1.65 * walkT;
      if (pillarCamera && pillarFrameImg) {
        pillarCamera.style.opacity = pillarOpacity.toFixed(3);
        pillarCamera.style.visibility = pillarOpacity <= 0.01 ? 'hidden' : 'visible';
        pillarFrameImg.style.transform = `translate3d(-50%, -50%, 0) scale(${pillarZoom.toFixed(4)})`;
      }

      setAmbientScene(rawT < 0.35 ? 'sanctum' : 'invite');
      return;
    }

    if (pillarCamera && pillarCamera.style.visibility !== 'hidden') {
      pillarCamera.style.opacity = '0';
      pillarCamera.style.visibility = 'hidden';
    }
    if (sanctumContent) {
      sanctumContent.style.opacity = '1';
      sanctumContent.style.transform = 'translate3d(0, 0, 0)';
    }

    // =========================================================================
    // SEGMENT 3 (0.295 -> 0.535): Olive-Sage Green Doors Open Inside Arch -> Nichayam Sofa + Rings Join + Timer
    // =========================================================================
    if (p <= 0.535) {
      hideInactiveSlides(new Set(['invite', 'nichayathartham', 'muhurtham']));
      resetMandapamGlow();
      resetRsvpGlow();
      nichayamLockedFinal = false;
      greenDoorsReset = false;

      const localT = clamp01((p - 0.295) / 0.19);
      const inviteTextOut = 1 - clamp01(localT / 0.18);
      const greenDoorT = easeInOut(clamp01((localT - 0.02) / 0.4));
      const archZoomT = easeInOut(clamp01((localT - 0.06) / 0.48));
      const archScale = 1 + 2.55 * archZoomT;
      const archFade = 1 - easeInOut(clamp01((localT - 0.36) / 0.18));

      if (inviteMediaPlane) {
        inviteMediaPlane.style.transformOrigin = '49.74% 50.45%';
        inviteMediaPlane.style.transform = `translate3d(-50%, -50%, 0) scale(${archScale.toFixed(4)})`;
      }
      if (greenDoorLeft) greenDoorLeft.style.transform = `rotateY(${(greenDoorT * 104).toFixed(2)}deg)`;
      if (greenDoorRight) greenDoorRight.style.transform = `rotateY(${(-greenDoorT * 104).toFixed(2)}deg)`;
      if (greenDoorGlow) greenDoorGlow.style.opacity = (0.12 + 0.55 * greenDoorT).toFixed(2);

      setSlideState(slides.invite, {
        opacity: archFade,
        z: 3,
        textShiftY: -localT * 18,
        textOpacity: inviteTextOut,
      });

      setMuhurthamPlane(0.62, -41, true);
      setSlideState(slides.muhurtham, {
        opacity: easeInOut(clamp01(localT / 0.16)),
        z: 1,
        textOpacity: 0,
      });

      const sofaT = easeOutCubic(clamp01((localT - 0.06) / 0.56));
      const sofaScale = 0.78 + 0.22 * sofaT;
      if (nichayamMediaPlane) {
        nichayamMediaPlane.style.transform = `translate3d(-50%, -50%, 0) scale(${sofaScale.toFixed(4)})`;
      }

      const ringT = easeOutCubic(clamp01((localT - 0.4) / 0.36));
      const ringVis = clamp01(ringT / 0.22);
      if (ringLeftImg) {
        const lx = -132 * (1 - ringT) + 8 * ringT;
        const ly = 14 * (1 - ringT);
        const lrot = -24 + 14 * ringT;
        const ls = 0.8 + 0.2 * ringT;
        ringLeftImg.style.opacity = ringVis.toFixed(3);
        ringLeftImg.style.transform = `translate3d(${lx.toFixed(1)}px, ${ly.toFixed(1)}px, 0) rotate(${lrot.toFixed(1)}deg) scale(${ls.toFixed(3)})`;
      }
      if (ringRightImg) {
        const rx = 132 * (1 - ringT) - 8 * ringT;
        const ry = 14 * (1 - ringT);
        const rrot = 24 - 14 * ringT;
        const rs = 0.8 + 0.2 * ringT;
        ringRightImg.style.opacity = ringVis.toFixed(3);
        ringRightImg.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0) rotate(${rrot.toFixed(1)}deg) scale(${rs.toFixed(3)})`;
      }
      if (ringsJoinGlow) {
        const glowT = easeOutCubic(clamp01((ringT - 0.7) / 0.3));
        ringsJoinGlow.style.opacity = glowT.toFixed(3);
        ringsJoinGlow.style.transform = `scale(${(0.7 + 0.35 * glowT).toFixed(3)})`;
      }

      const textT = easeOutCubic(clamp01((localT - 0.56) / 0.3));
      setSlideState(slides.nichayathartham, {
        opacity: 1,
        z: 2,
        textShiftY: (1 - textT) * 18,
        textOpacity: textT,
      });

      setAmbientScene(localT < 0.36 ? 'invite' : 'nichayathartham');
      return;
    }

    resetGreenDoors();
    if (inviteMediaPlane) {
      inviteMediaPlane.style.transform = 'translate3d(-50%, -50%, 0) scale(1)';
    }

    // =========================================================================
    // SEGMENT 4 (0.535 -> 0.745): 3D Zoom-In Through Nichayam Sofa -> Wedding Temple & Live Wedding Timer
    // =========================================================================
    if (p <= 0.745) {
      hideInactiveSlides(new Set(['nichayathartham', 'muhurtham']));
      resetMandapamGlow();
      resetRsvpGlow();
      nichayamLockedFinal = false;

      const zT = clamp01((p - 0.535) / 0.14);
      const nichayamTextOut = 1 - clamp01(zT / 0.26);
      if (ringLeftImg) ringLeftImg.style.opacity = nichayamTextOut.toFixed(3);
      if (ringRightImg) ringRightImg.style.opacity = nichayamTextOut.toFixed(3);
      if (ringsJoinGlow) ringsJoinGlow.style.opacity = nichayamTextOut.toFixed(3);

      const zoomEase = easeInOut(clamp01(zT / 0.86));
      const sofaZoom = 1 + 1.85 * zoomEase;
      const nichayamFade = 1 - easeInOut(clamp01((zT - 0.54) / 0.34));
      if (nichayamMediaPlane) {
        nichayamMediaPlane.style.transform = `translate3d(-50%, -50%, 0) scale(${sofaZoom.toFixed(4)})`;
      }
      setSlideState(slides.nichayathartham, {
        opacity: nichayamFade,
        z: 3,
        textShiftY: -zT * 28,
        textOpacity: nichayamTextOut,
      });

      const wedEase = easeOutCubic(clamp01((zT - 0.06) / 0.82));
      const wedApproach = 0.62 + 0.38 * wedEase;
      const wedY = -41 - 9 * wedEase;
      setMuhurthamPlane(wedApproach, wedY, zT < 0.35);

      const wedTextT = easeOutCubic(clamp01((zT - 0.58) / 0.34));
      setSlideState(slides.muhurtham, {
        opacity: 1,
        z: 2,
        textShiftY: (1 - wedTextT) * 22,
        textOpacity: wedTextT,
      });

      setAmbientScene(zT < 0.55 ? 'nichayathartham' : 'muhurtham');
      return;
    }

    setNichayamFinalState();

    // =========================================================================
    // SEGMENT 5 (0.745 -> 0.88): 3D Walk-Through Wedding Mandapam -> Blush RSVP Arch
    // =========================================================================
    if (p <= 0.88) {
      slides.vanakkam?.classList.remove('is-signing');
      hideInactiveSlides(new Set(['muhurtham', 'rsvp']));
      resetRsvpGlow();
      mandapamGlowActive = true;
      const rT = clamp01((p - 0.745) / 0.085);

      const muhWalk = easeInOut(clamp01(rT / 0.82));
      const muhZoom = 1 + 2.45 * muhWalk;
      const muhFade = 1 - easeInOut(clamp01((rT - 0.42) / 0.36));
      const muhTextOut = 1 - clamp01(rT / 0.28);
      if (muhurthamMediaPlane) {
        if (slides.muhurtham?.classList.contains('is-distant')) {
          slides.muhurtham.classList.remove('is-distant');
        }
        muhurthamMediaPlane.style.transformOrigin = '50% 63%';
        muhurthamMediaPlane.style.transform = `translate3d(-50%, -50%, 0) scale(${muhZoom.toFixed(4)})`;
      }
      if (mandapamPortalGlow) {
        const portalIn = easeOutCubic(clamp01((rT - 0.08) / 0.38));
        const portalOut = 1 - clamp01((rT - 0.56) / 0.28);
        mandapamPortalGlow.style.opacity = (portalIn * portalOut * 0.88).toFixed(3);
        mandapamPortalGlow.style.transform = `translate3d(-50%, -50%, 0) scale(${(0.75 + 1.2 * rT).toFixed(3)})`;
      }
      setSlideState(slides.muhurtham, {
        opacity: muhFade,
        z: 3,
        textShiftY: -rT * 26,
        textOpacity: muhTextOut,
      });

      const rsvpAppear = easeInOut(clamp01((rT - 0.26) / 0.4));
      const rsvpScale = 0.64 + 0.36 * easeOutCubic(clamp01((rT - 0.22) / 0.72));
      if (rsvpMediaPlane) {
        rsvpMediaPlane.style.transformOrigin = '50% 50%';
        rsvpMediaPlane.style.transform = `translate3d(-50%, -50%, 0) scale(${rsvpScale.toFixed(4)})`;
      }
      const rsvpTextT = easeOutCubic(clamp01((rT - 0.56) / 0.38));
      setSlideState(slides.rsvp, {
        opacity: rsvpAppear,
        z: 2,
        textShiftY: (1 - rsvpTextT) * 20,
        textOpacity: rsvpTextT,
      });

      setAmbientScene(rT < 0.52 ? 'muhurtham' : 'rsvp');
      return;
    }

    resetMandapamGlow();
    setMuhurthamPlane(1, -50, false);

    // =========================================================================
    // SEGMENT 6 (0.88 -> 1.00): 3D Zoom-In Through RSVP Arch -> Vanakkam Couple Welcome Finale
    // =========================================================================
    hideInactiveSlides(new Set(['rsvp', 'vanakkam']));
    rsvpGlowActive = true;
    const vT = clamp01((p - 0.88) / 0.09);

    const rsvpWalk = easeInOut(clamp01(vT / 0.82));
    const rsvpZoom = 1 + 2.45 * rsvpWalk;
    const rsvpFade = 1 - easeInOut(clamp01((vT - 0.42) / 0.36));
    const rsvpTextOut = 1 - clamp01(vT / 0.26);
    if (rsvpMediaPlane) {
      rsvpMediaPlane.style.transformOrigin = '50% 48%';
      rsvpMediaPlane.style.transform = `translate3d(-50%, -50%, 0) scale(${rsvpZoom.toFixed(4)})`;
    }
    if (rsvpPortalGlow) {
      const portalIn = easeOutCubic(clamp01((vT - 0.08) / 0.38));
      const portalOut = 1 - clamp01((vT - 0.56) / 0.28);
      rsvpPortalGlow.style.opacity = (portalIn * portalOut * 0.88).toFixed(3);
      rsvpPortalGlow.style.transform = `translate3d(-50%, -50%, 0) scale(${(0.75 + 1.2 * vT).toFixed(3)})`;
    }
    setSlideState(slides.rsvp, {
      opacity: rsvpFade,
      z: 3,
      textShiftY: -vT * 24,
      textOpacity: rsvpTextOut,
    });

    const vanAppear = easeInOut(clamp01((vT - 0.26) / 0.4));
    const vanScale = 0.64 + 0.36 * easeOutCubic(clamp01((vT - 0.22) / 0.72));
    if (vanakkamMediaPlane) {
      vanakkamMediaPlane.style.transform = `translate3d(-50%, -50%, 0) scale(${vanScale.toFixed(4)})`;
    }
    const vanTextT = easeOutCubic(clamp01((vT - 0.54) / 0.38));
    if (slides.vanakkam) {
      slides.vanakkam.classList.toggle('is-signing', vT >= 0.62);
    }
    setSlideState(slides.vanakkam, {
      opacity: vanAppear,
      z: 2,
      textShiftY: (1 - vanTextT) * 20,
      textOpacity: vanTextT,
    });

    setAmbientScene(vT < 0.52 ? 'rsvp' : 'vanakkam');
  }

  function scrollToScene(sceneKey) {
    if (!journeyStage) return;
    const targetP = JUMP_PROGRESS[sceneKey] ?? 0;
    window.scrollTo({
      top: layoutCache.stageTop + targetP * layoutCache.maxTravel,
      behavior: 'smooth',
    });
  }

  document.getElementById('enterTempleBtn')?.addEventListener('click', () => {
    scrollToScene('sanctum');
  });

  document.getElementById('jjLogoBtn')?.addEventListener('click', () => {
    scrollToScene('gopuram');
  });

  let targetProgress = 0;
  let renderedProgress = 0;
  let scrollRafId = 0;
  let lastFrameMs = 0;

  function readTargetProgress() {
    if (!journeyStage) return 0;
    const rawScroll = (window.scrollY || window.pageYOffset || 0) - layoutCache.stageTop;
    return clamp01(rawScroll / layoutCache.maxTravel);
  }

  function tickSmoothCamera(nowMs) {
    scrollRafId = 0;
    targetProgress = readTargetProgress();
    const dt = lastFrameMs ? Math.min(0.05, Math.max(0.001, (nowMs - lastFrameMs) / 1000)) : 0.016;
    lastFrameMs = nowMs;

    const diff = targetProgress - renderedProgress;
    if (Math.abs(diff) < 0.00018) {
      renderedProgress = targetProgress;
      updateJourneyCamera(renderedProgress);
      lastFrameMs = 0;
      return;
    }

    const factor = 1 - Math.exp(-dt * 20);
    renderedProgress += diff * factor;
    updateJourneyCamera(renderedProgress);
    scrollRafId = window.requestAnimationFrame(tickSmoothCamera);
  }

  function onScroll() {
    targetProgress = readTargetProgress();
    if (!scrollRafId) {
      lastFrameMs = performance.now();
      scrollRafId = window.requestAnimationFrame(tickSmoothCamera);
    }
  }

  function onResize() {
    measureStageLayout();
    targetProgress = readTargetProgress();
    renderedProgress = targetProgress;
    updateJourneyCamera(renderedProgress);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize, { passive: true });

  /* ---------- Ambient Petals & Fairy-Light Sparkles ---------- */
  function spawnParticles() {
    const flowerClasses = ['petal rose', 'petal jasmine', 'petal', 'petal rose'];
    document.querySelectorAll('.ambient-particles').forEach((container) => {
      const kind = container.dataset.particles;
      const count = kind === 'sparkles' ? 10 : kind === 'flowers' ? 10 : 8;

      for (let i = 0; i < count; i++) {
        const el = document.createElement('span');
        if (kind === 'sparkles') {
          el.className = 'sparkle';
          el.style.left = `${8 + Math.random() * 84}%`;
          el.style.top = `${6 + Math.random() * 68}%`;
          el.style.setProperty('--dur', `${2.4 + Math.random() * 2.8}s`);
          el.style.setProperty('--delay', `${(-Math.random() * 3.5).toFixed(2)}s`);
        } else {
          el.className =
            kind === 'flowers'
              ? flowerClasses[i % flowerClasses.length]
              : kind === 'rose'
                ? 'petal rose'
                : 'petal';
          el.style.left = `${4 + Math.random() * 90}%`;
          const dur = 6.8 + Math.random() * 4.4;
          el.style.setProperty('--dur', `${dur.toFixed(2)}s`);
          el.style.setProperty('--delay', `${(-Math.random() * dur).toFixed(2)}s`);
          el.style.setProperty('--drift', `${(Math.random() - 0.5) * 72}px`);
        }
        container.appendChild(el);
      }
    });
  }

  /* ---------- Wedding Background Music (First song 3:26-4:00 loop until Nichayam, then Nichayam song) ---------- */
  const MAIN_MUSIC_SRC = './assets/wedding-music.mp3';
  const NICHAYAM_MUSIC_SRC = './assets/nichayam-music.mp3';
  const AUDIO_CLIP_OFFSET_AT_400 = 34.0; // Loop opening 3:26-4:00 segment (0..34s) until Nichayam slide
  const bgMusic = document.getElementById('bgMusic') || new Audio(MAIN_MUSIC_SRC);
  if (!bgMusic.getAttribute('src')) {
    bgMusic.src = MAIN_MUSIC_SRC;
  }
  bgMusic.loop = false;
  bgMusic.preload = 'auto';
  bgMusic.autoplay = true;
  bgMusic.muted = false;
  bgMusic.volume = 1.0;

  let isPlaying = false;
  let userToggledMusic = false;
  let activeTrackKey = 'wedding'; // 'wedding' | 'nichayam'
  let audioSection = 'intro'; // 'intro' (3:26..4:00 loop through Welcome Arch) | 'nichayam'
  let pendingSeekTime = null;
  let introLoopTimer = null;
  const musicBtn = document.getElementById('musicToggleBtn');
  const musicHintPill = document.getElementById('musicHintPill');

  function setMusicHintVisible(show) {
    if (!musicHintPill) return;
    musicHintPill.classList.toggle('show', show);
  }

  function getTrackSrc(trackKey) {
    return trackKey === 'nichayam' ? NICHAYAM_MUSIC_SRC : MAIN_MUSIC_SRC;
  }

  function seekAudio(seconds) {
    if (bgMusic.readyState >= 1) {
      try {
        bgMusic.currentTime = seconds;
        pendingSeekTime = null;
      } catch (_) {
        pendingSeekTime = seconds;
      }
    } else {
      pendingSeekTime = seconds;
    }
  }

  function enforceIntroLoopBounds() {
    if (activeTrackKey !== 'wedding' || audioSection !== 'intro') return;
    if (bgMusic.currentTime >= AUDIO_CLIP_OFFSET_AT_400 - 0.04) {
      bgMusic.currentTime = 0;
    }
  }

  function syncAudioWithScroll(p) {
    const nextSection =
      p >= 0.32 || (audioSection === 'nichayam' && p >= 0.285) ? 'nichayam' : 'intro';

    if (nextSection === audioSection) return;
    audioSection = nextSection;

    const nextTrackKey = audioSection === 'nichayam' ? 'nichayam' : 'wedding';
    if (nextTrackKey !== activeTrackKey) {
      const shouldResume = isPlaying || !userToggledMusic;
      activeTrackKey = nextTrackKey;
      pendingSeekTime = 0;
      bgMusic.src = getTrackSrc(activeTrackKey);
      bgMusic.load();
      if (shouldResume) {
        startMusic(false);
      }
    }
  }

  function syncMusicUI(playing) {
    isPlaying = playing;
    if (playing && !introLoopTimer) {
      introLoopTimer = setInterval(enforceIntroLoopBounds, 100);
    } else if (!playing && introLoopTimer) {
      clearInterval(introLoopTimer);
      introLoopTimer = null;
    }
    if (!musicBtn) return;
    musicBtn.classList.toggle('playing', playing);
    musicBtn.setAttribute('aria-pressed', String(playing));
  }

  async function startMusic(showNotification = true) {
    const dict = TRANSLATIONS[currentLang];
    try {
      bgMusic.muted = false;
      const desiredTrack = audioSection === 'nichayam' ? 'nichayam' : 'wedding';
      if (desiredTrack !== activeTrackKey) {
        activeTrackKey = desiredTrack;
        pendingSeekTime = 0;
        bgMusic.src = getTrackSrc(activeTrackKey);
        bgMusic.load();
      }
      if (pendingSeekTime !== null) {
        seekAudio(pendingSeekTime);
      } else if (activeTrackKey === 'wedding' && bgMusic.currentTime >= AUDIO_CLIP_OFFSET_AT_400) {
        seekAudio(0);
      }
      await bgMusic.play();
      clearInteractionListeners();
      setMusicHintVisible(false);
      syncMusicUI(true);
      if (showNotification) showToast(dict.musicOn);
      return true;
    } catch (_) {
      syncMusicUI(false);
      if (!userToggledMusic) setMusicHintVisible(true);
      return false;
    }
  }

  function stopMusic(showNotification = true) {
    const dict = TRANSLATIONS[currentLang];
    bgMusic.pause();
    setMusicHintVisible(false);
    syncMusicUI(false);
    if (showNotification) showToast(dict.musicOff);
  }

  bgMusic.addEventListener('loadedmetadata', () => {
    if (pendingSeekTime !== null) {
      const target = pendingSeekTime;
      pendingSeekTime = null;
      bgMusic.currentTime = target;
    }
  });

  bgMusic.addEventListener('timeupdate', enforceIntroLoopBounds);

  bgMusic.addEventListener('ended', () => {
    seekAudio(0);
    if (isPlaying || !userToggledMusic) {
      bgMusic.play().catch(() => {});
    }
  });

  bgMusic.addEventListener('play', () => syncMusicUI(true));
  bgMusic.addEventListener('pause', () => syncMusicUI(false));

  musicHintPill?.addEventListener('click', (event) => {
    event.stopPropagation();
    startMusic(true);
  });

  musicBtn?.addEventListener('click', (event) => {
    event.stopPropagation();
    userToggledMusic = true;
    clearInteractionListeners();
    if (isPlaying) {
      stopMusic(true);
    } else {
      startMusic(true);
    }
  });

  const INTERACTION_EVENTS = ['pointerdown', 'mousedown', 'touchstart', 'touchend', 'click', 'keydown', 'wheel'];

  function clearInteractionListeners() {
    INTERACTION_EVENTS.forEach((evt) => {
      document.removeEventListener(evt, handleFirstInteraction, { capture: true });
    });
  }

  // Fallback for browsers that block unmuted autoplay until the user's first touch/click/key
  function handleFirstInteraction(event) {
    if (userToggledMusic || isPlaying) return;
    if (event.target && event.target.closest('#musicToggleBtn')) return;
    startMusic(false);
  }

  INTERACTION_EVENTS.forEach((evt) => {
    document.addEventListener(evt, handleFirstInteraction, { capture: true, passive: true });
  });

  bgMusic.addEventListener('canplay', () => {
    if (!userToggledMusic && !isPlaying && activeTrackKey === 'wedding') {
      startMusic(false);
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && !userToggledMusic && !isPlaying) {
      startMusic(false);
    }
  });

  /* ---------- Modals (Schedule/Venue & RSVP) ---------- */
  function openModal(id) {
    document.getElementById(id)?.classList.add('open');
  }

  function closeModal(id) {
    document.getElementById(id)?.classList.remove('open');
  }

  document.getElementById('openScheduleBtn')?.addEventListener('click', () => openModal('scheduleModal'));
  document.querySelectorAll('.open-venue-trigger').forEach((btn) => {
    btn.addEventListener('click', () => openModal('scheduleModal'));
  });
  document.getElementById('openRsvpBtn')?.addEventListener('click', () => openModal('rsvpModal'));

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) backdrop.classList.remove('open');
    });
  });

  document.querySelectorAll('.sched-item[data-jump]').forEach((item) => {
    item.addEventListener('click', () => {
      closeModal('scheduleModal');
      scrollToScene(item.dataset.jump);
    });
  });

  /* ---------- RSVP Submission (Google Sheet Apps Script + Local Storage) ---------- */
  // Deploy the Google Sheet Apps Script as a Web App ("Anyone") and paste its /exec URL below:
  const RSVP_SHEET_WEBAPP_URL =
    'https://script.google.com/macros/s/AKfycbxfF9fhl_HF_AvUOpabxDzSytxeVCVOcqgHCVsjTvqiRRMTATcRatNjanredE7UMUX_/exec';
  const rsvpForm = document.getElementById('rsvpForm');
  const rsvpBanner = document.getElementById('rsvpSavedBanner');
  const rsvpSubmitBtn = rsvpForm?.querySelector('button[type="submit"]');

  function restoreRsvp() {
    try {
      const saved = JSON.parse(localStorage.getItem('jj_wedding_rsvp') || 'null');
      if (saved && saved.name && rsvpBanner) {
        rsvpBanner.textContent = TRANSLATIONS[currentLang].rsvpThanks(saved.name);
        rsvpBanner.classList.add('show');
      }
    } catch (_) {}
  }

  rsvpForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const dict = TRANSLATIONS[currentLang];
    const name = document.getElementById('rsvpName').value.trim();
    const guests = document.getElementById('rsvpCount').value;
    const wishes = document.getElementById('rsvpWishes').value.trim();
    const events = Array.from(document.querySelectorAll('input[name="events"]:checked')).map(
      (c) => c.value
    );

    const payload = {
      name,
      guests,
      events: events.join(', '),
      wishes,
      language: currentLang,
      submittedAt: new Date().toISOString(),
    };

    if (rsvpSubmitBtn) {
      rsvpSubmitBtn.disabled = true;
      rsvpSubmitBtn.textContent = dict.rsvpSending;
    }

    try {
      localStorage.setItem('jj_wedding_rsvp', JSON.stringify(payload));
    } catch (_) {}

    const sheetUrl = RSVP_SHEET_WEBAPP_URL.trim();
    if (sheetUrl) {
      try {
        await fetch(sheetUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(payload),
        });
      } catch (_) {}
    }

    if (rsvpSubmitBtn) {
      rsvpSubmitBtn.disabled = false;
      rsvpSubmitBtn.textContent = dict.submitRsvpBtn;
    }

    closeModal('rsvpModal');
    const msg = dict.rsvpThanks(name);
    if (rsvpBanner) {
      rsvpBanner.textContent = msg;
      rsvpBanner.classList.add('show');
    }
    showToast(msg);
  });

  /* ---------- Save the Date (.ics Calendar Download) ---------- */
  function downloadIcs() {
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//JeevanRaj-JananiPriya//Wedding//EN',
      'BEGIN:VEVENT',
      'UID:nichayathartham-20270207@madurai',
      'DTSTAMP:20261211T000000Z',
      'DTSTART;TZID=Asia/Kolkata:20270207T183000',
      'DTEND;TZID=Asia/Kolkata:20270207T213000',
      'SUMMARY:Nichayathartham — Jeevan Raj SS & Janani Priya T',
      'LOCATION:V.V.M Mahal, Virattipathu, Madurai',
      'DESCRIPTION:Engagement ceremony of Jeevan Raj SS & Janani Priya T.',
      'END:VEVENT',
      'BEGIN:VEVENT',
      'UID:muhurtham-20270208@madurai',
      'DTSTAMP:20261211T000000Z',
      'DTSTART;TZID=Asia/Kolkata:20270208T090000',
      'DTEND;TZID=Asia/Kolkata:20270208T103000',
      'SUMMARY:Subha Muhurtham — Jeevan Raj SS & Janani Priya T',
      'LOCATION:V.V.M Mahal, Virattipathu, Madurai',
      'DESCRIPTION:Wedding Muhurtham of Jeevan Raj SS & Janani Priya T.',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'JeevanRaj-JananiPriya-Wedding.ics';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  document.getElementById('addCalendarBtn')?.addEventListener('click', downloadIcs);
  document.getElementById('modalCalBtn')?.addEventListener('click', downloadIcs);

  /* ---------- Toast Utility ---------- */
  let toastTimer = null;
  function showToast(text) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = text;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  /* ---------- Initialize ---------- */
  spawnParticles();
  applyLanguage(params.get('lang') === 'ta' ? 'ta' : 'en');
  restoreRsvp();
  measureStageLayout();
  targetProgress = readTargetProgress();
  renderedProgress = targetProgress;
  updateJourneyCamera(renderedProgress);
  if (!bgMusic.paused) {
    syncMusicUI(true);
    clearInteractionListeners();
    setMusicHintVisible(false);
  }
  startMusic(false);
})();
