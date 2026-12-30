// 各章節的互動功能
function bindChapterInteractions(id) {
  document.querySelectorAll(".tour").forEach(setupTour);
  if (id === "blog-tags") {
    const input = document.getElementById("kw-input"),
      out = document.getElementById("kw-url");
    const href = () => {
      const name = input.value
        .trim()
        .replace(/%/g, "%25")
        .replace(/ /g, "%20")
        .replace(/&/g, "%26")
        .replace(/#/g, "%23")
        .replace(/"/g, "%22");
      return `href="/blog-search?searchTerm=${name || "關鍵字"}"`;
    };
    input.oninput = () => (out.textContent = href());
    input.oninput();
    document.getElementById("kw-copy").onclick = () => {
      if (!input.value.trim()) return showToast("請先輸入關鍵字名稱");
      navigator.clipboard.writeText(href()).then(
        () => showToast("已複製 href"),
        () => showToast("無法複製，請手動選取"),
      );
    };
  }
  if (id === "typography") {
    const specs = {
      desktop: [
        [
          "Display",
          "64px",
          "font-serif text-4xl sm:text-5xl font-bold text-navy",
        ],
        ["H1", "48px", "font-serif text-3xl font-bold text-navy"],
        ["H2", "36px", "font-serif text-2xl font-bold text-navy"],
        ["H3", "28px", "font-serif text-xl font-semibold text-navy"],
        ["Sub-L", "20px", "font-serif text-lg text-slateInk"],
        ["Body", "18px", "font-serif text-base text-slateInk"],
        ["Caption", "15px", "font-serif text-xs text-muted"],
      ],
      tablet: [
        ["Display", "48px", "font-serif text-3xl font-bold text-navy"],
        ["H1", "38px", "font-serif text-2xl font-bold text-navy"],
        ["H2", "30px", "font-serif text-xl font-bold text-navy"],
        ["H3", "26px", "font-serif text-lg font-semibold text-navy"],
        ["Sub-L", "18px", "font-serif text-base text-slateInk"],
        ["Body", "17px", "font-serif text-sm text-slateInk"],
        ["Caption", "14px", "font-serif text-xs text-muted"],
      ],
      mobile: [
        ["Display", "36px", "font-serif text-2xl font-bold text-navy"],
        ["H1", "30px", "font-serif text-xl font-bold text-navy"],
        ["H2", "26px", "font-serif text-lg font-bold text-navy"],
        ["H3", "23px", "font-serif text-base font-semibold text-navy"],
        ["Sub-L", "17px", "font-serif text-sm text-slateInk"],
        ["Body", "16px", "font-serif text-sm text-slateInk"],
        ["Caption", "13px", "font-serif text-[11px] text-muted"],
      ],
    };
    const renderSpecimen = (bp) => {
      const box = document.getElementById("typo-specimen");
      if (!box) return;
      box.innerHTML = specs[bp]
        .map(
          ([label, px, cls]) => `
        <div class="flex items-baseline justify-between gap-4 border-b border-stone/70 pb-2 last:border-none last:pb-0">
          <div class="${cls}">嚮癒 Heal Forward · ${label}</div>
          <span class="font-mono text-xs text-accent shrink-0">${px}</span>
        </div>
      `,
        )
        .join("");
    };
    renderSpecimen("desktop");
    document.querySelectorAll(".bp-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".bp-btn").forEach((b) => {
          b.className =
            "bp-btn px-3 py-1.5 rounded-lg text-xs font-semibold text-slateInk";
        });
        btn.className =
          "bp-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-accent text-white";
        renderSpecimen(btn.dataset.bp);
      });
    });
  }

  if (id === "typography")
    document.getElementById("goto-kit").onclick = () => {
      const d = document.getElementById("kit-guide");
      if (!d.open) d.querySelector("summary").click();
      d.scrollIntoView({ behavior: "smooth" });
    };

  if (id === "inward") {
    const cat = document.getElementById("card-cat"),
      url = document.getElementById("card-url"),
      out = document.getElementById("card-code");
    const alts = {
      自己: "嚮內一問 - 關於自己的內心提問卡片",
      關係: "嚮內一問 - 人際關係與情感對話卡片",
      工作: "嚮內一問 - 工作與職涯反思卡片",
      Self: "A Question Within - A card for asking yourself",
      Love: "A Question Within - A card for relationships and emotions",
      Work: "A Question Within - A card for work and career reflection",
    };
    const line = () =>
      `{img: "${url.value.trim().replace(/["\\<>\s]/g, "") || "圖片路徑"}", alt: "${alts[cat.value]}"},`;
    const show = () => {
      out.textContent = line();
    };
    cat.onchange = url.oninput = show;
    document.getElementById("card-copy").onclick = () =>
      url.value.trim()
        ? copyText(line(), "已複製")
        : showToast("請先貼上圖片路徑");
    show();
  }

  if (id === "image-optimization") setupConverter();

  if (id === "blog-toc") {
    const defaults = ["大標題和小標題", "各種文字方框", "步驟表"];
    let items = [...defaults];
    const inputs = document.getElementById("toc-inputs");
    const preview = () => {
      document.getElementById("toc-preview-list").innerHTML = items
        .map((t) => `<li>${escapeHtml(t || "未命名章節")}</li>`)
        .join("");
    };
    const draw = () => {
      inputs.innerHTML = items
        .map(
          (t, i) => `
        <div class="flex flex-wrap items-center gap-2 rounded-xl border border-stone bg-cream p-2.5">
          ${["toc-target", `toc-s${i + 1}`].map((c) => `<button type="button" data-chip="${c}" title="點一下複製" class="font-mono text-xs px-3 py-1.5 rounded-full border-2 border-accent bg-surface text-accentHover hover:bg-accent hover:text-white active:scale-95 transition">${c} ⧉</button>`).join("")}
          <input data-toc="${i}" type="text" aria-label="章節標題" class="flex-1 min-w-[8rem] bg-transparent text-xs text-navy" />
          <button type="button" data-del="${i}" aria-label="刪除章節" title="刪除章節" class="p-1.5 text-muted hover:text-accent"><svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/></svg></button>
        </div>`,
        )
        .join("");
      inputs.querySelectorAll("[data-toc]").forEach((el) => {
        el.value = items[el.dataset.toc];
        el.oninput = () => {
          items[el.dataset.toc] = el.value;
          preview();
        };
      });
      inputs
        .querySelectorAll("[data-chip]")
        .forEach((b) => (b.onclick = () => copyText(b.dataset.chip, "已複製")));
      inputs.querySelectorAll("[data-del]").forEach(
        (b) =>
          (b.onclick = () => {
            items.splice(Number(b.dataset.del), 1);
            draw();
          }),
      );
      preview();
    };
    document.getElementById("add-toc-row-btn").onclick = () => {
      items.push("新增章節標題");
      draw();
    };
    document.getElementById("reset-toc-btn").onclick = () => {
      items = [...defaults];
      draw();
    };
    draw();
  }

  if (id === "blog-tags") {
    const list = document.getElementById("tag-order-list");
    list.innerHTML = ["藝術治療", "心理諮商", "專業證照", "創傷陪伴"]
      .map(
        (t) =>
          `<button type="button" title="拖曳調整順序" class="tag-item">${t}</button>`,
      )
      .join("");
    const update = () => {
      document.getElementById("tag-hero-badge").textContent =
        list.firstElementChild.textContent;
    };
    if (window.Sortable)
      Sortable.create(list, {
        animation: 200,
        forceFallback: true,
        fallbackTolerance: 3,
        ghostClass: "tag-ghost",
        dragClass: "tag-drag",
        onEnd: update,
      });
    list.onkeydown = (e) => {
      const el = e.target,
        other =
          e.key === "ArrowLeft"
            ? el.previousElementSibling
            : e.key === "ArrowRight"
              ? el.nextElementSibling
              : null;
      if (!other) return;
      e.preventDefault();
      list.insertBefore(el, e.key === "ArrowLeft" ? other : other.nextSibling);
      el.focus();
      update();
    };
    update();
  }

  if (id === "guest-columns") {
    const box = document.getElementById("gc-preview");
    const drawGc = (mode) => {
      if (!box) return;
      if (mode === "mobile") {
        box.innerHTML = `
          <div class="max-w-sm mx-auto space-y-2.5">
            <div class="p-4 rounded-xl border border-accent bg-accentSoft/60 text-xs font-semibold text-navy">1. 左側帶圖卡片 → <code class="font-mono text-accent">guest-columns-1</code></div>
            <div class="p-4 rounded-xl border border-stone bg-cream text-xs font-semibold text-navy">2. 右上純文字卡片 → <code class="font-mono text-accent">guest-columns-2</code></div>
            <div class="p-4 rounded-xl border border-stone bg-cream text-xs font-semibold text-navy">3. 右下純文字卡片 → <code class="font-mono text-accent">guest-columns-3</code></div>
          </div>
        `;
      } else {
        box.innerHTML = `
          <div class="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div class="md:col-span-7 p-5 rounded-xl border border-accent bg-accentSoft/60 flex flex-col justify-between min-h-[160px]">
              <span class="font-mono text-xs font-bold text-accent">guest-columns-1</span>
              <p class="text-sm font-bold text-navy">左側卡片（帶封面圖片）</p>
            </div>
            <div class="md:col-span-5 flex flex-col gap-3">
              <div class="flex-1 p-4 rounded-xl border border-stone bg-cream flex flex-col justify-between">
                <span class="font-mono text-xs font-bold text-slateBlue">guest-columns-2</span>
                <p class="text-xs font-bold text-navy">右上卡片（純文字）</p>
              </div>
              <div class="flex-1 p-4 rounded-xl border border-stone bg-cream flex flex-col justify-between">
                <span class="font-mono text-xs font-bold text-olive">guest-columns-3</span>
                <p class="text-xs font-bold text-navy">右下卡片（純文字）</p>
              </div>
            </div>
          </div>
        `;
      }
    };
    drawGc("desktop");
    document.querySelectorAll(".gc-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document
          .querySelectorAll(".gc-btn")
          .forEach(
            (b) =>
              (b.className =
                "gc-btn px-3 py-1.5 rounded-lg text-xs font-semibold text-slateInk"),
          );
        btn.className =
          "gc-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-accent text-white";
        drawGc(btn.dataset.gc);
      });
    });
  }

  if (id === "podcast") {
    const n = (k) =>
      Math.max(0, Math.floor(Number(document.getElementById(k).value) || 0));
    const sec = document.getElementById("out-seconds");
    let t = 0;
    const calc = () => {
      t = n("dur-h") * 3600 + n("dur-m") * 60 + n("dur-s");
      sec.textContent = `${t} 秒 ⧉`;
    };
    ["dur-h", "dur-m", "dur-s"].forEach(
      (k) => (document.getElementById(k).oninput = calc),
    );
    sec.onclick = () => copyText(String(t), "已複製");
    document.getElementById("goto-rss").onclick = () =>
      document
        .getElementById("rss-guide")
        .scrollIntoView({ behavior: "smooth" });
    calc();
  }
  if (id === "compare-table") setupTable();
}
