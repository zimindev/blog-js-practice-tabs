# JavaScript Practice: Accessible Tabs with Arrow Keys 🗂️

![JavaScript Practice: Accessible Tabs with Arrow Keys](cover.png)

> Make tabs that work with a mouse, keyboard and screen reader: ARIA roles, arrow keys, and a link to a particular tab.

📖 Read on the blog: [blog.zimin.dev/javascript-practice-accessible-tabs](https://blog.zimin.dev/javascript-practice-accessible-tabs/)

▶️ Live demo: [zimindev.github.io/blog-js-practice-tabs](https://zimindev.github.io/blog-js-practice-tabs/)

Hi, friends! Tabs seem to be a trifle: click, show, hide. But try to control most of them from the keyboard. Let's make the right ones.

## HTML

```html
<div class="tabs">
  <div role="tablist" aria-label="About the product">
    <button role="tab" id="tab-about" aria-controls="about" aria-selected="true">About</button>
    <button role="tab" id="tab-delivery" aria-controls="delivery" aria-selected="false" tabindex="-1">Delivery</button>
    <button role="tab" id="tab-reviews" aria-controls="reviews" aria-selected="false" tabindex="-1">Reviews</button>
  </div>

  <section role="tabpanel" id="about" aria-labelledby="tab-about" tabindex="0">
    <p>Light shoes for running every day.</p>
  </section>
  <section role="tabpanel" id="delivery" aria-labelledby="tab-delivery" tabindex="0" hidden>
    <p>One or two days. Free from $50.</p>
  </section>
  <section role="tabpanel" id="reviews" aria-labelledby="tab-reviews" tabindex="0" hidden>
    <p>Olena: "I ran my first ten kilometres!"</p>
  </section>
</div>
```

- `role="tablist"`, `tab`, `tabpanel`: a screen reader will say "tab, 1 of 3, selected".
- `aria-controls` and `aria-labelledby` connect a button with its panel.
- `tabindex="-1"` on inactive tabs: with Tab you get only to the active one, and then move with the arrows.

## JavaScript

```javascript
for (const tabs of document.querySelectorAll('.tabs')) {
  const buttons = [...tabs.querySelectorAll('[role="tab"]')];

  function select(next, focus = true) {
    for (const button of buttons) {
      const active = button === next;
      button.setAttribute('aria-selected', String(active));
      button.tabIndex = active ? 0 : -1;
      document.getElementById(button.getAttribute('aria-controls')).hidden = !active;
    }
    if (focus) next.focus();
  }

  tabs.addEventListener('click', (event) => {
    const button = event.target.closest('[role="tab"]');
    if (button) select(button);
  });

  tabs.addEventListener('keydown', (event) => {
    const current = buttons.indexOf(event.target);
    if (current === -1) return;

    const last = buttons.length - 1;
    const next = {
      ArrowRight: current === last ? 0 : current + 1,
      ArrowLeft: current === 0 ? last : current - 1,
      Home: 0,
      End: last,
    }[event.key];

    if (next === undefined) return;
    event.preventDefault();
    select(buttons[next]);
  });

  // a link such as /product/#delivery opens the needed tab
  const fromUrl = buttons.find((b) => '#' + b.getAttribute('aria-controls') === location.hash);
  if (fromUrl) select(fromUrl, false);
}
```

Thanks to the outer loop there can be several sets of tabs on a page, and they do not interfere with each other.

## CSS

```css
[role="tablist"] {
  display: flex;
  gap: 4px;
  overflow-x: auto;
  border-bottom: 2px solid #30363d;
}

[role="tab"] {
  color: inherit;
  background: none;
  border-radius: 10px 10px 0 0;
}

[role="tab"][aria-selected="true"] {
  color: #79c0ff;
  box-shadow: inset 0 -3px #79c0ff;
}

[role="tabpanel"] { padding: 18px 20px; }
:focus-visible { outline: 3px solid #ffcf5c; outline-offset: -3px; }
```

The styles depend on `aria-selected`, so you do not need a separate `.active` class, and the look will never differ from what the screen reader says.

## If JavaScript did not load

With our HTML the visitor will see only the first panel. If the content is important, do not write `hidden` in the HTML, but add it from the script: then without JavaScript all the panels will be visible one below another.

## When tabs are unnecessary

Do not hide something that people should compare or that everybody needs: prices, conditions, main features. Many will not click.

## Code examples

The demo is in `index.html`, `style.css` and `script.js`. All snippets from the article as separate files:

- [01-html.html](examples/01-html.html)
- [02-javascript.js](examples/02-javascript.js)
- [03-css.css](examples/03-css.css)

---

Author: [Sasha Zimin](https://zimin.dev) · Blog: [blog.zimin.dev](https://blog.zimin.dev)
