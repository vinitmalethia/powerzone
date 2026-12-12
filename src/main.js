(() => {
  const config = window.GYM_CONFIG;
  if (!config) return;
  const $ = (selector, root = document) => root.querySelector(selector);
  const escapeHTML = (value = '') => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const safeUrl = value => {
    try { const url = new URL(value); return ['http:', 'https:', 'tel:', 'mailto:'].includes(url.protocol) ? url.href : ''; }
    catch { return ''; }
  };
  const facilityGrid = $('#facility-grid');
  facilityGrid.innerHTML = config.facilities.map(item => `
    <article class="facility-card reveal">
      <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.alt)}" loading="lazy" />
      <span class="facility-number">${escapeHTML(item.number)} / ${String(config.facilities.length).padStart(2, '0')}</span>
      <div class="facility-info"><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.description)}</p></div>
      <span class="facility-arrow" aria-hidden="true">↗</span>
    </article>`).join('');

  $('#gallery-grid').innerHTML = config.gallery.map(item => `
    <button class="gallery-item ${escapeHTML(item.shape)} reveal" type="button" aria-label="Open image: ${escapeHTML(item.label)}" data-full="${escapeHTML(item.image)}" data-alt="${escapeHTML(item.alt)}">
      <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.alt)}" loading="lazy" /><span>${escapeHTML(item.label)}</span>
    </button>`).join('');

  $('#trainer-grid').innerHTML = config.trainers.map((person, index) => `
    <article class="trainer-card reveal"><div class="trainer-photo"><img src="${escapeHTML(person.image)}" alt="${escapeHTML(person.alt)}" loading="lazy" /></div>
      <div class="trainer-info"><div><h3>${escapeHTML(person.name)}</h3><p>${escapeHTML(person.specialty)}</p></div><span aria-hidden="true">0${index + 1}</span></div></article>`).join('');

  $('#plans-grid').innerHTML = config.plans.map(plan => `
    <article class="plan-card ${plan.featured ? 'featured' : ''} reveal"><span class="plan-duration">${escapeHTML(plan.duration)}</span><h3>${escapeHTML(plan.name)}</h3><p class="plan-detail">${escapeHTML(plan.detail)}</p>
      <div class="plan-price">Price to be updated</div><ul class="plan-benefits">${plan.benefits.map(benefit => `<li>${escapeHTML(benefit)}</li>`).join('')}</ul>
      <a class="button ${plan.featured ? 'button-lime' : 'button-outline'}" href="#contact">Enquire about ${escapeHTML(plan.name)} <span aria-hidden="true">↗</span></a></article>`).join('');

  const goalTabs = $('#goal-tabs'), goalResult = $('#goal-result');
  const renderGoal = goal => {
    const active = goal || config.workoutGoals[0];
    goalTabs.querySelectorAll('button').forEach(button => {
      const selected = button.dataset.goal === active.id;
      button.classList.toggle('active', selected); button.setAttribute('aria-pressed', String(selected));
    });
    goalResult.innerHTML = `<div class="goal-copy"><span class="result-index">GOAL / ${String(config.workoutGoals.indexOf(active) + 1).padStart(2, '0')}</span><h3>${escapeHTML(active.label)}</h3><p>${escapeHTML(active.intro)}</p></div><div class="goal-plan"><span class="result-label">TRAINING CATEGORIES</span><ul class="goal-categories">${active.categories.map((item, index) => `<li><span>0${index + 1}</span>${escapeHTML(item)}</li>`).join('')}</ul></div><div class="goal-examples"><span class="result-label">EXAMPLE MOVEMENTS</span><p>${active.examples.map(escapeHTML).join(' <b>·</b> ')}</p></div>`;
  };
  goalTabs.innerHTML = config.workoutGoals.map((goal, index) => `<button type="button" class="goal-tab ${index === 0 ? 'active' : ''}" data-goal="${escapeHTML(goal.id)}" aria-pressed="${index === 0}"><span>0${index + 1}</span>${escapeHTML(goal.label)}<b aria-hidden="true">↗</b></button>`).join('');
  renderGoal(config.workoutGoals[0]);
  goalTabs.addEventListener('click', event => {
    const button = event.target.closest('[data-goal]');
    if (button) renderGoal(config.workoutGoals.find(goal => goal.id === button.dataset.goal));
  });

  const muscleGroups = config.anatomyGroups;
  const muscleOptions = $('#muscle-options'), muscleInfo = $('#muscle-info'), anatomyModel = $('#anatomy-model'), anatomyStage = $('#anatomy-stage');
  const exerciseGrid = $('#exercise-grid'), exerciseDialog = $('#exercise-dialog'), builderDialog = $('#builder-dialog');
  const modelLabel = $('#anatomy-hover-label');
  let selectedMuscle = muscleGroups[0], rotation = 0, zoom = 1, dragOrigin = null, routine = [];

  const artPoses = {
    bench: '<path class="demo-equipment" d="M68 119h185M89 119v27M231 119v27M48 68h224M65 59v18M255 59v18"/><g class="demo-person"><circle cx="89" cy="91" r="10"/><path d="M100 94q25 1 47 13l35 2M129 105l-6-23 15-11 25 4 14 20M136 71l-9-20 9-3 14 19M157 75l11-24 9 5-5 27M145 109l-10 10M164 110l8 10"/></g>',
    press: '<path class="demo-equipment" d="M80 145h160M111 83v28M209 83v28M105 60h110M117 51v18M203 51v18"/><g class="demo-person"><circle cx="160" cy="91" r="10"/><path d="M160 102v36m0-27-25-10-5-25m30 35 23-10 5-25m-28 62-17 17m17-17 17 17"/></g>',
    pushup: '<path class="demo-equipment" d="M45 143h230"/><g class="demo-person"><circle cx="91" cy="98" r="9"/><path d="M101 101q39-6 81 1l38 4m-119-5-16 34m52-30 6 31m41-30 17 29m-2-30 27 20"/></g>',
    raise: '<path class="demo-equipment" d="M160 142v-8"/><g class="demo-person"><circle cx="160" cy="44" r="10"/><path d="M160 55v48m0-31-45 17m45-17 45 17m-45 14-17 45m17-45 17 45"/><path class="demo-equipment" d="M104 81h20m-4-7v14m80-7h20m-4-7v14"/></g>',
    curl: '<g class="demo-person"><circle cx="160" cy="39" r="10"/><path d="M160 50v52m0-36-23 20-7-27m30 7 23 20 7-27m-30 43-16 47m16-47 16 47"/><path class="demo-equipment" d="M118 56h17m-13-7v14m83 12h18m-14-7v14"/></g>',
    pressdown: '<path class="demo-equipment" d="M112 30h96m-48 0v30"/><g class="demo-person"><circle cx="160" cy="57" r="9"/><path d="M160 67v48m0-32-24 4-9 38m33-42 23 7 8 35m-31-10-16 39m16-39 16 39"/></g><path class="demo-equipment" d="M124 120h17m38 0h17"/>',
    plank: '<path class="demo-equipment" d="M38 145h245"/><g class="demo-person"><circle cx="76" cy="97" r="9"/><path d="M85 101q47-4 92 6l48 11m-133-17-18 28m100-23 18 23m-42-30-4 29m34-23 21 25"/></g>',
    core: '<path class="demo-equipment" d="M47 146h225"/><g class="demo-person"><circle cx="100" cy="73" r="9"/><path d="M108 82q20 11 34 28l35 13m-65-36 18-22m-8 45 30 27m-13-16 38-45m-38 45 19 25m-19-25-20 25"/></g>',
    crunch: '<path class="demo-equipment" d="M49 145h226"/><g class="demo-person"><circle cx="94" cy="98" r="9"/><path d="M102 103q34 3 53 24l31 1m-70-23 20-23m-12 45-14 18m44-18 25 16m-25-16 24-22"/></g>',
    row: '<path class="demo-equipment" d="M218 56v87m-30 0h76m-40-68-49 42-37-2"/><g class="demo-person"><circle cx="117" cy="63" r="9"/><path d="M120 73q18 16 32 32l25 11m-56-32-13 32m44-11-16 31m41-20 20-24"/></g>',
    pulldown: '<path class="demo-equipment" d="M73 28h174v117M102 29v13m116-13v13m-58 1v32m-37 0h74"/><g class="demo-person"><circle cx="160" cy="83" r="9"/><path d="M160 93v42m0-27-33-28m33 28 33-28m-33 55-17 17m17-17 17 17"/></g>',
    squat: '<path class="demo-equipment" d="M68 60h184M82 52v18m172-18v18"/><g class="demo-person"><circle cx="160" cy="48" r="9"/><path d="M160 58v42m0-27-24-13m24 13 24-13m-24 40-29 20 12 26m17-46 29 20-12 26"/></g>',
    hinge: '<path class="demo-equipment" d="M90 127h140m-62-12h30m-68 0h30m-47-5v25m115-25v25"/><g class="demo-person"><circle cx="166" cy="48" r="9"/><path d="M160 59l-24 40 30 16m-30-16-32 22m62-6-13 36m13-36 30 36m-58-52 39 2"/></g>'
  };
  const exerciseArt = (kind, label = '') => { const artId = `demo-glow-${String(label).toLowerCase().replace(/[^a-z0-9]+/g, '-')}`; return `<svg class="exercise-art exercise-art-${escapeHTML(kind)}" viewBox="0 0 320 180" role="img" aria-label="Movement illustration: ${escapeHTML(label)}"><defs><linearGradient id="${artId}" x1="0" x2="1"><stop stop-color="#c6ff36" stop-opacity=".14"/><stop offset="1" stop-color="#c6ff36" stop-opacity="0"/></linearGradient></defs><rect width="320" height="180" fill="#111611"/><rect width="320" height="180" fill="url(#${artId})"/><path class="demo-gridline" d="M0 150h320M40 0v180m80-180v180m80-180v180m80-180v180"/><g class="demo-pose">${artPoses[kind] || artPoses.press}</g><circle class="demo-orbit" cx="268" cy="38" r="18"/><path class="demo-arrow" d="M258 39a10 10 0 0 1 17-7m0 0v-7m0 7h-7"/></svg>`; };

  const findExercise = id => {
    for (const group of muscleGroups) { const exercise = group.exercises.find(item => item.id === id); if (exercise) return { group, exercise }; }
    return null;
  };
  const renderMuscle = group => {
    selectedMuscle = group;
    muscleOptions.querySelectorAll('button').forEach(button => {
      const active = button.dataset.muscle === group.id; button.classList.toggle('active', active); button.setAttribute('aria-pressed', String(active));
    });
    anatomyModel.querySelectorAll('.muscle-group').forEach(part => {
      const active = part.dataset.muscle === group.id; part.classList.toggle('selected', active); part.setAttribute('aria-pressed', String(active));
      const name = part.dataset.label || group.label; part.setAttribute('title', name);
    });
    $('#muscle-name').textContent = group.label; $('#muscle-index').textContent = `${group.index} / 06`; modelLabel.textContent = `${group.label.toUpperCase()} / SELECTED`;
    muscleInfo.innerHTML = `<p class="muscle-description">${escapeHTML(group.description)}</p><div class="muscle-detail-grid"><div><span>PRIMARY MUSCLES</span><p>${group.primary.map(item => `<i>${escapeHTML(item)}</i>`).join('')}</p></div><div><span>SECONDARY MUSCLES</span><p>${group.secondary.map(item => `<i>${escapeHTML(item)}</i>`).join('')}</p></div><div><span>DIFFICULTY</span><p>${escapeHTML(group.difficulty)}</p></div><div><span>EQUIPMENT</span><p>${escapeHTML(group.equipment)}</p></div></div>`;
    $('#exercise-count').textContent = `${String(group.exercises.length).padStart(2, '0')} MOVES`;
    exerciseGrid.innerHTML = group.exercises.map((exercise, index) => { const added = routine.some(item => item.id === exercise.id); return `<article class="exercise-card" data-exercise-card="${escapeHTML(exercise.id)}"><button type="button" class="exercise-preview" data-preview="${escapeHTML(exercise.id)}" aria-label="Preview ${escapeHTML(exercise.name)}">${exerciseArt(exercise.kind, exercise.name)}<span class="exercise-number">${String(index + 1).padStart(2, '0')} / ${escapeHTML(group.label.toUpperCase())}</span><span class="exercise-card-copy"><span>${escapeHTML(exercise.focus)}</span><strong>${escapeHTML(exercise.name)}</strong><span class="exercise-meta">${escapeHTML(exercise.difficulty)} <i>·</i> ${escapeHTML(exercise.equipment)}</span><span class="exercise-open-label">VIEW MOVEMENT ↗</span></span></button><button type="button" class="exercise-add ${added ? 'added' : ''}" data-add-exercise="${escapeHTML(exercise.id)}">${added ? 'ADDED TO ROUTINE' : 'ADD TO ROUTINE'} <b>${added ? '✓' : '+'}</b></button></article>`; }).join('');
  };
  muscleOptions.innerHTML = muscleGroups.map(group => `<button type="button" class="muscle-option" data-muscle="${escapeHTML(group.id)}" aria-pressed="false"><span>${escapeHTML(group.index)}</span>${escapeHTML(group.label)}<b aria-hidden="true">↗</b></button>`).join('');
  renderMuscle(selectedMuscle);

  const updateRotation = () => {
    const angle = ((rotation % 360) + 360) % 360; anatomyModel.style.setProperty('--rotation', `${rotation}deg`);
    const rear = angle >= 90 && angle < 270; anatomyModel.dataset.view = rear ? 'back' : 'front';
    $('#anatomy-angle').textContent = angle > 45 && angle < 135 ? 'ROTATING' : angle >= 135 && angle < 225 ? 'BACK VIEW' : angle >= 225 && angle < 315 ? 'ROTATING' : 'FRONT VIEW';
  };
  $('#view-toggle').addEventListener('click', () => { rotation = (rotation % 360) < 90 || (rotation % 360) >= 270 ? 180 : 0; updateRotation(); });
  $('.model-zoom').addEventListener('click', event => {
    const button = event.target.closest('[data-zoom]'); if (!button) return;
    zoom = Math.max(.8, Math.min(1.4, zoom + Number(button.dataset.zoom))); anatomyModel.style.setProperty('--zoom', zoom); $('#zoom-value').textContent = `${Math.round(zoom * 100)}%`;
  });
  $('#model-reset').addEventListener('click', () => { rotation = 0; zoom = 1; updateRotation(); anatomyModel.style.setProperty('--zoom', '1'); $('#zoom-value').textContent = '100%'; modelLabel.textContent = 'TAP A MUSCLE TO EXPLORE'; });
  anatomyStage.addEventListener('pointerdown', event => {
    if (event.target.closest('.muscle-group')) return;
    dragOrigin = { x: event.clientX, rotation, pointer: event.pointerId }; anatomyStage.setPointerCapture(event.pointerId);
  });
  anatomyStage.addEventListener('pointermove', event => {
    if (!dragOrigin || dragOrigin.pointer !== event.pointerId) return;
    rotation = dragOrigin.rotation + (event.clientX - dragOrigin.x) * .55; updateRotation();
  });
  const endAnatomyDrag = () => { dragOrigin = null; };
  anatomyStage.addEventListener('pointerup', endAnatomyDrag); anatomyStage.addEventListener('pointercancel', endAnatomyDrag);
  anatomyStage.addEventListener('pointerover', event => { const part = event.target.closest('.muscle-group'); if (part) modelLabel.textContent = part.dataset.label || selectedMuscle.label; });
  anatomyStage.addEventListener('pointerout', event => { if (event.target.closest('.muscle-group') && !event.relatedTarget?.closest?.('.muscle-group')) modelLabel.textContent = `${selectedMuscle.label.toUpperCase()} / SELECTED`; });
  anatomyStage.addEventListener('click', event => { const part = event.target.closest('.muscle-group'); if (part) renderMuscle(muscleGroups.find(group => group.id === part.dataset.muscle)); });
  anatomyStage.addEventListener('keydown', event => {
    const part = event.target.closest('.muscle-group');
    if (part && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); renderMuscle(muscleGroups.find(group => group.id === part.dataset.muscle)); return; }
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); rotation += event.key === 'ArrowLeft' ? -20 : 20; updateRotation(); }
  });
  muscleOptions.addEventListener('click', event => { const button = event.target.closest('[data-muscle]'); if (button) renderMuscle(muscleGroups.find(group => group.id === button.dataset.muscle)); });

  const renderExerciseDetail = exerciseId => {
    const result = findExercise(exerciseId); if (!result) return;
    const { group, exercise } = result;
    $('#exercise-detail').innerHTML = `<div class="exercise-detail-layout"><div class="exercise-detail-visual">${exerciseArt(exercise.kind, exercise.name)}<span>MOVEMENT DIAGRAM / ${escapeHTML(exercise.focus.toUpperCase())}</span></div><div class="exercise-detail-copy"><p class="eyebrow"><span class="eyebrow-line"></span> ${escapeHTML(group.label.toUpperCase())} / MOVEMENT ${escapeHTML(group.index)}</p><h2 id="exercise-modal-title">${escapeHTML(exercise.name)}</h2><p class="exercise-detail-intro">${escapeHTML(exercise.focus)} for the ${escapeHTML(group.label.toLowerCase())} group.</p><div class="exercise-detail-stats"><div><span>TARGET</span><b>${escapeHTML(group.primary.slice(0, 2).join(' · '))}</b></div><div><span>EQUIPMENT</span><b>${escapeHTML(exercise.equipment)}</b></div><div><span>DIFFICULTY</span><b>${escapeHTML(exercise.difficulty)}</b></div><div><span>STARTING POINT</span><b>${exercise.sets} sets · ${escapeHTML(exercise.reps)}</b></div></div><div class="exercise-instructions"><div><h3>HOW TO MOVE</h3><ol>${exercise.steps.map(step => `<li>${escapeHTML(step)}</li>`).join('')}</ol></div><div><h3>COMMON MISTAKES</h3><ul>${exercise.mistakes.map(item => `<li>${escapeHTML(item)}</li>`).join('')}</ul></div></div><button class="button button-lime detail-add" type="button" data-add-exercise="${escapeHTML(exercise.id)}">Add to my workout <span>＋</span></button></div></div>`;
  };
  const exerciseDetail = $('#exercise-detail');
  exerciseGrid.addEventListener('click', event => {
    const preview = event.target.closest('[data-preview]');
    if (preview) { renderExerciseDetail(preview.dataset.preview); exerciseDialog.showModal(); return; }
    const add = event.target.closest('[data-add-exercise]'); if (add) addExercise(add.dataset.addExercise);
  });
  exerciseDialog.addEventListener('click', event => {
    const add = event.target.closest('[data-add-exercise]'); if (add) addExercise(add.dataset.addExercise);
    if (event.target === exerciseDialog) exerciseDialog.close();
  });
  $('.dialog-close').addEventListener('click', () => exerciseDialog.close());
  $('.builder-close').addEventListener('click', () => builderDialog.close());
  $('.builder-done').addEventListener('click', () => builderDialog.close());

  const routineKey = 'power-zone-workout-v1';
  try { routine = JSON.parse(localStorage.getItem(routineKey) || '[]').filter(item => item && typeof item.id === 'string' && findExercise(item.id)).map(item => ({ id: item.id, sets: Math.max(1, Math.min(10, Number(item.sets) || 3)), reps: String(item.reps || '8–12').slice(0, 16) })); } catch { routine = []; }
  const saveRoutine = () => { try { localStorage.setItem(routineKey, JSON.stringify(routine)); } catch { /* The builder remains usable for this visit. */ } };
  const renderBuilder = () => {
    const list = $('#builder-list'), empty = $('#builder-empty'); empty.hidden = routine.length > 0;
    $('#builder-summary').textContent = `${String(routine.length).padStart(2, '0')} ${routine.length === 1 ? 'EXERCISE' : 'EXERCISES'}`;
    list.innerHTML = routine.map(item => {
      const result = findExercise(item.id); if (!result) return '';
      return `<article class="builder-exercise" data-routine-id="${escapeHTML(item.id)}"><div class="builder-exercise-top"><div><span>${escapeHTML(result.group.label.toUpperCase())} / ${escapeHTML(result.exercise.focus.toUpperCase())}</span><h3>${escapeHTML(result.exercise.name)}</h3></div><button type="button" data-remove-exercise="${escapeHTML(item.id)}" aria-label="Remove ${escapeHTML(result.exercise.name)}">×</button></div><div class="builder-fields"><label>SETS<input type="number" min="1" max="10" value="${item.sets}" data-routine-field="sets" data-id="${escapeHTML(item.id)}" /></label><label>REPS / TIME<input type="text" maxlength="16" value="${escapeHTML(item.reps)}" data-routine-field="reps" data-id="${escapeHTML(item.id)}" /></label><button type="button" data-remove-exercise="${escapeHTML(item.id)}">REMOVE</button></div></article>`;
    }).join('');
  };
  function addExercise(exerciseId) {
    const result = findExercise(exerciseId); if (!result) return;
    if (!routine.some(item => item.id === exerciseId)) routine.push({ id: exerciseId, sets: result.exercise.sets, reps: result.exercise.reps });
    saveRoutine(); renderBuilder(); exerciseDialog.close();
    renderMuscle(selectedMuscle);
    const addButton = [...document.querySelectorAll('.exercise-add')].find(button => button.dataset.addExercise === exerciseId);
    if (addButton) addButton.classList.add('added');
    modelLabel.textContent = `${result.exercise.name.toUpperCase()} / ADDED`;
  }
  renderBuilder();
  $('#builder-open').addEventListener('click', () => { renderBuilder(); builderDialog.showModal(); });
  $('#builder-reset').addEventListener('click', () => { routine = []; saveRoutine(); renderBuilder(); renderMuscle(selectedMuscle); });
  $('#builder-list').addEventListener('click', event => {
    const button = event.target.closest('[data-remove-exercise]'); if (!button) return;
    routine = routine.filter(item => item.id !== button.dataset.removeExercise); saveRoutine(); renderBuilder(); renderMuscle(selectedMuscle);
  });
  $('#builder-list').addEventListener('change', event => {
    const field = event.target.closest('[data-routine-field]'); if (!field) return;
    const item = routine.find(entry => entry.id === field.dataset.id); if (!item) return;
    if (field.dataset.routineField === 'sets') item.sets = Math.max(1, Math.min(10, Number(field.value) || 1));
    else item.reps = field.value.trim().slice(0, 16) || '8–12';
    saveRoutine(); renderBuilder();
  });
  renderMuscle(selectedMuscle);

  const rows = [
    ['Location', config.address, config.mapsUrl, 'Get directions'],
    ['Call', config.phone, config.phone ? `tel:${config.phone.replace(/[^+\d]/g, '')}` : '', 'Call now'],
    ['WhatsApp', config.whatsapp, config.whatsapp ? `https://wa.me/${config.whatsapp.replace(/\D/g, '')}` : '', 'WhatsApp enquiry'],
    ['Hours', config.openingHours, '', ''],
    ['Rating', config.rating ? `${config.rating.value} based on ${config.rating.reviewCount} reviews` : '', '', ''],
    ['Amenities', (config.amenities || []).join(' · '), '', ''],
    ['Payments', (config.paymentMethods || []).join(' · '), '', ''],
    ['Email', config.email, config.email ? `mailto:${config.email}` : '', 'Email us'],
    ['Instagram', config.instagramUrl, config.instagramUrl, 'Visit profile']
  ];
  $('#contact-details').innerHTML = rows.map(([label, value, href, linkLabel]) => {
    const isUrl = safeUrl(href);
    const shown = value ? escapeHTML(value) : 'To be confirmed';
    return `<dl class="contact-row"><dt>${escapeHTML(label)}</dt><dd class="${value ? '' : 'unset'}">${isUrl && linkLabel ? `<a href="${escapeHTML(isUrl)}"${isUrl.startsWith('http') ? ' target="_blank" rel="noopener noreferrer"' : ''}>${shown} <span aria-hidden="true">↗</span></a>` : shown}</dd></dl>`;
  }).join('');
  const footerLinks = [];
  if (config.phone) footerLinks.push(`<a href="tel:${escapeHTML(config.phone.replace(/[^+\d]/g, ''))}">Call POWER ZONE</a>`);
  if (config.email) footerLinks.push(`<a href="mailto:${escapeHTML(config.email)}">${escapeHTML(config.email)}</a>`);
  if (safeUrl(config.instagramUrl)) footerLinks.push(`<a href="${escapeHTML(safeUrl(config.instagramUrl))}" target="_blank" rel="noopener noreferrer">Instagram ↗</a>`);
  if (!footerLinks.length) footerLinks.push('<span>Contact details to be confirmed</span>');
  $('#footer-contact').innerHTML = footerLinks.join('');
  if (safeUrl(config.whatsapp)) {
    const floating = $('#floating-contact');
    floating.href = safeUrl(`https://wa.me/${config.whatsapp.replace(/\D/g, '')}`);
    floating.target = '_blank'; floating.rel = 'noopener noreferrer'; floating.setAttribute('aria-label', 'Enquire with Power Zone on WhatsApp');
  }
  document.title = `${config.name} | ${config.city || 'Train Stronger. Live Stronger.'}`;
  $('#year').textContent = new Date().getFullYear();

  const header = $('.site-header');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 24);
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
  const menuButton = $('.menu-toggle'), mobileMenu = $('#mobile-menu');
  const closeMenu = () => {
    menuButton.setAttribute('aria-expanded', 'false'); menuButton.setAttribute('aria-label', 'Open menu');
    mobileMenu.classList.remove('open'); mobileMenu.setAttribute('aria-hidden', 'true'); mobileMenu.inert = true; document.body.classList.remove('menu-open');
  };
  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(open)); menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mobileMenu.classList.toggle('open', open); mobileMenu.setAttribute('aria-hidden', String(!open)); mobileMenu.inert = !open; document.body.classList.toggle('menu-open', open);
    if (open) mobileMenu.querySelector('a').focus();
  });
  mobileMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') { closeMenu(); menuButton.focus(); } });

  const lightbox = $('.lightbox'), lightboxImage = $('.lightbox img');
  $('#gallery-grid').addEventListener('click', event => {
    const button = event.target.closest('.gallery-item'); if (!button) return;
    lightboxImage.src = button.dataset.full; lightboxImage.alt = button.dataset.alt; lightbox.showModal();
  });
  $('.lightbox-close').addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', event => { if (event.target === lightbox) lightbox.close(); });

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), { threshold: .12 });
    revealItems.forEach(item => observer.observe(item));
  } else revealItems.forEach(item => item.classList.add('visible'));
  const cinematicImages = [...document.querySelectorAll('.about-image-wrap img, .facility-card img, .gallery-item img, .training-band > img, .contact-image img')];
  if (cinematicImages.length && !window.matchMedia('(prefers-reduced-motion: reduce)').matches && window.innerWidth > 700) {
    let parallaxFrame = 0;
    const updateParallax = () => {
      parallaxFrame = 0;
      for (const image of cinematicImages) {
        const bounds = image.parentElement.getBoundingClientRect();
        if (bounds.bottom < -100 || bounds.top > innerHeight + 100) continue;
        const progress = (bounds.top + bounds.height / 2 - innerHeight / 2) / innerHeight;
        image.style.setProperty('--parallax-offset', `${Math.max(-11, Math.min(11, -progress * 17))}px`);
      }
    };
    window.addEventListener('scroll', () => { if (!parallaxFrame) parallaxFrame = requestAnimationFrame(updateParallax); }, { passive: true });
    updateParallax();
  }
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) $('#power-intro').remove();
  else window.setTimeout(() => $('#power-intro')?.classList.add('intro-finished'), 480);
})();
