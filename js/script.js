// Team ke Fiverr gig ke reviews

const reviews = [
  {
    name: "yasmineloise",
    country: "United States",
    stars: 5.0,
    text: "Muhammad Arslan and his team are incredible. I sent a message and within 30 minutes, I was on a Zoom call discussing my AI video project."
  },
  {
    name: "simplytruth56",
    country: "United States",
    stars: 5.0,
    text: "Muhammad Arslan exceeded my expectations. He brought my vision to life and delivered an amazing result. Absolutely outstanding work!"
  },
  {
    name: "sameerdmans",
    country: "Netherlands",
    stars: 5.0,
    text: "Working with Muhammad Arslan was one of my best experiences. He is truly professional, underpromised and overdelivered."
  },
  {
    name: "radrain",
    country: "United States",
    stars: 4.3,
    text: "Muhammad Arslan is one of the nicest and most accommodating creators I have worked with. His AI video work was impressive and creative."
  },
  {
    name: "Matt",
    country: "United States",
    stars: 5.0,
    text: "Absolutely incredible work by Muhammad Arslan. His video editing, animation and design skills are excellent. I will definitely work with him again."
  },
  {
    name: "valeriewelch800",
    country: "United States",
    stars: 4.7,
    text: "Muhammad Arslan took the idea in my head and brought it to life. I wanted realistic AI animation, and he delivered exactly what I wanted."
  },
  {
    name: "propertydigest",
    country: "Nigeria",
    stars: 5.0,
    text: "An impressive delivery by Muhammad Arslan. He paid close attention to every detail and made the entire experience unique."
  },
  {
    name: "hallomamistudio",
    country: "Germany",
    stars: 5.0,
    text: "Working with Muhammad Arslan was a wonderful experience. He understood my vision and created a beautiful, emotional AI video."
  },
  {
    name: "jawad_ali111",
    country: "Saudi Arabia",
    stars: 5.0,
    text: "I had an excellent experience working with Muhammad Arslan on my educational video project. He was professional, creative and committed to quality."
  },
  {
    name: "steve100123",
    country: "United Kingdom",
    stars: 5.0,
    text: "I'm absolutely delighted with the video created by Muhammad Arslan. He listened carefully, understood my vision and delivered beyond expectations."
  },
  {
    name: "Nidal Altun",
    country: "Turkey",
    stars: 5.0,
    text: "Working with Muhammad Arslan was excellent from start to finish. The quality exceeded my expectations, and communication was professional and fast."
  },
  {
    name: "michalis_gr",
    country: "Czech Republic",
    stars: 4.3,
    text: "Great work by Muhammad Arslan. His AI video production skills are impressive, and he is responsive and very cooperative."
  },
  {
    name: "inan1988",
    country: "Germany",
    stars: 5.0,
    text: "I'm completely satisfied with Muhammad Arslan's work. The delivery time was met, communication was good, and the final product met my expectations."
  },
  {
    name: "Jawad Ali S.",
    stars: 5.0,
    date: "December 10, 2026",
    text: "Muhammad Arslan is seriously good at what he does. I hired him to create an AI video ad, and the final result was way better than I expected."
  },
  {
    name: "Verified Client",
    stars: 5.0,
    date: "November 17, 2026",
    text: "Muhammad Arslan delivered outstanding AI Native UGC, Yapper Style Video Ads, and Meta Ads for our DTC supplement and health & wellness brand."
  }
];


// flag ke liye country code
const flags = {
  "United States": "us", "Netherlands": "nl", "Nigeria": "ng", "Germany": "de",
  "Saudi Arabia": "sa", "United Kingdom": "gb", "Turkey": "tr", "Czech Republic": "cz"
};
const avatarColors = ["#6366F1", "#EC4899", "#10B981", "#F59E0B", "#0EA5E9", "#8B5CF6"];

// chota helper: element banao
const el = (tag, css, text) => {
  const node = document.createElement(tag);
  if (css) node.style.cssText = css;
  if (text) node.textContent = text;
  return node;
};

