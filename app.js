(function () {
  var loader = document.getElementById("loader");

  function scrollToHash() {
    if (!window.location.hash) return;
    var target;
    try {
      target = document.querySelector(window.location.hash);
    } catch (error) {
      return;
    }
    if (!target) return;

    var header = document.querySelector(".site-head");
    var offset = (header ? header.offsetHeight : 64) + 16;
    var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
    var root = document.documentElement;
    var previous = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, Math.max(0, top));
    root.style.scrollBehavior = previous;
  }

  function removeLoader() {
    if (!loader) return;
    loader.classList.add("is-done");
    document.documentElement.classList.remove("is-loading");
    scrollToHash();

    window.setTimeout(function () {
      if (loader.parentNode) loader.parentNode.removeChild(loader);
    }, 700);
  }

  if (loader) {
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce) {
      removeLoader();
    } else {
      var minTime = new Promise(function (resolve) {
        window.setTimeout(resolve, 1800);
      });
      var fonts = (document.fonts && document.fonts.ready)
        ? document.fonts.ready
        : Promise.resolve();
      var maxTime = new Promise(function (resolve) {
        window.setTimeout(resolve, 2800);
      });

      Promise.race([Promise.all([minTime, fonts]), maxTime]).then(removeLoader);
    }
  }

  var copy = document.getElementById("copy-mail");
  if (copy) {
    copy.addEventListener("click", function () {
      var mail = copy.getAttribute("data-mail");
      var done = function () {
        copy.textContent = "Copiata";
        copy.classList.add("is-copied");
        window.setTimeout(function () {
          copy.textContent = "Copia";
          copy.classList.remove("is-copied");
        }, 1800);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(mail).then(done).catch(function () {
          fallbackCopy(mail, done);
        });
      } else {
        fallbackCopy(mail, done);
      }
    });
  }

  function fallbackCopy(text, done) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
      done();
    } catch (error) {
      /* niente: il link mailto resta */
    }
    document.body.removeChild(area);
  }
})();
