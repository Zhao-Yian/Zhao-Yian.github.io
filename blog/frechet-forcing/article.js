(function() {
	var BASE = '../../Frechet_Forcing/';
	var isChinese = document.documentElement.lang === 'zh-CN';
	function localize(en, zh) {
		return isChinese ? zh : en;
	}

	var languageLink = document.querySelector('.language-switch');
	var alternateUrl = languageLink.href;
	function syncLanguageLink() {
		languageLink.href = alternateUrl + window.location.hash;
	}
	syncLanguageLink();
	window.addEventListener('hashchange', syncLanguageLink);

	// 1. Theme toggle
	var themeBtn = document.getElementById('themeToggle');
	if (themeBtn) {
		themeBtn.addEventListener('click', function() {
			var current = document.documentElement.getAttribute('data-theme') || 'dark';
			var next = current === 'dark' ? 'light' : 'dark';
			document.documentElement.setAttribute('data-theme', next);
			try { localStorage.setItem('yian-theme', next); } catch (e) {}
		});
	}

	// 2. Hero 3x3 switcher
	var HERO_DEMOS = {
		droid_4k: {
			src: BASE + 'droid_demo/grid_ultra_4001f_set1.mp4',
			title: localize('DROID action-conditioned robot manipulation (4,001 frames)', 'DROID 动作条件机械臂操作（4,001 帧）'),
			meta: localize('9 independent test trajectories, each starting from a single observed frame and running for about 4.2 minutes at 16 fps', '9 条独立测试轨迹，从单张初始观测帧出发持续展开约 4.2 分钟（16 fps 回放）')
		},
		sekai_4k: {
			src: BASE + 'camera_demo/grid_full_4001f.mp4',
			title: localize('Sekai camera-controlled 3D exploration (4,001 frames)', 'Sekai 相机控制 3D 场景探索（4,001 帧）'),
			meta: localize('9 independent test scenes, each starting from a single observed frame and running for about 4.2 minutes at 16 fps', '9 个独立测试场景，从单张初始观测帧出发持续展开约 4.2 分钟（16 fps 回放）')
		},
		droid_60s: {
			src: BASE + 'droid_demo/grid_60s_set1.mp4',
			title: localize('DROID action-conditioned robot manipulation (60s / 961 frames)', 'DROID 动作条件机械臂操作（60s / 961 帧）'),
			meta: localize('60-second streaming rollouts of 9 tabletop manipulation tasks', '9 条不同桌面操作任务的 60 秒流式展开')
		},
		sekai_60s: {
			src: BASE + 'camera_demo/grid_60s_set1.mp4',
			title: localize('Sekai camera-controlled 3D exploration (60s / 961 frames)', 'Sekai 相机控制 3D 场景探索（60s / 961 帧）'),
			meta: localize('60-second streaming rollouts in 9 different 3D scenes', '9 个不同 3D 场景的 60 秒流式展开')
		}
	};

	var heroVideo = document.getElementById('heroVideo');
	var heroTitle = document.getElementById('heroTitle');
	var heroMeta = document.getElementById('heroMeta');
	document.querySelectorAll('[data-hero-key]').forEach(function(btn) {
		btn.addEventListener('click', function() {
			if (btn.classList.contains('active')) return;
			var item = HERO_DEMOS[btn.dataset.heroKey];
			document.querySelectorAll('[data-hero-key]').forEach(function(b) {
				b.classList.toggle('active', b === btn);
			});
			heroVideo.src = item.src;
			heroTitle.textContent = item.title;
			heroMeta.textContent = item.meta;
			heroVideo.play().catch(function() {});
		});
	});

	// 3. Table 2 backbone tabs
	document.querySelectorAll('[data-t2-tab]').forEach(function(btn) {
		btn.addEventListener('click', function() {
			var target = btn.dataset.t2Tab;
			document.querySelectorAll('[data-t2-tab]').forEach(function(b) {
				b.classList.toggle('active', b === btn);
			});
			document.querySelectorAll('[data-t2-pane]').forEach(function(pane) {
				pane.hidden = pane.dataset.t2Pane !== target;
			});
		});
	});

	// 4. Interactive demo gallery
	var longHorizon = localize('4,001 frames', '4,001 帧');
	var shortHorizon = localize('961 frames · 60s', '961 帧 · 60s');
	var CLIPS = {
		droid_4k: [
			{ src: BASE + 'droid_demo/clips/grid_ultra_4001f_set1/cell_00_ep55006.mp4', id: 'Episode 55006', horizon: longHorizon, task: 'Remove the blue marker from the red mug' },
			{ src: BASE + 'droid_demo/clips/grid_ultra_4001f_set1/cell_01_ep55121.mp4', id: 'Episode 55121', horizon: longHorizon, task: 'Put the white container in the sink' },
			{ src: BASE + 'droid_demo/clips/grid_ultra_4001f_set1/cell_02_ep55355.mp4', id: 'Episode 55355', horizon: longHorizon, task: 'Take the silver lid from the table and put it on the silver container' },
			{ src: BASE + 'droid_demo/clips/grid_ultra_4001f_set1/cell_03_ep56057.mp4', id: 'Episode 56057', horizon: longHorizon, task: 'Put the marker inside the blue cup' },
			{ src: BASE + 'droid_demo/clips/grid_ultra_4001f_set1/cell_07_ep57482.mp4', id: 'Episode 57482', horizon: longHorizon, task: 'Remove the teacup from the blue bowl and place it on the counter' },
			{ src: BASE + 'droid_demo/clips/grid_ultra_4001f_set1/cell_08_ep57090.mp4', id: 'Episode 57090', horizon: longHorizon, task: 'Pick up the green, orange, and navy blue square blocks and stack them' },
			{ src: BASE + 'droid_demo/clips/grid_ultra_4001f_set2/cell_01_ep55227.mp4', id: 'Episode 55227', horizon: longHorizon, task: 'Put the green sponge on the white sponge then place both in the clear container' },
			{ src: BASE + 'droid_demo/clips/grid_ultra_4001f_set2/cell_03_ep56122.mp4', id: 'Episode 56122', horizon: longHorizon, task: 'Pick up a slice of bread from the glass bowl and put it in the toaster' },
			{ src: BASE + 'droid_demo/clips/grid_ultra_4001f_set2/cell_04_ep55432.mp4', id: 'Episode 55432', horizon: longHorizon, task: 'Pick up the silver object from the bottom of the coffee machine and put it on top' },
			{ src: BASE + 'droid_demo/clips/grid_ultra_4001f_set2/cell_05_ep56958.mp4', id: 'Episode 56958', horizon: longHorizon, task: 'Unstack the bowls' },
			{ src: BASE + 'droid_demo/clips/grid_ultra_4001f_set2/cell_06_ep57279.mp4', id: 'Episode 57279', horizon: longHorizon, task: 'Put the Fanta can inside the left part of the sink' },
			{ src: BASE + 'droid_demo/clips/grid_ultra_4001f_set2/cell_08_ep56458.mp4', id: 'Episode 56458', horizon: longHorizon, task: 'Place the tongs inside the cup' }
		],
		droid_60s: [
			{ src: BASE + 'droid_demo/clips/grid_60s_set1/cell_00_ep55105.mp4', id: 'Episode 55105', horizon: shortHorizon, task: 'Move the silver object to the left side of the first shelf' },
			{ src: BASE + 'droid_demo/clips/grid_60s_set1/cell_01_ep56382.mp4', id: 'Episode 56382', horizon: shortHorizon, task: 'Pick up the green and yellow blocks and stack them on the left' },
			{ src: BASE + 'droid_demo/clips/grid_60s_set1/cell_02_ep57196.mp4', id: 'Episode 57196', horizon: shortHorizon, task: 'Move the black chess piece forwards on the chess board' },
			{ src: BASE + 'droid_demo/clips/grid_60s_set1/cell_05_ep56190.mp4', id: 'Episode 56190', horizon: shortHorizon, task: 'Put the bird plush toy in the light green bowl' },
			{ src: BASE + 'droid_demo/clips/grid_60s_set1/cell_06_ep55667.mp4', id: 'Episode 55667', horizon: shortHorizon, task: 'Place the pink cup on the dish rack' },
			{ src: BASE + 'droid_demo/clips/grid_60s_set1/cell_08_ep55334.mp4', id: 'Episode 55334', horizon: shortHorizon, task: 'Move the blue cup backwards then place the green marker in the cup' },
			{ src: BASE + 'droid_demo/clips/grid_60s_set2/cell_01_ep56218.mp4', id: 'Episode 56218', horizon: shortHorizon, task: 'Remove the screwdriver from the rack into the cup, then put the book in the box' },
			{ src: BASE + 'droid_demo/clips/grid_60s_set2/cell_04_ep55456.mp4', id: 'Episode 55456', horizon: shortHorizon, task: 'Remove the glass lid from the pot and move the pot to the stove plate' },
			{ src: BASE + 'droid_demo/clips/grid_60s_set2/cell_06_ep57369.mp4', id: 'Episode 57369', horizon: shortHorizon, task: 'Pick up the pen from the table and put it in the blue cup' }
		],
		sekai_4k: [
			{ src: BASE + 'camera_demo/clips/grid_full_7min/cell_00_00800200001_0025919_0027719.mp4', id: 'Scene 01', horizon: longHorizon, task: 'Camera-controlled 3D exploration · 00800200001_0025919' },
			{ src: BASE + 'camera_demo/clips/grid_full_7min/cell_01_00400200002_0022866_0024666.mp4', id: 'Scene 02', horizon: longHorizon, task: 'Camera-controlled 3D exploration · 00400200002_0022866' },
			{ src: BASE + 'camera_demo/clips/grid_full_7min/cell_02_00800200002_0010319_0012119.mp4', id: 'Scene 03', horizon: longHorizon, task: 'Camera-controlled 3D exploration · 00800200002_0010319' },
			{ src: BASE + 'camera_demo/clips/grid_full_7min/cell_03_00400100001_0010050_0011850.mp4', id: 'Scene 04', horizon: longHorizon, task: 'Camera-controlled 3D exploration · 00400100001_0010050' },
			{ src: BASE + 'camera_demo/clips/grid_full_7min/cell_04_00800200001_0042119_0043919.mp4', id: 'Scene 05', horizon: longHorizon, task: 'Camera-controlled 3D exploration · 00800200001_0042119' },
			{ src: BASE + 'camera_demo/clips/grid_full_7min/cell_05_00900200001_0022650_0024450.mp4', id: 'Scene 06', horizon: longHorizon, task: 'Camera-controlled 3D exploration · 00900200001_0022650' },
			{ src: BASE + 'camera_demo/clips/grid_full_7min/cell_06_00500100002_0011850_0013650.mp4', id: 'Scene 07', horizon: longHorizon, task: 'Camera-controlled 3D exploration · 00500100002_0011850' },
			{ src: BASE + 'camera_demo/clips/grid_full_7min/cell_07_00800200002_0017519_0019319.mp4', id: 'Scene 08', horizon: longHorizon, task: 'Camera-controlled 3D exploration · 00800200002_0017519' },
			{ src: BASE + 'camera_demo/clips/grid_full_7min/cell_08_00800200003_0019058_0020858.mp4', id: 'Scene 09', horizon: longHorizon, task: 'Camera-controlled 3D exploration · 00800200003_0019058' }
		],
		sekai_60s: [
			{ src: BASE + 'camera_demo/clips/grid_60s_set1/cell_00_00100300002_0009435_0011235.mp4', id: 'Scene 01', horizon: shortHorizon, task: 'Coastal beach & red rock formations' },
			{ src: BASE + 'camera_demo/clips/grid_60s_set1/cell_01_00200200003_0018203_0020003.mp4', id: 'Scene 02', horizon: shortHorizon, task: 'Misty highland meadow exploration' },
			{ src: BASE + 'camera_demo/clips/grid_60s_set1/cell_02_00500100003_0001050_0002850.mp4', id: 'Scene 03', horizon: shortHorizon, task: 'Snowy alpine lake & mountain peaks' },
			{ src: BASE + 'camera_demo/clips/grid_60s_set1/cell_03_00300200003_0015450_0017250.mp4', id: 'Scene 04', horizon: shortHorizon, task: 'Forest pathway with torii gates' },
			{ src: BASE + 'camera_demo/clips/grid_60s_set1/cell_04_00700200003_0048481_0050281.mp4', id: 'Scene 05', horizon: shortHorizon, task: 'Twilight rugged coastline & cliffs' },
			{ src: BASE + 'camera_demo/clips/grid_60s_set1/cell_05_00100100003_0005582_0007382.mp4', id: 'Scene 06', horizon: shortHorizon, task: 'Tropical palm shoreline overlook' },
			{ src: BASE + 'camera_demo/clips/grid_60s_set1/cell_06_00600200001_0033450_0035250.mp4', id: 'Scene 07', horizon: shortHorizon, task: 'Glacial valley & snow-dusted ridges' },
			{ src: BASE + 'camera_demo/clips/grid_60s_set1/cell_07_00400200002_0049877_0051677.mp4', id: 'Scene 08', horizon: shortHorizon, task: 'Volcanic craggy hills under overcast sky' },
			{ src: BASE + 'camera_demo/clips/grid_60s_set1/cell_08_00100100003_0038287_0040087.mp4', id: 'Scene 09', horizon: shortHorizon, task: 'Rocky coastal cliff & open ocean' }
		]
	};

	var GRIDS = {
		droid_4k: [
			{ src: BASE + 'droid_demo/grid_ultra_4001f_set1.mp4', title: localize('DROID 4,001-frame rollouts · Set 1', 'DROID 4,001 帧展开 · Set 1'), meta: localize('9 trajectories · 250s at 16 fps', '9 条轨迹 · 250s @ 16 fps') },
			{ src: BASE + 'droid_demo/grid_ultra_4001f_set2.mp4', title: localize('DROID 4,001-frame rollouts · Set 2', 'DROID 4,001 帧展开 · Set 2'), meta: localize('9 trajectories · 250s at 16 fps', '9 条轨迹 · 250s @ 16 fps') }
		],
		droid_60s: [
			{ src: BASE + 'droid_demo/grid_60s_set1.mp4', title: localize('DROID 60s (961 frames) rollouts · Set 1', 'DROID 60s (961 帧) 展开 · Set 1'), meta: localize('9 trajectories · 60s at 16 fps', '9 条轨迹 · 60s @ 16 fps') },
			{ src: BASE + 'droid_demo/grid_60s_set2.mp4', title: localize('DROID 60s (961 frames) rollouts · Set 2', 'DROID 60s (961 帧) 展开 · Set 2'), meta: localize('9 trajectories · 60s at 16 fps', '9 条轨迹 · 60s @ 16 fps') }
		],
		sekai_4k: [
			{ src: BASE + 'camera_demo/grid_full_4001f.mp4', title: localize('Sekai 4,001-frame camera rollouts', 'Sekai 4,001 帧相机展开'), meta: localize('9 scenes · 250s at 16 fps', '9 个场景 · 250s @ 16 fps') }
		],
		sekai_60s: [
			{ src: BASE + 'camera_demo/grid_60s_set1.mp4', title: localize('Sekai 60s (961 frames) rollouts · Set 1', 'Sekai 60s (961 帧) 展开 · Set 1'), meta: localize('9 scenes · 60s at 16 fps', '9 个场景 · 60s @ 16 fps') },
			{ src: BASE + 'camera_demo/grid_60s_set2.mp4', title: localize('Sekai 60s (961 frames) rollouts · Set 2', 'Sekai 60s (961 帧) 展开 · Set 2'), meta: localize('9 scenes · 60s at 16 fps', '9 个场景 · 60s @ 16 fps') }
		]
	};

	var state = { filter: 'droid_4k', view: 'clips', visible: 6, modalIdx: 0 };
	var clipGrid = document.getElementById('galClipGrid');
	var gridList = document.getElementById('galGridList');
	var clipsWrap = document.getElementById('galClipsWrap');
	var gridsWrap = document.getElementById('galGridsWrap');
	var loadMoreBtn = document.getElementById('galLoadMore');
	var countEl = document.getElementById('galCount');
	var totalEl = document.getElementById('galTotal');

	function renderGallery() {
		if (state.view === 'grids') {
			clipsWrap.hidden = true;
			gridsWrap.hidden = false;
			var grids = GRIDS[state.filter] || [];
			gridList.classList.toggle('single', grids.length === 1);
			gridList.replaceChildren();
			grids.forEach(function(g) {
				var card = document.createElement('div');
				card.className = 'grid-video-card';
				card.innerHTML =
					'<video controls muted loop playsinline preload="metadata" src="' + g.src + '"></video>' +
					'<div class="grid-meta"><strong>' + g.title + '</strong><span>' + g.meta + '</span></div>';
				gridList.appendChild(card);
			});
			return;
		}

		clipsWrap.hidden = false;
		gridsWrap.hidden = true;
		var list = CLIPS[state.filter] || [];
		var shown = Math.min(state.visible, list.length);
		clipGrid.replaceChildren();

		for (var i = 0; i < shown; i++) {
			(function(idx) {
				var c = list[idx];
				var card = document.createElement('div');
				card.className = 'clip-card';
				card.tabIndex = 0;
				card.innerHTML =
					'<video muted loop playsinline preload="metadata" src="' + c.src + '"></video>' +
					'<span class="clip-badge">' + c.id + ' &middot; ' + c.horizon + '</span>' +
					'<div class="clip-meta"><span>' + (state.filter.indexOf('droid') === 0 ? localize('DROID Robot Action', 'DROID 机械臂动作') : localize('Sekai Camera Pose', 'Sekai 相机位姿')) + '</span><strong>' + c.task + '</strong></div>';
				var v = card.querySelector('video');
				card.addEventListener('mouseenter', function() { v.play().catch(function() {}); });
				card.addEventListener('mouseleave', function() { v.pause(); });
				card.addEventListener('click', function() { openVideoModal(idx); });
				card.addEventListener('keydown', function(e) {
					if (e.key === 'Enter' || e.key === ' ') {
						e.preventDefault();
						openVideoModal(idx);
					}
				});
				clipGrid.appendChild(card);
			})(i);
		}

		countEl.textContent = String(shown);
		totalEl.textContent = String(list.length);
		loadMoreBtn.hidden = shown >= list.length;
	}

	document.querySelectorAll('[data-gal-filter]').forEach(function(btn) {
		btn.addEventListener('click', function() {
			if (state.filter === btn.dataset.galFilter) return;
			state.filter = btn.dataset.galFilter;
			state.visible = 6;
			document.querySelectorAll('[data-gal-filter]').forEach(function(b) {
				b.classList.toggle('active', b === btn);
			});
			renderGallery();
		});
	});

	document.querySelectorAll('[data-gal-view]').forEach(function(btn) {
		btn.addEventListener('click', function() {
			if (state.view === btn.dataset.galView) return;
			state.view = btn.dataset.galView;
			document.querySelectorAll('[data-gal-view]').forEach(function(b) {
				b.classList.toggle('active', b === btn);
			});
			renderGallery();
		});
	});

	loadMoreBtn.addEventListener('click', function() {
		var list = CLIPS[state.filter] || [];
		state.visible = Math.min(list.length, state.visible + 6);
		renderGallery();
	});

	renderGallery();

	// 5. Image zoom modal
	var imageModal = document.getElementById('imageModal');
	var imageModalImg = document.getElementById('imageModalImg');
	var imageModalTitle = document.getElementById('imageModalTitle');
	document.querySelectorAll('[data-zoom-src]').forEach(function(btn) {
		btn.addEventListener('click', function() {
			imageModalImg.src = btn.dataset.zoomSrc;
			imageModalImg.alt = btn.dataset.zoomTitle || '';
			imageModalTitle.textContent = btn.dataset.zoomTitle || '';
			imageModal.showModal();
		});
	});
	document.getElementById('imageModalClose').addEventListener('click', function() { imageModal.close(); });
	imageModal.addEventListener('click', function(e) { if (e.target === imageModal) imageModal.close(); });

	// 6. Video lightbox modal
	var videoModal = document.getElementById('videoModal');
	var videoModalPlayer = document.getElementById('videoModalPlayer');
	var videoModalSub = document.getElementById('videoModalSub');
	var videoModalTitle = document.getElementById('videoModalTitle');

	function updateVideoModal() {
		var list = CLIPS[state.filter] || [];
		var c = list[state.modalIdx];
		if (!c) return;
		videoModalPlayer.src = c.src;
		videoModalPlayer.play().catch(function() {});
		videoModalSub.textContent = c.id + ' · ' + c.horizon;
		videoModalTitle.textContent = c.task;
	}

	function openVideoModal(idx) {
		state.modalIdx = idx;
		updateVideoModal();
		videoModal.showModal();
	}

	function stepVideoModal(delta) {
		var list = CLIPS[state.filter] || [];
		if (!list.length) return;
		state.modalIdx = (state.modalIdx + delta + list.length) % list.length;
		updateVideoModal();
	}

	document.getElementById('videoModalPrev').addEventListener('click', function() { stepVideoModal(-1); });
	document.getElementById('videoModalNext').addEventListener('click', function() { stepVideoModal(1); });
	document.getElementById('videoModalClose').addEventListener('click', function() { videoModal.close(); });
	videoModal.addEventListener('click', function(e) { if (e.target === videoModal) videoModal.close(); });
	videoModal.addEventListener('close', function() { videoModalPlayer.pause(); });
	document.addEventListener('keydown', function(e) {
		if (!videoModal.open) return;
		if (e.key === 'ArrowLeft') stepVideoModal(-1);
		if (e.key === 'ArrowRight') stepVideoModal(1);
	});

	// 7. Copy BibTeX
	var copyBtn = document.getElementById('copyBibtex');
	var bibtexEl = document.getElementById('bibtexCode');
	var copyLabel = copyBtn.textContent;
	copyBtn.addEventListener('click', function() {
		var text = bibtexEl.textContent;
		if (navigator.clipboard && navigator.clipboard.writeText) {
			navigator.clipboard.writeText(text).catch(function() {});
		}
		copyBtn.textContent = localize('Copied', '已复制');
		window.setTimeout(function() { copyBtn.textContent = copyLabel; }, 1500);
	});
})();
