// Quoted CSV fields may contain commas, doubled quotes and line breaks.
function parseStories(csv) {
  const rows = [];
  let row = [], field = '', quoted = false;
  const text = csv.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n') + '\n';
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (char === '"') {
      if (quoted && text[i + 1] === '"') {
        field += '"';
        i++;
      } else {
        quoted = !quoted;
      }
    } else if (!quoted && (char === ',' || char === '\n')) {
      row.push(field.trim());
      field = '';
      if (char === '\n') {
        if (row.some(Boolean)) rows.push(row);
        row = [];
      }
    } else {
      field += char;
    }
  }
  const headers = rows.shift() || [];
  const columns = ['Testimonial', 'Programme attended', 'Date'].map(key => headers.indexOf(key));
  if (quoted || columns.includes(-1)) throw new Error('Invalid testimonial CSV');
  return rows.filter(row => row.length === headers.length && row[columns[0]])
    .map(row => columns.map(index => row[index]));
}

function storyElement(tag, text, className) {
  const element = document.createElement(tag);
  element.textContent = text;
  if (className) element.className = className;
  return element;
}

function storyCard([quote, programme, date]) {
  const card = storyElement('figure', '', 'testimonial-card');
  const caption = storyElement('figcaption', programme);
  if (date) caption.append(storyElement('span', date, 'story-date'));
  card.append(storyElement('blockquote', quote.replace(/^“([\s\S]*)”$/, '$1'), 'quote-text'), caption);
  return card;
}

async function readStories() {
  // Browsers restrict fetch() between local files, but allow sibling scripts.
  if (location.protocol === 'file:') {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'js/testimonials-preview.js';
      script.onload = () => resolve(window.previewTestimonials);
      script.onerror = () => reject(new Error('Missing local testimonial preview'));
      document.head.append(script);
    });
  }
  const response = await fetch('sheets/testimonial.csv', { cache: 'no-cache' });
  if (!response.ok) throw new Error('Testimonials unavailable');
  return response.text();
}

async function loadStories(container) {
  try {
    const stories = parseStories(await readStories());
    if (!stories.length) {
      container.textContent = 'No stories available yet.';
      return;
    }
    if (container.dataset.stories === 'grid') {
      container.className = 'testimonials-page-grid';
      container.replaceChildren(...stories.map(storyCard));
      return;
    }

    let index = 0;
    const counter = storyElement('span', '', 'testimonial-counter');
    const show = offset => {
      index = (index + offset + stories.length) % stories.length;
      container.replaceChildren(storyCard(stories[index]));
      counter.textContent = (index + 1) + ' / ' + stories.length;
    };
    show(0);
    if (stories.length === 1) return;
    const controls = storyElement('div', '', 'slider-controls');
    const arrow = (label, symbol, offset) => {
      const button = storyElement('button', symbol, 'slider-btn');
      button.setAttribute('aria-label', label);
      button.onclick = () => show(offset);
      return button;
    };
    controls.append(arrow('Previous story', '‹', -1), counter, arrow('Next story', '›', 1));
    container.after(controls);
  } catch (error) {
    console.error(error);
    container.textContent = 'Stories could not be loaded. Please refresh the page to try again.';
  }
}

loadStories(document.querySelector('[data-stories]'));
