/* Replaces each page's footer with the contact card in zt-footer.css. */
(function () {
	var LINKEDIN = '<svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M2.64334 11.0341H0.310005V3.54076H2.64334V11.0341ZM1.41334 2.60409H1.39667C1.218 2.61742 1.0385 2.59366 0.869449 2.53432C0.700393 2.47498 0.545429 2.38134 0.414282 2.25927C0.283134 2.1372 0.178635 1.98934 0.107344 1.82497C0.036053 1.66059 -0.000491084 1.48326 4.98345e-06 1.30409C4.98345e-06 0.564092 0.563338 0.00409261 1.43 0.00409261C1.60953 -0.0101492 1.79005 0.0128711 1.96025 0.0717087C2.13046 0.130546 2.28666 0.223931 2.41906 0.346001C2.55146 0.468071 2.6572 0.616192 2.72963 0.781066C2.80207 0.94594 2.83965 1.12401 2.84 1.30409C2.84 2.03076 2.29 2.60409 1.41334 2.60409ZM12 11.0341H9.33333V7.15742C9.33333 6.15742 8.92 5.45076 8 5.45076C7.71925 5.45073 7.44565 5.53934 7.2182 5.70393C6.99076 5.86853 6.82107 6.10073 6.73334 6.36742C6.67759 6.56563 6.65839 6.77234 6.67667 6.97742V11.0341H4.07C4.07 11.0341 4.10334 4.16742 4.07 3.54409H6.69667V4.73076C6.85334 4.21742 7.69667 3.48409 9.03 3.48409C10.6967 3.48409 12 4.56076 12 6.88076V11.0341Z" fill="white"/></svg>';
	var INSTAGRAM = '<svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M7.5007 0C5.46381 0 5.20817 0.00890629 4.40818 0.045293C3.60973 0.0818555 3.06475 0.208242 2.58785 0.39375C2.09455 0.585293 1.67613 0.841523 1.25924 1.25859C0.842051 1.67543 0.585762 2.09391 0.393575 2.58703C0.207657 3.06404 0.0810936 3.6092 0.0451757 4.40736C0.00937488 5.20734 0 5.46316 0 7.50006C0 9.53695 0.00908207 9.79178 0.045293 10.5918C0.0820313 11.3903 0.208418 11.9353 0.39375 12.4121C0.585469 12.9054 0.841699 13.3239 1.25877 13.7408C1.67549 14.1579 2.09391 14.4148 2.58691 14.6064C3.0641 14.7918 3.60926 14.9183 4.40754 14.9548C5.20758 14.9912 5.46305 15.0001 7.49977 15.0001C9.53684 15.0001 9.79166 14.9912 10.5917 14.9548C11.3901 14.9183 11.9357 14.7918 12.413 14.6064C12.9061 14.4148 13.3239 14.1579 13.7406 13.7408C14.1578 13.3239 14.4141 12.9054 14.6062 12.4123C14.7906 11.9353 14.9172 11.3901 14.9547 10.5919C14.9906 9.79195 15 9.53695 15 7.50006C15 5.46316 14.9906 5.20752 14.9547 4.40754C14.9172 3.60908 14.7906 3.06404 14.6062 2.58721C14.4141 2.09391 14.1578 1.67543 13.7406 1.25859C13.3234 0.841406 12.9062 0.585117 12.4125 0.39375C11.9343 0.208242 11.389 0.0818555 10.5906 0.045293C9.79055 0.00890629 9.5359 0 7.49836 0H7.5007ZM7.25057 1.35147H7.25074L7.5007 1.35152C9.5032 1.35152 9.74057 1.35873 10.5313 1.39465C11.2626 1.42811 11.6595 1.55027 11.9239 1.65293C12.2739 1.78887 12.5234 1.95141 12.7857 2.21391C13.0482 2.47641 13.2108 2.72643 13.347 3.07641C13.4497 3.34049 13.572 3.73734 13.6053 4.46859C13.6412 5.25926 13.6491 5.49674 13.6491 7.49836C13.6491 9.49992 13.6412 9.7374 13.6053 10.5281C13.5718 11.2593 13.4497 11.6562 13.347 11.9203C13.2111 12.2702 13.0482 12.5195 12.7857 12.7818C12.5232 13.0443 12.274 13.2069 11.9239 13.3428C11.6598 13.4459 11.2626 13.5678 10.5313 13.6012C9.74074 13.6372 9.5032 13.645 7.5007 13.645C5.49803 13.645 5.26066 13.6372 4.47006 13.6012C3.73881 13.5674 3.3419 13.4453 3.0774 13.3426C2.72736 13.2067 2.47734 13.0441 2.21484 12.7816C1.95234 12.5191 1.78986 12.2698 1.65363 11.9196C1.55098 11.6556 1.42863 11.2587 1.39535 10.5274C1.35938 9.73682 1.35223 9.49928 1.35223 7.49648C1.35223 5.49363 1.35938 5.25738 1.39535 4.46672C1.42875 3.73547 1.55098 3.33861 1.65363 3.07424C1.78957 2.7242 1.95234 2.47424 2.21484 2.21174C2.47734 1.94924 2.72736 1.7867 3.0774 1.65047C3.34178 1.54734 3.73881 1.42547 4.47006 1.39184C5.16193 1.36061 5.43006 1.35123 6.82787 1.34965V1.35152C6.95848 1.35135 7.09899 1.35141 7.25057 1.35147ZM10.6042 3.49658C10.6042 2.99953 11.0073 2.59688 11.5042 2.59688V2.59658C12.0011 2.59658 12.4042 2.99971 12.4042 3.49658C12.4042 3.99346 12.0011 4.39658 11.5042 4.39658C11.0073 4.39658 10.6042 3.99346 10.6042 3.49658ZM7.50053 3.64846C5.37357 3.64852 3.6491 5.37305 3.6491 7.50006C3.6491 9.62713 5.37363 11.3509 7.5007 11.3509C9.62777 11.3509 11.3517 9.62713 11.3517 7.50006C11.3517 5.37299 9.6276 3.64846 7.50053 3.64846ZM10.0007 7.50006C10.0007 6.11924 8.88135 5.00004 7.5007 5.00004C6.11988 5.00004 5.00068 6.11924 5.00068 7.50006C5.00068 8.8807 6.11988 10.0001 7.5007 10.0001C8.88135 10.0001 10.0007 8.8807 10.0007 7.50006Z" fill="white"/></svg>';

	function markup() {
		return '' +
			'<canvas class="zt-footer-morph" aria-hidden="true"></canvas>' +
			'<div class="zt-footer-top">' +
				'<h2 class="zt-footer-heading">Contact</h2>' +
				'<div class="zt-footer-main">' +
					'<div class="zt-footer-intro">' +
						'<p class="zt-footer-pitch">I\'m currently seeking new opportunities. If you are interested in my work, I would love to find a time to chat! Currently based in San Francisco and open to remote and in-person work.</p>' +
						'<p class="zt-footer-email"><a href="mailto:ztchang.des@gmail.com">ztchang.des@gmail.com</a></p>' +
					'</div>' +
					'<div class="zt-footer-connect">' +
						'<p class="zt-footer-connect-label">Let\'s Connect!</p>' +
						'<ul class="zt-footer-icons">' +
							'<li><a href="https://www.linkedin.com/in/jheehue/" target="_blank" rel="noopener" aria-label="LinkedIn">' + LINKEDIN + '</a></li>' +
							'<li><a href="https://www.instagram.com/z.tchang/" target="_blank" rel="noopener" aria-label="Instagram">' + INSTAGRAM + '</a></li>' +
						'</ul>' +
					'</div>' +
				'</div>' +
			'</div>' +
			'<p class="zt-footer-copy">\u00A9 ' + new Date().getFullYear() + '</p>' +
			'<p class="zt-footer-wordmark">Ting Chang Design</p>';
	}

	function hide(el) {
		if (el) el.classList.add('zt-footer-replaced');
	}

	function hideOldFooter() {
		// Homepage contact block (heading, pitch, chat button, social icons).
		hide(document.getElementById('section_br47zi8ji'));
		hide(document.getElementById('section_gj83ei156'));

		// "Ting Chang © 2023" line, plus the spacer section that follows it.
		var marks = document.querySelectorAll('.sections p, .zt-about-footer');
		for (var i = 0; i < marks.length; i++) {
			var p = marks[i];
			if (p.closest('#zt-footer')) continue;
			var text = (p.textContent || '').replace(/\s+/g, ' ');
			if (text.indexOf('Ting Chang') === -1 || text.indexOf('2023') === -1) continue;
			if (p.classList.contains('zt-about-footer')) { hide(p); continue; }
			var section = p.closest('section.content-block');
			if (!section) continue;
			hide(section);
			var next = section.nextElementSibling;
			if (next && next.matches('section.content-block') && next.querySelector('.spacer') &&
				!(next.textContent || '').trim()) {
				hide(next);
			}
		}
	}

	function mount() {
		var holder = document.getElementById('content-holder');
		if (!holder) return;
		hideOldFooter();
		var footer = document.getElementById('zt-footer');
		if (!footer) {
			footer = document.createElement('footer');
			footer.id = 'zt-footer';
		}
		if (!footer.querySelector('.zt-footer-morph')) footer.innerHTML = markup();
		// Semplice positions the page containers absolutely, so the footer goes
		// at the end of the active page's content flow.
		var active = holder.querySelector('.content-container.active-content');
		var host = (active && (active.querySelector('.transition-wrap') || active)) || holder;
		if (host.lastElementChild !== footer) host.appendChild(footer);
		initMorph(footer);
	}

	function initMorph(footer) {
		var canvas = footer.querySelector('.zt-footer-morph');
		if (!canvas || canvas.getAttribute('data-ready') === '1') return;
		canvas.setAttribute('data-ready', '1');

		var gl = canvas.getContext('webgl', { alpha: false, antialias: false, premultipliedAlpha: false })
			|| canvas.getContext('experimental-webgl', { alpha: false, antialias: false });
		var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		var start = performance.now();

		function makeTextureCanvas() {
			var tex = document.createElement('canvas');
			tex.width = 1600;
			tex.height = 900;
			var ctx = tex.getContext('2d');
			ctx.fillStyle = '#111111';
			ctx.fillRect(0, 0, tex.width, tex.height);
			function blob(x, y, rx, ry, stops) {
				ctx.save();
				ctx.translate(x, y);
				ctx.scale(rx, ry);
				var g = ctx.createRadialGradient(0, 0, 0.02, 0, 0, 1);
				for (var i = 0; i < stops.length; i++) g.addColorStop(stops[i][0], stops[i][1]);
				ctx.fillStyle = g;
				ctx.beginPath();
				ctx.arc(0, 0, 1, 0, Math.PI * 2);
				ctx.fill();
				ctx.restore();
			}
			ctx.globalCompositeOperation = 'lighter';
			blob(-20, 480, 520, 460, [
				[0, 'rgba(234, 189, 119, 1)'],
				[0.16, 'rgba(210, 154, 78, 0.92)'],
				[0.38, 'rgba(120, 78, 28, 0.5)'],
				[0.68, 'rgba(36, 24, 10, 0.14)'],
				[1, 'rgba(0,0,0,0)']
			]);
			blob(800, 460, 620, 520, [
				[0, 'rgba(220, 109, 105, 1)'],
				[0.22, 'rgba(186, 82, 80, 0.95)'],
				[0.48, 'rgba(112, 42, 44, 0.55)'],
				[0.76, 'rgba(36, 14, 16, 0.16)'],
				[1, 'rgba(0,0,0,0)']
			]);
			blob(1620, 450, 480, 480, [
				[0, 'rgba(122, 155, 184, 1)'],
				[0.24, 'rgba(90, 128, 168, 0.86)'],
				[0.54, 'rgba(36, 58, 96, 0.36)'],
				[1, 'rgba(0,0,0,0)']
			]);
			var img = ctx.getImageData(0, 0, tex.width, tex.height);
			var d = img.data;
			for (var p = 0; p < d.length; p += 4) {
				var lum = (d[p] + d[p + 1] + d[p + 2]) / 3;
				if (lum < 14) continue;
				var n = (Math.random() - 0.5) * (34 + lum * 0.12);
				d[p] = Math.max(0, Math.min(255, d[p] + n));
				d[p + 1] = Math.max(0, Math.min(255, d[p + 1] + n));
				d[p + 2] = Math.max(0, Math.min(255, d[p + 2] + n));
			}
			ctx.putImageData(img, 0, 0);
			return tex;
		}

		function resize() {
			var rect = footer.getBoundingClientRect();
			var dpr = Math.min(window.devicePixelRatio || 1, 2);
			canvas.width = Math.max(1, Math.floor(rect.width * dpr));
			canvas.height = Math.max(1, Math.floor(rect.height * dpr));
			canvas.style.width = rect.width + 'px';
			canvas.style.height = rect.height + 'px';
			if (gl) gl.viewport(0, 0, canvas.width, canvas.height);
		}

		if (!gl) {
			var ctx2 = canvas.getContext('2d');
			var tex2 = makeTextureCanvas();
			function frame2d(now) {
				if (!canvas.isConnected) return;
				var t = reduce ? 0 : (now - start) / 1000;
				var w = canvas.width, h = canvas.height;
				ctx2.fillStyle = '#111111';
				ctx2.fillRect(0, 0, w, h);
				var dx = Math.sin(t * 0.22) * 28;
				var dy = Math.cos(t * 0.17) * 18;
				ctx2.drawImage(tex2, dx - 36, dy - 28, w + 72, h + 56);
				footer.classList.add('has-morph');
				if (!reduce) requestAnimationFrame(frame2d);
			}
			resize();
			window.addEventListener('resize', function () { resize(); if (reduce) frame2d(performance.now()); });
			frame2d(performance.now());
			return;
		}

		var vs = 'attribute vec2 p;varying vec2 v;void main(){v=p*0.5+0.5;gl_Position=vec4(p,0.0,1.0);}';
		var fs = [
			'precision highp float;',
			'varying vec2 v;',
			'uniform sampler2D uTex;',
			'uniform float uTime;',
			'uniform vec2 uRes;',
			'vec2 hash(vec2 p){p=vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)));return -1.0+2.0*fract(sin(p)*43758.5453123);}',
			'float noise(vec2 p){const float K1=0.366025404;const float K2=0.211324865;vec2 i=floor(p+(p.x+p.y)*K1);vec2 a=p-i+(i.x+i.y)*K2;vec2 o=step(a.yx,a.xy);vec2 b=a-o+K2;vec2 c=a-1.0+2.0*K2;vec3 h=max(0.5-vec3(dot(a,a),dot(b,b),dot(c,c)),0.0);vec3 n=h*h*h*h*vec3(dot(a,hash(i)),dot(b,hash(i+o)),dot(c,hash(i+1.0)));return dot(n,vec3(70.0));}',
			'void main(){',
			'vec2 uv=v;',
			'float yRatio=uRes.y/uRes.x;float xRatio=uRes.x/uRes.y;float scalex=1.0;float scaley=1.0;',
			'if(yRatio>1.0) scalex=xRatio; else scaley=yRatio;',
			'float zOffset=uTime*0.07+40.0;',
			'vec2 scalar=1.7*vec2(scalex,scaley);',
			'vec2 rvec=vec2(uv.x,zOffset+uv.y)*scalar;',
			'vec2 gvec=vec2(-zOffset*0.82+uv.x,uv.y)*scalar;',
			'vec2 bvec=vec2(zOffset*0.74+uv.x,8.0+uv.y)*scalar;',
			'vec3 coln=vec3(noise(rvec),noise(gvec),noise(bvec))*0.5;',
			'float mixer=coln.b*0.5+0.5;coln=mix(coln.rbb,coln.bgb,mixer);',
			'vec2 warped=uv;',
			'warped.x+=coln.r*0.22+sin(uTime*0.21)*0.035;',
			'warped.y+=coln.g*0.18+cos(uTime*0.16)*0.028;',
			'warped=clamp(warped,0.001,0.999);',
			'vec3 col=texture2D(uTex,warped).rgb;',
			'float grain=noise(uv*uRes*0.55+uTime*18.0);',
			'float film=noise(coln.rg*0.12+uTime*0.35);',
			'col*=clamp(grain*0.22+film*0.16+0.92,0.72,1.16);',
			'gl_FragColor=vec4(col,1.0);',
			'}'
		].join('\n');

		function compile(type, src) {
			var s = gl.createShader(type);
			gl.shaderSource(s, src);
			gl.compileShader(s);
			return s;
		}
		var prog = gl.createProgram();
		gl.attachShader(prog, compile(gl.VERTEX_SHADER, vs));
		gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fs));
		gl.linkProgram(prog);
		if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
			canvas.removeAttribute('data-ready');
			return;
		}
		gl.useProgram(prog);
		var buf = gl.createBuffer();
		gl.bindBuffer(gl.ARRAY_BUFFER, buf);
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
		var loc = gl.getAttribLocation(prog, 'p');
		gl.enableVertexAttribArray(loc);
		gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

		var texCanvas = makeTextureCanvas();
		var tex = gl.createTexture();
		gl.bindTexture(gl.TEXTURE_2D, tex);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
		gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
		gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, texCanvas);

		var uTime = gl.getUniformLocation(prog, 'uTime');
		var uRes = gl.getUniformLocation(prog, 'uRes');
		function frame(now) {
			if (!canvas.isConnected) return;
			var t = reduce ? 0 : (now - start) / 1000;
			gl.uniform1f(uTime, t);
			gl.uniform2f(uRes, canvas.width, canvas.height);
			gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
			footer.classList.add('has-morph');
			if (!reduce) requestAnimationFrame(frame);
		}

		resize();
		window.addEventListener('resize', function () {
			resize();
			if (reduce) frame(performance.now());
		});
		frame(performance.now());
	}

	if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
	else mount();
	window.addEventListener('load', mount);
	window.addEventListener('sempliceAppendContent', mount, false);
	window.addEventListener('sempliceTransitionInDone', mount, false);
})();