const list = document.getElementById("review-list");
if (list && reviews.length) {
  // section ki summary: is gig ki asal rating
  const star = document.querySelector("#reviews .st");
  if (star) star.parentElement.parentElement.innerHTML =
    '<div style="font:700 56px \'Space Grotesk\',sans-serif">4.8</div><div><div class="st" style="margin:0">★★★★★</div><div style="color:#A9B0C2;font-size:14px;margin-top:4px">64 reviews on my Fiverr gig</div></div>';

  list.style.marginTop = "48px";

  // sirf ek line
  const wrap = el("div");
  wrap.className = "mq";
  const track = el("div");
  track.className = "mt";
  track.style.animation = "none";

  // do dafa, taake slider bina ruke chale
  [...reviews, ...reviews].forEach((r, n) => {
    const card = el("div", "background:#FFFFFF;border-color:#E5E7EB;display:flex;flex-direction:column");
    card.className = "rc";

    const stars = el("div", "color:#F59E0B", "★".repeat(Math.floor(r.stars)) + " " + r.stars);
    stars.className = "st";
    const text = el("div", "color:#1F2433;flex:1", r.text);

    // profile icon + naam + flag
    const person = el("div", "display:flex;align-items:center;gap:12px;margin-top:18px");
    const avatar = el("div",
      "width:42px;height:42px;flex:none;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#FFFFFF;font-weight:700;font-size:18px;background:" +
      avatarColors[(n % reviews.length) % avatarColors.length],
      r.name.charAt(0).toUpperCase());

    const info = el("div");
    const name = el("div", "color:#111827;font-weight:600;font-size:14px", r.name);
    const country = el("div", "display:flex;align-items:center;gap:6px;color:#5B6275;font-size:13px;margin-top:2px");
    const flag = el("img", "width:20px;height:auto;border-radius:2px");
    flag.src = "https://flagcdn.com/w40/" + flags[r.country] + ".png";
    flag.alt = "";
    country.append(flag, el("span", "", r.country));

    info.append(name, country);
    person.append(avatar, info);
    card.append(stars, text, person);
    track.append(card);
  });

  wrap.append(track);
  list.append(wrap);

  // line left chale; mouse upar ho to ruk jaye
  const move = track.animate(
    [{ transform: "translateX(0)" }, { transform: "translateX(-50%)" }],
    { duration: 130000, iterations: Infinity }
  );
  wrap.addEventListener("mouseenter", () => move.pause());
  wrap.addEventListener("mouseleave", () => move.play());
}

// Ek video chale to baqi ruk jayen
document.addEventListener("play", e => {
  document.querySelectorAll("video").forEach(v => { if (v !== e.target) v.pause(); });
}, true);

// Mobile menu link dabane par band ho
document.querySelectorAll(".mn a").forEach(a =>
  a.addEventListener("click", () => a.closest("details").open = false));

// Contact form -> WhatsApp
const form = document.getElementById("contact-form");
if (form) form.addEventListener("submit", () => {
  const f = form.elements;
  f.text.value = "Hello Arslan, I found your website and want to discuss a project." +
    "\n\nName: " + f.nm.value + "\nEmail / WhatsApp: " + f.ct.value +
    "\nService: " + f.sv.value + "\nBudget: " + f.bd.value + "\n\nMessage: " + f.msg.value;
});

// Heading ka badalta text: UGC -> VSL -> Pixar -> Clay
const words = document.querySelector(".wl");
if (words) {
  words.style.setProperty("animation", "none", "important");
  let i = 0;
  setInterval(() => {
    const from = i;
    i = (i + 1) % words.children.length;
    words.animate(
      [{ transform: `translateY(${-from * 1.1}em)` }, { transform: `translateY(${-i * 1.1}em)` }],
      { duration: 900, easing: "ease-in-out", fill: "forwards" }
    );
  }, 3500);
}

