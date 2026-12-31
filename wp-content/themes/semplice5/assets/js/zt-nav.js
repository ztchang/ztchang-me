/* Turns the fixed nav into a frosted bar after the page scrolls. */
(function () {
	function nav() {
		return document.querySelector("header.semplice-navbar");
	}

	function sync() {
		var el = nav();
		if (!el) return;
		el.classList.toggle("zt-nav-scrolled", window.scrollY > 16);
	}

	if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", sync);
	else sync();
	window.addEventListener("load", sync);
	window.addEventListener("scroll", sync, { passive: true });
	document.addEventListener("scroll", sync, { passive: true });
	window.addEventListener("wheel", sync, { passive: true });
	window.addEventListener("touchmove", sync, { passive: true });
	window.addEventListener("sempliceAppendContent", sync, false);
	window.addEventListener("sempliceTransitionInDone", sync, false);
})();
