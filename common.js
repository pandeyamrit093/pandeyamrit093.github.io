// Shared by every page: the Nepal flag in the corner, the feedback box and the footer at the end.
// Feedback reaches this Gmail address through the free FormSubmit service (no account needed by visitors).
const FEEDBACK_EMAIL = 'crouter90@gmail.com';
// Visitors who have GitHub can post a public issue on this project instead.
const FEEDBACK_ISSUES = 'https://github.com/pandeyamrit093/pandeyamrit093.github.io/issues/new';
(() => {
  const style = document.createElement('style');
  style.textContent = `
  body{padding-bottom:calc(max(52px,5.9vmin) + 32px)!important}
  #np-flag{position:fixed;right:16px;bottom:16px;width:max(44px,5vmin);height:max(52px,5.9vmin);padding:5px;background:#fff;border-radius:8px;box-shadow:0 2px 8px #0005;z-index:20;pointer-events:none}
  #feedback{max-width:34rem;margin:40px auto 0;padding:20px;background:#fbfaf4;color:#17262a;border-radius:8px;font:16px/1.5 Figtree,system-ui,sans-serif;text-align:left;width:calc(100% - 32px)}
  #feedback h2{margin:0 0 4px;font:600 1.3rem Fraunces,Georgia,serif;color:#17262a}
  #feedback fieldset{border:0;padding:0;margin:10px 0;display:flex;flex-wrap:wrap;gap:14px}
  #feedback input[type=radio]{display:inline-block;width:auto;min-height:0;margin:0 4px 0 0;padding:0;vertical-align:middle}
  #feedback fieldset label{display:inline-block;width:auto;margin:0}
  #feedback legend{padding:0;margin-bottom:4px}
  #feedback textarea{display:block;width:100%;min-height:90px;padding:10px;font:inherit;color:#17262a;background:#fff;border:1px solid #889;border-radius:8px;box-sizing:border-box}
  #feedback button{margin-top:10px;background:#e4572e;color:#fff;border:0;border-radius:99px;padding:.6em 1.8em;font:600 1rem Figtree,system-ui,sans-serif;cursor:pointer;min-height:0}
  #made-by{display:block;margin:24px auto 0;padding:0 16px;text-align:center;color:#e8f1ef;font:600 15px/1.5 Figtree,system-ui,sans-serif}
  #feedback .fb-ways{display:flex;flex-wrap:wrap;gap:10px;margin:0}
  #feedback .fb-ways button{display:inline-flex;align-items:center;gap:8px}
  #feedback .fb-ways button.alt{background:#17262a}
  #feedback .fb-ways button:disabled{opacity:.6}
  #feedback .fb-ways svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
  #fb-note{font-weight:600}
  #feedback small{display:block;margin-top:8px;color:#4d5f63}`;
  document.head.append(style);
  document.body.insertAdjacentHTML('beforeend', `
  <svg id="np-flag" viewBox="-4 -7 95 109" role="img" aria-label="Flag of Nepal"><path d="M0 0L75 47H30L80 97.5H0Z" fill="#dc143c" stroke="#003893" stroke-width="5" stroke-linejoin="miter"/><polygon fill="#fff" points="14.0,33.0 10.2,30.9 14.5,30.3 11.9,26.9 16.1,28.1 14.9,23.9 18.3,26.5 18.9,22.2 21.0,26.0 23.1,22.2 23.7,26.5 27.1,23.9 25.9,28.1 30.1,26.9 27.5,30.3 31.8,30.9 28.0,33.0"/><path fill="#fff" d="M6 28C8 45 34 45 36 28C30 40 12 40 6 28Z"/><polygon fill="#fff" points="22.0,57.0 24.5,62.8 29.5,59.0 28.7,65.3 35.0,64.5 31.2,69.5 37.0,72.0 31.2,74.5 35.0,79.5 28.7,78.7 29.5,85.0 24.5,81.2 22.0,87.0 19.5,81.2 14.5,85.0 15.3,78.7 9.0,79.5 12.8,74.5 7.0,72.0 12.8,69.5 9.0,64.5 15.3,65.3 14.5,59.0 19.5,62.8"/></svg>
  <form id="feedback">
    <h2>Your feedback</h2>
    <fieldset><legend>How was it?</legend>
      <label><input type="radio" name="rating" value="Good" required> Good</label>
      <label><input type="radio" name="rating" value="Okay"> Okay</label>
      <label><input type="radio" name="rating" value="Not good"> Not good</label></fieldset>
    <label for="fb-text">What should we improve to give you the best result?</label>
    <textarea id="fb-text" maxlength="1500"></textarea>
    <p class="fb-ways">
      <button name="way" value="gmail"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M3 7l9 7 9-7"/></svg>Send to Gmail</button>
      <button name="way" value="github" class="alt"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="5" r="2.5"/><circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="7" r="2.5"/><path d="M6 7.5v9M18 9.5c0 5-6 4-11 7.5"/></svg>Send on GitHub</button>
    </p>
    <small>Gmail needs no account; your message passes through the FormSubmit service. GitHub needs a free account and your feedback there is public. Do not include private details.</small>
    <small id="fb-note" role="status"></small>
  </form>
  <footer id="made-by">© 2026 Amrit Pandey</footer>`);
  const form = document.getElementById('feedback'), note = document.getElementById('fb-note');
  let about = '';
  // A tool calls this after it finishes, to ask how it went.
  window.askFeedback = (tool, where) => {
    about = tool;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'link'; b.textContent = 'How did it go? Give feedback';
    b.style.cssText = 'display:block;margin-top:10px;color:#9c3012;text-decoration:underline';
    b.onclick = () => form.scrollIntoView({behavior: 'smooth'});
    where.append(b);
  };
  form.onsubmit = async e => {
    e.preventDefault();
    const rating = form.rating.value, text = document.getElementById('fb-text').value.trim();
    const page = document.title + (about ? ' – ' + about : '');
    if (e.submitter && e.submitter.value === 'github') {
      const body = 'Page: ' + page + '\nRating: ' + rating + '\n\n' + text;
      window.open(FEEDBACK_ISSUES + '?title=' + encodeURIComponent('Feedback: ' + page + ' (' + rating + ')') + '&body=' + encodeURIComponent(body), '_blank', 'noopener');
      note.textContent = 'GitHub opened in a new tab. Press its Submit button to send your feedback.';
      return;
    }
    const buttons = form.querySelectorAll('button[name=way]');
    buttons.forEach(b => b.disabled = true);
    note.textContent = 'Sending…';
    try {
      const r = await fetch('https://formsubmit.co/ajax/' + FEEDBACK_EMAIL, {method: 'POST', headers: {'Content-Type': 'application/json', Accept: 'application/json'},
        body: JSON.stringify({_subject: 'PDF Hunter feedback: ' + rating, page, rating, message: text || '(no message)'})});
      const answer = await r.json();
      if (!r.ok || String(answer.success) !== 'true') throw Error();
      form.reset(); note.textContent = 'Thank you. Your feedback was sent.';
    } catch (err) {
      note.textContent = 'Could not send it. Please try again later, or email ' + FEEDBACK_EMAIL + '.';
    }
    buttons.forEach(b => b.disabled = false);
  };
})();