// Section screen par aaye tab animation chale
if ("IntersectionObserver" in window) {
  const style = document.createElement("style");
  style.textContent = ".wait:before,.wait:after,.wait *{animation-play-state:paused!important}";
  document.head.append(style);

  const items = document.querySelectorAll(".sv, .cnt4");
  const seen = new IntersectionObserver(entries => {
    entries.forEach(({ isIntersecting, target: el }) => {
      if (!isIntersecting) return;
      seen.unobserve(el);
      if (el.classList.contains("cnt4")) {
        // ginti dobara shuru karo
        el.style.animation = "none";
        void el.offsetWidth;
        el.style.animation = "";
        return;
      }
      el.style.opacity = "";
      el.classList.remove("wait");
      el.animate(
        [{ opacity: 0, transform: "translateY(40px)" }, { opacity: 1, transform: "none" }],
        { duration: 900, easing: "cubic-bezier(.2,.7,.2,1)" }
      );
    });
  }, { rootMargin: "0px 0px -15% 0px" });

  items.forEach(el => {
    if (el.classList.contains("sv")) {
      el.style.setProperty("animation", "none", "important");
      el.style.opacity = "0";
      el.classList.add("wait");
    }
    seen.observe(el);
  });
}

// Har video ke center mein yellow play button
document.querySelectorAll("video").forEach(v => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.setAttribute("aria-label", "Video play karein");
  btn.innerHTML = '<svg width="30" height="30" viewBox="0 0 24 24" fill="#0B0C12" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  btn.style.cssText = "position:absolute;width:68px;height:68px;padding:0;border:0;border-radius:50%;background:#FFB020;display:flex;align-items:center;justify-content:center;transform:translate(-50%,-50%);cursor:pointer;z-index:2;box-shadow:0 8px 24px rgba(0,0,0,.45)";

  const box = v.parentElement;
  if (getComputedStyle(box).position === "static") box.style.position = "relative";
  v.after(btn);

  // pulse animation: button se lehar nikalti rahe
  btn.animate(
    [
      { boxShadow: "0 0 0 0 rgba(255,176,32,.7)", scale: "1" },
      { boxShadow: "0 0 0 18px rgba(255,176,32,0)", scale: "1.08", offset: 0.7 },
      { boxShadow: "0 0 0 0 rgba(255,176,32,0)", scale: "1" }
    ],
    { duration: 1800, iterations: Infinity, easing: "ease-out" }
  );

  // button ko video ke bilkul beech mein rakho (screen size badle tab bhi)
  const center = () => {
    btn.style.left = v.offsetLeft + v.offsetWidth / 2 + "px";
    btn.style.top = v.offsetTop + v.offsetHeight / 2 + "px";
  };
  center();
  if ("ResizeObserver" in window) {
    const watch = new ResizeObserver(center);
    watch.observe(v);
    watch.observe(box);
  } else {
    window.addEventListener("resize", center);
  }

  btn.addEventListener("click", e => {
    e.preventDefault();
    e.stopPropagation();
    v.play();
  });
  // video chale to button chup, ruke to wapas
  v.addEventListener("play", () => btn.style.display = "none");
  ["pause", "ended"].forEach(n => v.addEventListener(n, () => {
    btn.style.display = "flex";
    center();
  }));
});

// Thumbnail black ho to video ka aage wala frame dikhao
document.querySelectorAll("video:not([poster])").forEach(v => {
  const times = [0.1, 1, 2, 3, 5];
  let i = 0, started = false;

  // frame kaala hai ya nahi (average brightness)
  const isDark = () => {
    const c = document.createElement("canvas");
    c.width = c.height = 32;
    const ctx = c.getContext("2d");
    ctx.drawImage(v, 0, 0, 32, 32);
    const d = ctx.getImageData(0, 0, 32, 32).data;
    let sum = 0;
    for (let p = 0; p < d.length; p += 4) sum += d[p] + d[p + 1] + d[p + 2];
    return sum / (32 * 32 * 3) < 30;
  };

  const check = () => {
    if (started) return;
    try {
      if (isDark() && i < times.length - 1 && times[i + 1] < v.duration) v.currentTime = times[++i];
    } catch (err) {
      // browser frame parhne na de to seedha 2 second wala frame
      v.removeEventListener("seeked", check);
      v.currentTime = Math.min(2, v.duration / 2);
    }
  };

  const begin = () => { if (!started) v.currentTime = times[0]; };
  v.addEventListener("seeked", check);
  v.preload = "auto";
  if (v.readyState >= 1) begin();
  else v.addEventListener("loadedmetadata", begin, { once: true });

  // pehli dafa play par video shuru se chale
  v.addEventListener("play", () => {
    started = true;
    v.currentTime = 0;
  }, { once: true });
});