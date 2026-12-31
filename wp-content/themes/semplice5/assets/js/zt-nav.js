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

	function enableMotion() {
		var el = nav();
		if (!el || el.classList.contains("zt-nav-animate")) return;
		requestAnimationFrame(function () {
			el.classList.add("zt-nav-animate");
		});
	}

	if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", sync);
	else sync();
	window.addEventListener("load", function () {
		sync();
		enableMotion();
	});
	window.addEventListener("scroll", sync, { passive: true });
	document.addEventListener("scroll", sync, { passive: true });
	window.addEventListener("wheel", sync, { passive: true });
	window.addEventListener("touchmove", sync, { passive: true });
	window.addEventListener("sempliceAppendContent", sync, false);
	window.addEventListener("sempliceTransitionInDone", sync, false);
	if (document.readyState !== "loading") enableMotion();
})();
