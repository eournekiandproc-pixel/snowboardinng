document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const mainParagraph = document.querySelector("p");

  // 1. Create a simple top control bar for interactive learning tools
  const toolbar = document.createElement("div");
  toolbar.id = "snowboard-toolbar";
  toolbar.style.cssText =
    "display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:12px 0;padding:10px;border:1px solid #ccc;border-radius:6px;";

  // Stance switcher (Regular vs. Goofy)
  const stanceBtn = document.createElement("button");
  stanceBtn.type = "button";
  stanceBtn.textContent = "Stance: Regular (Left Forward)";
  let isGoofy = false;

  stanceBtn.addEventListener("click", () => {
    isGoofy = !isGoofy;
    stanceBtn.textContent = isGoofy
      ? "Stance: Goofy (Right Forward)"
      : "Stance: Regular (Left Forward)";
    stanceTip.textContent = isGoofy
      ? "Lead foot: Right | Front shoulder pointing downhill on your right side."
      : "Lead foot: Left | Front shoulder pointing downhill on your left side.";
  });

  // Search / highlight filter inside the guide
  const searchInput = document.createElement("input");
  searchInput.type = "search";
  searchInput.placeholder = "Highlight keyword (e.g. ollie, edge)...";
  searchInput.style.cssText = "padding:6px 10px;min-width:220px;";

  const clearBtn = document.createElement("button");
  clearBtn.type = "button";
  clearBtn.textContent = "Reset";

  const stanceTip = document.createElement("span");
  stanceTip.style.cssText = "width:100%;font-size:0.9rem;color:#444;";
  stanceTip.textContent =
    "Lead foot: Left | Front shoulder pointing downhill on your left side.";

  toolbar.append(stanceBtn, searchInput, clearBtn, stanceTip);
  if (mainParagraph) {
    body.insertBefore(toolbar, mainParagraph);
  }

  // Store original HTML so we can cleanly reset highlights
  const originalText = mainParagraph ? mainParagraph.textContent : "";

  function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  searchInput.addEventListener("input", () => {
    if (!mainParagraph) return;
    const query = searchInput.value.trim();

    if (!query) {
      mainParagraph.textContent = originalText;
      return;
    }

    const regex = new RegExp(`(${escapeRegExp(query)})`, "gi");
    const safeHtml = originalText
      .replace(/&/g, "&")
      .replace(/</g, "<")
      .replace(/>/g, ">")
      .replace(regex, "<mark>$1</mark>");

    mainParagraph.innerHTML = safeHtml;
  });

  clearBtn.addEventListener("click", () => {
    searchInput.value = "";
    if (mainParagraph) {
      mainParagraph.textContent = originalText;
    }
  });

  // 2. Warn in console if local audio path won't load over http(s)
  const audio = document.querySelector("audio");
  if (audio) {
    audio.addEventListener("error", () => {
      console.warn(
        "Audio failed to load. Local Windows paths (c:\\Users\\...) usually do not work in browsers; move videoplayback.weba into your project folder and use a relative path like './videoplayback.weba'."
      );
    });
  }

  // 3. Open external YouTube link in a new tab safely
  const ytLink = document.querySelector('a[href*="youtube.com"], a[href*="youtu.be"]');
  if (ytLink) {
    ytLink.target = "_blank";
    ytLink.rel = "noopener noreferrer";
  }
});