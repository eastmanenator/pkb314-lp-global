(() => {
  'use strict';

  const en = document.documentElement.lang === 'en';
  const contact = document.querySelector('.stopka a[href^="mailto:"]').textContent.trim();
  const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
  const application = document.getElementById('formularz');
  const state = new URLSearchParams(location.search);

  // Etykiety reagujące na działania gościa. Pozostałe teksty są w plikach HTML.
  const ui = en
    ? {
        menuClose: 'Close menu',
        resumeSlides: 'Resume slideshow',
        resumeLogos: 'Resume scrolling partner logos',
        slideOf: ' of ',
        other: 'Other city [add the name of your town or city]',
        check: 'Check the highlighted fields. ',
        edit: 'Add the name of your town or city, then send the message from your email app.',
        ready: 'Your message is ready. Send it from your email app to complete your request.',
        hello: 'Hello,',
        prompts: {
          name: 'Enter your full name.',
          company: 'Enter your company name.',
          country: 'Enter your country of origin.',
          city: 'Choose a city or select “Other city”.',
          email: 'Enter a valid email address, e.g. alex@example.com.',
          phone: 'Enter a phone number with at least 7 digits.',
          consent: 'Please tick the box to allow us to respond to your request.',
        },
        membership: {
          subject: 'PKB314 Global membership application',
          message:
            'I would like to apply for PKB314 Global membership for my company. Please put me in touch with the club director and invite me to a meeting.',
        },
        invite: {
          title: 'Request an invitation to the Warsaw debate',
          info: 'Join us for the launch on 11 January 2027. We’ll send you the venue, start time and programme in our reply. A request does not guarantee a place.',
          subject: 'Invitation request for the Warsaw debate on 11 January 2027',
          message:
            'Please send me an invitation to the PKB314 Global launch and debate in Warsaw on 11 January 2027.',
        },
        region: {
          title: 'A club in your region',
          info: 'Choose the city where you’d like to attend meetings. We’ll let you know when a club opens in your region.',
          subject: 'PKB314 Global club opening notification',
          message: 'Please let me know when a club opens in my chosen region.',
        },
      }
    : {
        menuClose: 'Zamknij menu',
        resumeSlides: 'Wznów pokaz zdjęć',
        resumeLogos: 'Wznów przewijanie partnerów',
        slideOf: ' z ',
        other: 'Inne miasto [wpisz nazwę miejscowości]',
        check: 'Sprawdź zaznaczone pola. ',
        edit: 'Dopisz nazwę miejscowości i wyślij wiadomość w swoim programie pocztowym.',
        ready:
          'Wiadomość jest gotowa. Wyślij ją w swoim programie pocztowym, żeby zgłoszenie do nas dotarło.',
        hello: 'Dzień dobry,',
        prompts: {
          name: 'Wpisz imię i nazwisko.',
          company: 'Wpisz nazwę firmy.',
          country: 'Wpisz kraj pochodzenia.',
          city: 'Wybierz miasto lub opcję „Inne miasto”.',
          email: 'Wpisz pełny adres e-mail, np. anna@firma.pl.',
          phone: 'Wpisz numer telefonu z co najmniej 7 cyframi.',
          consent: 'Zaznacz zgodę, abyśmy mogli odpowiedzieć na zgłoszenie.',
        },
        membership: {
          subject: 'Zgłoszenie PKB314 Global',
          message:
            'Chcę zgłosić swoją firmę do PKB314 Global. Proszę o kontakt z Dyrektorem Klubu i zaproszenie na spotkanie.',
        },
        invite: {
          title: 'Zaproszenie na debatę w Warszawie',
          info: 'Poproś o zaproszenie na otwarcie 11 stycznia 2027. Miejsce, godzinę i program prześlemy w odpowiedzi. Samo zgłoszenie nie gwarantuje miejsca.',
          subject: 'Zaproszenie na debatę 11 stycznia 2027 w Warszawie',
          message: 'Proszę o zaproszenie na otwarcie klubu i debatę w Warszawie 11 stycznia 2027.',
        },
        region: {
          title: 'Otwarcie w Twoim regionie',
          info: 'Wskaż miasto, w którym chcesz uczestniczyć w spotkaniach. Powiadomimy Cię, gdy ruszy klub w tym województwie.',
          subject: 'Powiadomienie o otwarciu klubu PKB314 Global',
          message: 'Proszę o informację, gdy ruszy klub w wybranym regionie.',
        },
      };

  // Zwykłe odnośniki działają również przez file:// i bez JavaScriptu.
  // Przekazujemy tylko sekcję, rodzaj zgłoszenia i numer miasta z publicznej listy.
  function initLanguages() {
    const current = document.querySelector('.lang-link[aria-current]');
    const other = document.querySelector('.lang-link:not([aria-current])');
    const target = other.getAttribute('href');
    const sections = [...document.querySelectorAll('main section[id]:not([hidden])')].reverse();
    const bar = document.querySelector('#belka');
    const mapButton = document.querySelector('[data-cta=region_info]');
    current.addEventListener('click', (e) => e.preventDefault());
    function updateTarget() {
      const y = bar.getBoundingClientRect().bottom + 40;
      const section = sections.find((el) => el.getBoundingClientRect().top <= y);
      const atEnd = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
      const id = atEnd ? 'apply' : section?.id;
      const url = new URL(target, document.baseURI);
      if (id && id !== 'top') url.hash = id;
      if (id === 'apply') {
        if (application.dataset.purpose !== 'membership')
          url.searchParams.set('purpose', application.dataset.purpose);
        const city = application.elements.city.selectedIndex;
        if (city > 0) url.searchParams.set('city', city);
      } else if (id === 'clubs' && mapButton.dataset.city) {
        const city = [...application.elements.city.options].findIndex(
          (option) => option.value === mapButton.dataset.city,
        );
        if (city > 0) url.searchParams.set('city', city);
      }
      other.href = url.href;
    }
    for (const event of ['focus', 'pointerdown', 'click', 'contextmenu'])
      other.addEventListener(event, updateTarget);
  }

  /* Nawigacja. Odnośniki pozostają dostępne również bez skryptów. */
  function initNavigation() {
    const root = document.documentElement;
    const header = document.querySelector('#belka');
    const menu = document.querySelector('#nav');
    const burger = document.querySelector('#burger');
    const menuOpen = burger.querySelector('.sr').textContent;
    const compact = matchMedia('(max-width: 1120px)');
    function setOpen(open) {
      header.classList.toggle('rozwinieta', open);
      menu.classList.toggle('otwarte', open);
      burger.setAttribute('aria-expanded', String(open));
      burger.querySelector('.sr').textContent = open ? ui.menuClose : menuOpen;
      document.body.style.overflow = open ? 'hidden' : '';
      document.querySelector('main').inert = open;
      document.querySelector('footer').inert = open;
      if (open) menu.querySelector('a').focus({ preventScroll: true });
    }
    burger.addEventListener('click', () => setOpen(!menu.classList.contains('otwarte')));
    menu.addEventListener('click', (e) => {
      if (e.target.closest('a')) setOpen(false);
    });
    header.querySelector('.znak').addEventListener('click', () => setOpen(false));
    compact.addEventListener('change', () => setOpen(false));
    document.addEventListener('keydown', (e) => {
      if (!menu.classList.contains('otwarte')) return;
      if (e.key === 'Escape') {
        setOpen(false);
        burger.focus();
      }
      if (e.key === 'Tab') {
        const first = menu.querySelector('a');
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          burger.focus();
        }
        if (!e.shiftKey && document.activeElement === burger) {
          e.preventDefault();
          first.focus();
        }
      }
    });
    const links = Array.from(menu.querySelectorAll('ul a'));
    const sections = links.map((a) => document.querySelector(a.hash));
    let active, frame;
    const mark = () => {
      frame = null;
      const n = sections.findIndex((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= innerHeight * 0.36 && r.bottom > innerHeight * 0.36;
      });
      header.classList.toggle('przewinieta', window.scrollY > 26);
      if (active === n) return;
      active = n;
      links.forEach((a, i) =>
        i === n ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current'),
      );
    };
    function scheduleMark() {
      if (!frame) frame = requestAnimationFrame(mark);
    }
    window.addEventListener('scroll', scheduleMark, { passive: true });
    window.addEventListener('resize', scheduleMark);
    mark();
    root.classList.add('js');
  }

  // Współdzielone reguły galerii i paska partnerów. Ruch zatrzymuje się
  // po opuszczeniu widoku, zmianie karty lub otwarciu menu albo okna dialogowego.
  function watchPlayback(element, update) {
    const main = element.closest('main');
    let inView = !('IntersectionObserver' in window);
    function refresh() {
      update(inView && !document.hidden && !main.inert);
    }
    if (!inView) {
      const observer = new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
        refresh();
      });
      observer.observe(element);
    }
    document.addEventListener('visibilitychange', refresh);
    new MutationObserver(refresh).observe(main, { attributes: true, attributeFilter: ['inert'] });
    return refresh;
  }

  /* Galeria. Zegar zdjęć i panoramowanie zatrzymują się razem. */
  function initGallery() {
    const box = document.querySelector('.hero-foto');
    const slides = Array.from(box.querySelectorAll('.slajd'));
    const controls = box.querySelector('.przewijanie');
    const bars = box.querySelectorAll('.pozycja i');
    const pause = controls.querySelector('.pauza');
    const pauseLabel = pause.getAttribute('aria-label');
    const [prev, next] = controls.querySelectorAll('button:not(.pauza)');
    const reduced = motionPreference;
    const interval = 5000;
    box.style.setProperty('--czas', interval + 'ms');
    let current = 0,
      paused = reduced.matches;
    let timer,
      deadline,
      remaining = interval;

    const sync = watchPlayback(box, (visible) => {
      const running = !paused && visible;
      box.classList.toggle('odtwarza', running);
      if (running && !timer) {
        deadline = performance.now() + remaining;
        timer = setTimeout(() => show(current + 1, false), remaining);
      } else if (!running && timer) {
        remaining = Math.max(0, deadline - performance.now());
        clearTimeout(timer);
        timer = null;
      }
    });
    function setPaused(value) {
      paused = value;
      pause.classList.toggle('wstrzymana', paused);
      pause.title = paused ? ui.resumeSlides : pauseLabel;
      pause.setAttribute('aria-label', pause.title);
      sync();
    }
    function show(n, manual = true) {
      clearTimeout(timer);
      timer = null;
      remaining = interval;
      const previous = current;
      current = (n + slides.length) % slides.length;
      // Cofnięcie w trakcie przejścia odwraca zanikanie tej samej warstwy.
      const reverse = slides[current].classList.contains('przenika');
      const top = reverse ? current : previous;
      slides.forEach((slide, i) => {
        slide.classList.toggle('przenika', i === top && !reduced.matches);
        slide.classList.toggle('pod-spodem', reverse && i === previous && !reduced.matches);
        slide.classList.toggle('aktywny', i === current);
        slide.setAttribute('aria-hidden', String(i !== current));
        bars[i].classList.toggle('teraz', i === current);
      });
      if (manual)
        box.querySelector('#opis-slajdu').textContent =
          current + 1 + ui.slideOf + slides.length + '. ' + slides[current].alt;
      sync();
    }
    box.addEventListener('transitionend', (e) => {
      if (e.propertyName !== 'opacity' || !e.target.classList.contains('przenika')) return;
      slides.forEach((slide) => slide.classList.remove('przenika', 'pod-spodem'));
    });

    reduced.addEventListener('change', () => {
      slides.forEach((slide) => slide.classList.remove('przenika', 'pod-spodem'));
      setPaused(reduced.matches);
    });
    controls.hidden = false;
    pause.addEventListener('click', () => setPaused(!paused));
    prev.addEventListener('click', () => show(current - 1));
    next.addEventListener('click', () => show(current + 1));
    controls.addEventListener('focusin', (e) => {
      if (!controls.contains(e.relatedTarget) && e.target.matches(':focus-visible')) setPaused(true);
    });
    controls.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        show(current + (e.key === 'ArrowRight' ? 1 : -1));
      }
    });
    let start;
    box.addEventListener(
      'touchstart',
      (e) => {
        start = e.touches.length === 1 ? e.touches[0] : null;
      },
      { passive: true },
    );
    box.addEventListener(
      'touchend',
      (e) => {
        if (!start) return;
        const dx = e.changedTouches[0].clientX - start.clientX;
        const dy = e.changedTouches[0].clientY - start.clientY;
        if (Math.abs(dx) > 50 && Math.abs(dx) > 1.5 * Math.abs(dy)) show(current + (dx < 0 ? 1 : -1));
        start = null;
      },
      { passive: true },
    );
    bars[0].classList.add('teraz');
    setPaused(paused);
  }

  /* Druga kopia zapewnia ciągłość ruchu. Czytnik ekranu odczytuje listę tylko raz. */
  function initPartners() {
    const section = document.querySelector('#partnerzy');
    const windowEl = section.querySelector('.partnerzy-okno');
    const track = section.querySelector('.partnerzy-tor');
    const list = track.querySelector('ul');
    const button = section.querySelector('button');
    const motion = matchMedia('(prefers-reduced-motion: no-preference)');
    const pauseLabel = button.getAttribute('aria-label');
    const copy = list.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    copy.querySelectorAll('a').forEach((a) => (a.tabIndex = -1));
    let paused = false;
    const sync = watchPlayback(section, (visible) => {
      section.classList.toggle('odtwarza', motion.matches && visible && !paused);
    });
    function configure() {
      if (motion.matches) track.append(copy);
      else copy.remove();
      section.classList.toggle('w-petli', motion.matches);
      button.hidden = !motion.matches;
      sync();
    }
    function toggle() {
      paused = !paused;
      button.classList.toggle('wstrzymano', paused);
      button.title = paused ? ui.resumeLogos : pauseLabel;
      button.setAttribute('aria-label', button.title);
      sync();
    }
    button.title = pauseLabel;
    button.addEventListener('click', toggle);
    list.addEventListener('focusin', (event) => {
      if (!motion.matches || !event.target.matches(':focus-visible')) return;
      const link = event.target.getBoundingClientRect();
      const frame = windowEl.getBoundingClientRect();
      if (link.left >= frame.left + 16 && link.right <= frame.right - 16) return;
      const scroll = track.getAnimations()[0];
      if (scroll)
        scroll.currentTime =
          (scroll.effect.getTiming().duration * event.target.closest('li').offsetLeft) / list.offsetWidth;
    });
    motion.addEventListener('change', configure);
    configure();
  }

  /* Delikatne wejścia tylko przy pierwszym przewinięciu do elementu.
   Bez skryptów i bez obserwatora cała treść pozostaje na miejscu. */
  function initReveals() {
    const reduced = motionPreference;
    if (reduced.matches || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const groups = new Map();
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          observer.unobserve(target);
          if (reduced.matches) continue;
          const parent = target.parentElement;
          const index = groups.get(parent) || 0;
          groups.set(parent, index + 1);
          if (index) target.style.setProperty('--zwloka', Math.min(index, 3) * 65 + 'ms');
          target.classList.add('widoczne');
        }
      },
      { rootMargin: '0px 0px -24px 0px' },
    );
    const targets = [
      '.eyebrow',
      '.fakt',
      '.pytania-debaty li',
      '.gosc',
      '.gospodarz',
      '.rozmowa',
      '.przy-stole',
      '.kluby-bok',
      '.kameralnie',
      '.przyklad',
      '.spot-foto figure',
      '.tryb',
      '.mapa',
      '.cena',
      '.zawiera li',
      '.faq details',
      '.kroki li',
      '.stopka-w>div',
      '.prawa',
    ];
    document.querySelectorAll(targets.join(',')).forEach((el) => observer.observe(el));
  }

  /* Przykładowe pytania uczestnika. Bez automatycznego przewijania. */
  function initQuestions() {
    const rozmowa = document.querySelector('.rozmowa');
    const questions = rozmowa.querySelectorAll('#rozmowa-przyklad span');
    const button = rozmowa.querySelector('button');
    let index = 0;
    button.hidden = false;
    button.addEventListener('click', () => {
      questions[index].setAttribute('aria-hidden', 'true');
      index = (index + 1) % questions.length;
      questions[index].removeAttribute('aria-hidden');
    });
  }

  /* Wybór miasta jest dostępny z mapy i z listy obsługującej klawiaturę. */
  function initRegions() {
    const section = document.querySelector('#clubs');
    const button = section.querySelector('[data-cta=region_info]');
    const label = button.querySelector('span');
    const regular = label.textContent;
    const invite = document.querySelector('#warsaw .btn span').textContent;
    const areas = Array.from(section.querySelectorAll('g[data-woj]'));
    const rows = Array.from(section.querySelectorAll('.miasta li'));
    const pin = section.querySelector('.pinezka');
    const city = application.elements.city;
    let picked = -1;
    function highlight(j) {
      const key = j < 0 ? 0 : j;
      areas.forEach((area, i) => area.classList.toggle('pokaz', i === key));
      rows.forEach((row, i) => row.classList.toggle('pokaz', i === key));
      const point = areas[key].querySelector('circle');
      const x = (+point.getAttribute('cx') / 680) * 100;
      const y = (+point.getAttribute('cy') / 637) * 100;
      pin.style.left = x + '%';
      pin.style.top = y + '%';
      pin.style.setProperty('--pos', x < 28 ? '-16%' : x > 72 ? '-84%' : '-50%');
      const name = rows[key].querySelector('.m').textContent;
      if (pin.textContent !== name) {
        const text = document.createElement('span');
        text.textContent = name;
        pin.replaceChildren(text);
      }
      pin.classList.toggle('pod', y < 16);
    }
    function select(index) {
      picked = index === picked ? -1 : index;
      rows.forEach((row, i) =>
        row.querySelector('button').setAttribute('aria-pressed', String(i === picked)),
      );
      highlight(picked);
      label.textContent = picked === 0 ? invite : regular;
      button.dataset.purpose = picked === 0 ? 'invite' : 'region';
      button.dataset.city = picked === -1 ? '' : city.options[picked + 1].value;
      button.setAttribute(
        'aria-label',
        label.textContent + (picked === -1 ? '' : ' – ' + rows[picked].querySelector('.m').textContent),
      );
    }
    rows.forEach((row, i) => {
      const choice = document.createElement('button');
      choice.type = 'button';
      choice.setAttribute('aria-pressed', 'false');
      choice.append(...row.childNodes);
      row.append(choice);
      const area = areas[i];
      area.querySelectorAll('circle').forEach((point) => {
        const x = Number(point.getAttribute('cx'));
        point.style.setProperty('--czas-miasta', Math.round((x / 680) * 460) + 'ms');
      });
      for (const target of [choice, area]) {
        target.addEventListener('click', () => select(i));
        target.addEventListener('pointerenter', (e) => {
          if (e.pointerType !== 'touch') highlight(i);
        });
        target.addEventListener('pointerleave', () => highlight(picked));
      }
      choice.addEventListener('focus', () => highlight(i));
      choice.addEventListener('blur', () => highlight(picked));
    });
    const preselected = Number(state.get('city')) - 1;
    if (location.hash === '#clubs' && rows[preselected]) select(preselected);
    else highlight(-1);
  }

  document.querySelectorAll('.faq details').forEach((el, i) => (el.open = i === 0));

  /* Ustawienia cookies w podglądzie, bez analityki i zapisu zgód. */
  function initCookies() {
    const dialog = document.getElementById('zgody');
    const trigger = document.querySelector('[data-zgody-ustawienia]');
    const before = document.querySelectorAll('body > :is(header,main,footer)');
    function toggle(open) {
      dialog.hidden = !open;
      before.forEach((e) => (e.inert = open));
      if (open) dialog.querySelector('button').focus({ preventScroll: true });
      else trigger.focus({ preventScroll: true });
    }
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      toggle(true);
    });
    dialog.addEventListener('click', (e) => {
      if (e.target.closest('[data-zgoda]')) toggle(false);
    });
    dialog.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') toggle(false);
      if (e.key === 'Tab') {
        const first = dialog.querySelector('a'),
          last = dialog.querySelector('button:last-child');
        if (e.shiftKey && e.target === first) {
          e.preventDefault();
          last.focus();
        }
        if (!e.shiftKey && e.target === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* Temat wiadomości wynika z wybranego odnośnika. */
  function initForm() {
    const f = application;
    const city = f.elements.city;
    const status = document.getElementById('komunikat');
    const copy = document.getElementById('kopia');
    const title = document.querySelector('#apply h2');
    const info = document.querySelector('#apply .form-txt h2 + p');
    const steps = document.querySelector('#apply .kroki');
    const warsaw = city.querySelector('option[value="Warsaw"]');
    const originalTitle = title.textContent.trim();
    const originalInfo = info.textContent.trim();

    function resetStatus() {
      status.textContent = '';
      status.className = 'komunikat';
      copy.hidden = true;
      copy.open = false;
      document.getElementById('tresc-maila').value = '';
    }
    function showError(field, message) {
      const id = 'blad-' + field.name;
      let hint = document.getElementById(id);
      const label = field.closest('label');
      const target = field.type === 'checkbox' ? label : field;
      target.classList.toggle('zly', Boolean(message));
      field.setAttribute('aria-invalid', message ? 'true' : 'false');
      if (!message) {
        if (hint) hint.remove();
        field.removeAttribute('aria-describedby');
        return;
      }
      if (!hint) {
        hint = document.createElement('span');
        hint.className = 'blad-pola';
        hint.id = id;
        if (field.type === 'checkbox') label.after(hint);
        else label.append(hint);
      }
      hint.textContent = message;
      field.setAttribute('aria-describedby', id);
    }

    let purpose = 'membership';
    let previousCity = '';
    f.dataset.purpose = purpose;
    function setPurpose(next, selectedCity) {
      purpose = next;
      f.dataset.purpose = purpose;
      const topic = ui[purpose];
      title.textContent = topic.title || originalTitle;
      info.textContent = topic.info || originalInfo;
      steps.hidden = purpose !== 'membership';
      if (!city.disabled) previousCity = city.value;
      city.disabled = purpose === 'invite';
      warsaw.disabled = purpose === 'region';
      city.value = city.disabled ? 'Warsaw' : selectedCity || previousCity;
      if (warsaw.disabled && city.value === 'Warsaw') city.value = '';
      showError(city, '');
      resetStatus();
    }
    document.querySelectorAll('a[href="#apply"]').forEach((link) => {
      link.addEventListener('click', () =>
        setPurpose(link.dataset.purpose || 'membership', link.dataset.city),
      );
    });
    const purposeParam = state.get('purpose');
    const chosen = city.options.item(Number(state.get('city')));
    if (location.hash === '#apply') {
      setPurpose(['invite', 'region'].includes(purposeParam) ? purposeParam : 'membership', chosen?.value);
    }
    const prompts = ui.prompts;
    function errorFor(field) {
      if (field.disabled || !field.required) return '';
      const value = field.value.trim();
      if (!value || !field.validity.valid) return prompts[field.name];
      if (field.name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) return prompts.email;
      if (field.name === 'phone' && (!/^[0-9 +().-]+$/.test(value) || value.replace(/\D/g, '').length < 7))
        return prompts.phone;
      return '';
    }
    f.addEventListener('input', (event) => {
      const field = event.target;
      if (field.getAttribute('aria-invalid') === 'true') showError(field, errorFor(field));
      resetStatus();
    });

    f.addEventListener('submit', (event) => {
      event.preventDefault();
      resetStatus();
      const invalid = [];
      f.querySelectorAll('[required]').forEach((field) => {
        const error = errorFor(field);
        showError(field, error);
        if (error) invalid.push(field);
      });
      if (invalid.length) {
        status.textContent = ui.check + errorFor(invalid[0]);
        status.className = 'komunikat blad';
        invalid[0].focus();
        return;
      }
      if (f.elements.website.value) return;
      const topic = ui[purpose];
      const subject = topic.subject + ': ' + f.elements.company.value.trim();
      const lines = [...f.querySelectorAll('.pola label')].map((label) => {
        const key = label.firstChild.textContent.trim().replace(/\s*\*$/, '');
        const field = label.querySelector('input,select');
        const value =
          field === city
            ? city.value === 'Other'
              ? ui.other
              : city.selectedOptions[0].textContent
            : field.value.trim();
        return key + ': ' + value;
      });
      const consent = f
        .querySelector('.zgoda span')
        .textContent.trim()
        .replace(/\s*\*$/, '')
        .replace(/\s+/g, ' ');
      const body = [ui.hello, '', topic.message, '', ...lines, '', consent].join('\r\n');
      document.getElementById('tresc-maila').value = body;
      copy.hidden = false;
      status.textContent = city.value === 'Other' ? ui.edit : ui.ready;
      location.href =
        'mailto:' + contact + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
    f.querySelector('[type=submit]').disabled = false;
  }

  initNavigation();
  initLanguages();
  initGallery();
  initPartners();
  initReveals();
  initQuestions();
  initRegions();
  initCookies();
  initForm();
})();
