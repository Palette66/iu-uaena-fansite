/* ==========================================================================
   IU · UAENA Fan Support Website — Interactive Logic
   ========================================================================== */

(function () {
  'use strict';

  /* ---------- Data ---------- */

  const ERAS = {
    era1: {
      heading: '2008–2010 · 少女初绽与清澈音色',
      summary: '15 岁以抒情曲《迷儿》踏上舞台，随后凭《Boo》《唠叨》与《好日子》的三段高音惊艳乐坛，开启属于 IU 的国民时代。',
      items: [
        { year: '2008.09', title: '正式出道 · 首张迷你专辑《Lost and Found》', text: '于 M! Countdown 舞台唱响出道曲《迷儿》，展现超越年龄的深情嗓音。' },
        { year: '2010.06', title: '现象级合唱《唠叨 (Nagging)》', text: '横扫韩国各大音源榜单，成为街头巷尾传唱的夏日经典。' },
        { year: '2010.12', title: '《好日子 (Good Day)》引爆三段高音传奇', text: '奠定“国民妹妹”与实力派 Solo 女歌手的双重口碑。' }
      ]
    },
    era2: {
      heading: '2011–2016 · 创作人觉醒与荧幕跨界',
      summary: '从《Last Fantasy》《Modern Times》的复古爵士探索，到全权担纲制作人的《CHAT-SHIRE》，IU 逐步成长为独树一帜的唱作艺术家。',
      items: [
        { year: '2011.11', title: '正规二辑《Last Fantasy》与《你和我》', text: '童话感编曲与细腻故事性并存，斩获多项年度大赏。' },
        { year: '2013.10', title: '正规三辑《Modern Times》', text: '融合爵士、摇摆与波萨诺瓦风格，展现极具野心的音乐版图。' },
        { year: '2015.10', title: '迷你四辑《CHAT-SHIRE》与首次全专制作', text: '以《二十三》书写成长的坦诚与机敏，同时在《步步惊心：丽》中拓宽演员之路。' }
      ]
    },
    era3: {
      heading: '2017–2021 · Palette 与 LILAC 黄金时代',
      summary: '音乐与表演双线封神：《夜信》《Palette》《Blueming》《LILAC》接连成为时代印记，主演《我的大叔》《德鲁纳酒店》收获盛赞。',
      items: [
        { year: '2017.04', title: '正规四辑《Palette》与《夜信》', text: '包揽多项年度专辑与音源大赏，用温柔笔触记录二十五岁的自洽。' },
        { year: '2018–2019', title: '《我的大叔》李至安 & 《德鲁纳酒店》张满月', text: '两种截然不同的角色魅力，证明了她深厚而克制的演技张力。' },
        { year: '2021.03', title: '正规五辑《LILAC》告别二十代', text: '以“花开时的初恋与告别”为题，为灿烂的二十代画下华丽句点。' }
      ]
    },
    era4: {
      heading: '2022–至今 · 体育场星海与全球新章',
      summary: '成为首位在首尔奥林匹克主竞技场与首尔世界杯竞技场开唱的韩国女歌手，携《The Winning》与世界巡演奔赴全球 UAENA。',
      items: [
        { year: '2022.09', title: '《The Golden Hour：在橙色太阳下》', text: '在蚕室主竞技场点亮数万支 I-KE，留下载入韩国演出史的金色时刻。' },
        { year: '2024.02', title: '迷你六辑《The Winning》与《Love wins all》', text: '以《Holssi》《Shopper》《Love wins all》开启更自由、更辽阔的三十代乐章。' },
        { year: '2024–2025', title: 'H.E.R. 世界巡演 & 剧集《苦尽柑来遇见你》', text: '跨越亚欧美多城与全球粉丝相见，并持续以温暖而有深度的作品打动人心。' }
      ]
    }
  };

  const TRACKS = [
    {
      id: 'through-the-night',
      title: '夜信 (Through the Night)',
      krTitle: '밤편지',
      year: '2017',
      album: '《Palette》先行曲',
      mood: 'healing',
      moodLabel: '深夜治愈',
      color: '#6A4A82',
      krLyric: '이 밤 그날의 반딧불을 당신의 창 가까이 보낼게요',
      zhLyric: '“今夜我会将那日的萤火虫，悄悄送到你的窗边。”',
      note: '用极简原声吉他与轻声呢喃写就的晚安信，成为无数 UAENA 深夜单曲循环的温柔港湾。',
      baseLikes: 516
    },
    {
      id: 'lilac',
      title: 'LILAC',
      krTitle: '라일락',
      year: '2021',
      album: '正规五辑《LILAC》',
      mood: 'spring',
      moodLabel: '春日温柔',
      color: '#B88EC8',
      krLyric: '오 라일락 꽃이 지는 날 good bye',
      zhLyric: '“喔，在丁香花瓣飘落的那天，笑着说一声再见。”',
      note: '轻盈复古的 City Pop 节拍中藏着对二十代青春的深情致意，浪漫又洒脱。',
      baseLikes: 482
    },
    {
      id: 'blueming',
      title: 'Blueming',
      krTitle: '블루밍',
      year: '2019',
      album: '迷你五辑《Love poem》',
      mood: 'stage',
      moodLabel: '舞台燃曲',
      color: '#5B8FD9',
      krLyric: '우리의 네모 칸은 bloom, 엄지손가락으로 장미꽃을 피워',
      zhLyric: '“我们的聊天方框正在 bloom，用指尖绽放出一朵蓝色玫瑰。”',
      note: '清脆电吉他与明快鼓点交织，演唱会全场互动喊声最热烈的代表曲目之一。',
      baseLikes: 439
    },
    {
      id: 'love-wins-all',
      title: 'Love wins all',
      krTitle: '러브 윈즈 올',
      year: '2024',
      album: '迷你六辑《The Winning》',
      mood: 'healing',
      moodLabel: '深夜治愈',
      color: '#8E6EA6',
      krLyric: 'Dearest, Darling, My universe, 날 데려가 줄래',
      zhLyric: '“最亲爱的、我的宇宙，请带我一起远走高飞吧。”',
      note: '层层递进的管弦抒情与极具爆发力的副歌，唱出在喧嚣世界中依然坚信爱的勇气。',
      baseLikes: 612
    },
    {
      id: 'palette',
      title: 'Palette (Feat. G-DRAGON)',
      krTitle: '팔레트',
      year: '2017',
      album: '正规四辑《Palette》',
      mood: 'spring',
      moodLabel: '春日温柔',
      color: '#D59BAE',
      krLyric: '이젠 조금 알 것 같아 날',
      zhLyric: '“现在好像终于有一点点，了解自己了。”',
      note: '温柔轻快的 R&B 律动，把“喜欢紫色、喜欢短发、喜欢现在的自己”娓娓道来。',
      baseLikes: 398
    },
    {
      id: 'good-day',
      title: '好日子 (Good Day)',
      krTitle: '좋은 날',
      year: '2010',
      album: '迷你三辑《Real》',
      mood: 'stage',
      moodLabel: '舞台燃曲',
      color: '#D98E5B',
      krLyric: '나는요 오빠가 좋은걸, 어떡해',
      zhLyric: '“我就是这么喜欢你呀，该怎么办才好呢。”',
      note: '载入 K-POP 史册的三段高音与经典“I-U”应援声，一响起前奏便瞬间点燃全场。',
      baseLikes: 475
    },
    {
      id: 'celebrity',
      title: 'Celebrity',
      krTitle: '셀러브리티',
      year: '2021',
      album: '正规五辑《LILAC》先行曲',
      mood: 'spring',
      moodLabel: '春日温柔',
      color: '#8FB339',
      krLyric: '잊지 마 넌 흐린 어둠 사이 왼손으로 그린 별 하나',
      zhLyric: '“别忘记，你是漆黑夜幕里用左手画下的一颗独一无二的星。”',
      note: '写给每一位曾怀疑自己是否够好的人——你本身就是最闪耀的 Celebrity。',
      baseLikes: 421
    },
    {
      id: 'holssi',
      title: 'Holssi (孢子)',
      krTitle: '홀씨',
      year: '2024',
      album: '迷你六辑《The Winning》',
      mood: 'stage',
      moodLabel: '舞台燃曲',
      color: '#7A9A32',
      krLyric: '그녀는 홀씨가 됐대, 자유롭게 날아가',
      zhLyric: '“她说自己化作了一粒孢子，乘着微风自由飞向天空。”',
      note: '俏皮复古的 Hip-Hop 节拍与洒脱唱腔，宣告不愿只做被观赏的花朵，而要乘风飞翔。',
      baseLikes: 356
    }
  ];

  const FANCHANTS = {
    blueming: [
      { lyric: '‘뭐해?‘라는 두 글자에 ‘네가 보고 싶어’ 나의 속마음을 담아 우', shout: '이·지·은!' },
      { lyric: '이모티콘 하나하나 속에 달라지는 내 미묘한 심리를 알까 우', shout: '아·이·유!' },
      { lyric: 'I feel blue. I feel blue. I feel blue.', shout: '너에게 가득히 채워!' },
      { lyric: '띄어쓰기없이보낼게사랑인것같애 — 백만송이 장미꽃을 나랑 피워볼래?', shout: '피워볼래!' }
    ],
    lilac: [
      { lyric: '나리는 꽃가루에 눈이 따끔해 (아야)', shout: '아야!' },
      { lyric: '눈물이 고여도 꾹 참을래', shout: '참을래!' },
      { lyric: '오 라일락 꽃이 지는 날 good bye', shout: 'Good bye!' },
      { lyric: '이런 결말이 어울려 안녕 꽃잎 같은 안녕', shout: '이·지·은! 아·이·유!' }
    ],
    goodday: [
      { lyric: '어쩜 이렇게 하늘은 더 파란 건지', shout: '이·지·은!' },
      { lyric: '오늘따라 왜 바람은 또 완벽한지', shout: '아·이·유!' },
      { lyric: '나는요 오빠가 좋은걸 (어떡해)', shout: '아이유 참 좋다!' },
      { lyric: '휴~ (三段高音前深呼吸后，全场欢呼掌声)', shout: '全场欢呼 · I-KE 高举!' }
    ]
  };

  const DEFAULT_MESSAGES = [
    {
      id: 'm1',
      author: '紫丁香信箱',
      city: '上海',
      song: '夜信 (Through the Night)',
      body: '考研那年每天晚上都是听着《夜信》入睡的，谢谢知恩的声音陪我走过最安静也最难忘的冬天。愿你永远健康快乐！',
      date: '2026-12-01',
      likes: 42
    },
    {
      id: 'm2',
      author: '橘色太阳下的鱼',
      city: '首尔',
      song: 'LILAC',
      body: '在体育场举起 I-KE 的那一刻真的热泪盈眶。无论未来还有多少个十年，UAENA 都会一直站在你台下合唱！',
      date: '2026-12-03',
      likes: 37
    },
    {
      id: 'm3',
      author: '蓝玫瑰邮差',
      city: '台北',
      song: 'Blueming',
      body: '每次心情低落的时候点开《Blueming》和《Celebrity》，就觉得世界又重新亮起来了。知恩要多吃好吃的、好好休息呀。',
      date: '2026-12-05',
      likes: 29
    },
    {
      id: 'm4',
      author: '萤火虫收藏家',
      city: '成都',
      song: 'Love wins all',
      body: '从《我的大叔》认识李知恩，然后彻底爱上歌手 IU。谢谢你用真诚的音乐和演技治愈了那么多素未谋面的人。',
      date: '2026-12-06',
      likes: 31
    },
    {
      id: 'm5',
      author: 'Palette_0516',
      city: '东京',
      song: 'Palette',
      body: '25 岁那年单曲循环《Palette》，现在 30 岁依然在听《Holssi》。能和喜欢的歌手一起长大，是最幸运的事。',
      date: '2026-12-07',
      likes: 24
    },
    {
      id: 'm6',
      author: '一颗自由孢子',
      city: '广州',
      song: 'Holssi',
      body: '愿知恩像自由飞翔的孢子一样，想去哪里就去哪里，唱自己想唱的歌。下一次巡演我们一定现场见！',
      date: '2026-12-08',
      likes: 19
    }
  ];

  /* ---------- Storage Helpers ---------- */

  const STORAGE_KEYS = {
    cheers: 'iu_uaena_cheers_v1',
    lit: 'iu_uaena_ike_lit_v1',
    likedTracks: 'iu_uaena_liked_tracks_v1',
    messages: 'iu_uaena_messages_v1',
    likedMessages: 'iu_uaena_liked_msgs_v1'
  };

  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota / private mode errors
    }
  }

  /* ---------- Toast ---------- */

  let toastTimer = null;
  const toastEl = document.getElementById('toast');

  function showToast(text) {
    if (!toastEl) return;
    toastEl.textContent = text;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2400);
  }

  /* ---------- Live Dates & Milestones ---------- */

  function initMilestones() {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const msPerDay = 24 * 60 * 60 * 1000;

    // Debut: 2008-09-18
    const debut = new Date(2008, 8, 18);
    const daysSinceDebut = Math.max(1, Math.floor((today - debut) / msPerDay) + 1);
    document.getElementById('days-since-debut').textContent = `${daysSinceDebut.toLocaleString()} 天`;

    function daysUntil(monthZeroIndexed, day) {
      let target = new Date(today.getFullYear(), monthZeroIndexed, day);
      if (target < today) {
        target = new Date(today.getFullYear() + 1, monthZeroIndexed, day);
      }
      const diff = Math.round((target - today) / msPerDay);
      return diff === 0 ? '就是今天!' : `${diff} 天`;
    }

    document.getElementById('days-to-birthday').textContent = daysUntil(4, 16);
    document.getElementById('days-to-anniversary').textContent = daysUntil(8, 18);
  }

  /* ---------- I-KE Lightstick Interaction ---------- */

  function initIkeCheer() {
    const headerBtn = document.getElementById('header-ike-btn');
    const cardBtn = document.getElementById('cheer-card-btn');
    const countEl = document.getElementById('ike-cheer-count');
    const hintEl = document.getElementById('ike-cheer-hint');

    let count = Number(readJSON(STORAGE_KEYS.cheers, 18918));
    let isLit = Boolean(readJSON(STORAGE_KEYS.lit, false));

    function render() {
      countEl.textContent = count.toLocaleString();
      headerBtn.classList.toggle('is-lit', isLit);
      headerBtn.setAttribute('aria-pressed', String(isLit));
      hintEl.textContent = isLit ? 'I-KE 已点亮 · 再次点击继续应援' : '为知恩送出一束荧光梨绿';
    }

    function cheer() {
      isLit = true;
      count += 1;
      writeJSON(STORAGE_KEYS.cheers, count);
      writeJSON(STORAGE_KEYS.lit, isLit);
      render();
      showToast('I-KE 应援灯已点亮！为知恩送出一束星光');
    }

    headerBtn.addEventListener('click', cheer);
    cardBtn.addEventListener('click', cheer);
    render();
  }

  /* ---------- Era Chronicle ---------- */

  function initChronicle() {
    const tabs = document.querySelectorAll('[data-era]');
    const container = document.getElementById('era-content');

    function renderEra(key) {
      const era = ERAS[key];
      if (!era) return;

      container.innerHTML = '';

      const h3 = document.createElement('h3');
      h3.className = 'era-heading';
      h3.textContent = era.heading;

      const summary = document.createElement('p');
      summary.className = 'era-summary';
      summary.textContent = era.summary;

      const ul = document.createElement('ul');
      ul.className = 'timeline-list';

      era.items.forEach((item) => {
        const li = document.createElement('li');
        li.className = 'timeline-item';

        const year = document.createElement('div');
        year.className = 'timeline-year';
        year.textContent = item.year;

        const body = document.createElement('div');
        const title = document.createElement('p');
        title.className = 'timeline-title';
        title.textContent = item.title;

        const text = document.createElement('p');
        text.className = 'timeline-text';
        text.textContent = item.text;

        body.append(title, text);
        li.append(year, body);
        ul.appendChild(li);
      });

      container.append(h3, summary, ul);
    }

    tabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        tabs.forEach((t) => {
          t.classList.remove('is-active');
          t.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-selected', 'true');
        renderEra(btn.dataset.era);
      });
    });

    renderEra('era1');
  }

  /* ---------- Discography & Lyrics Notebook ---------- */

  function initDiscography() {
    const grid = document.getElementById('track-grid');
    const filterBtns = document.querySelectorAll('[data-mood]');

    const lyricMood = document.getElementById('lyric-mood');
    const lyricTitle = document.getElementById('lyric-title');
    const lyricMeta = document.getElementById('lyric-meta');
    const lyricKr = document.getElementById('lyric-kr');
    const lyricZh = document.getElementById('lyric-zh');
    const lyricNote = document.getElementById('lyric-note');

    let currentMood = 'all';
    let selectedId = TRACKS[0].id;
    let likedSet = new Set(readJSON(STORAGE_KEYS.likedTracks, []));

    function selectTrack(track) {
      selectedId = track.id;
      lyricMood.textContent = track.moodLabel;
      lyricTitle.textContent = track.title;
      lyricMeta.textContent = `${track.krTitle} · ${track.year} · ${track.album}`;
      lyricKr.textContent = track.krLyric;
      lyricZh.textContent = track.zhLyric;
      lyricNote.textContent = track.note;
      renderTracks();
    }

    function renderTracks() {
      grid.innerHTML = '';
      const filtered = currentMood === 'all'
        ? TRACKS
        : TRACKS.filter((t) => t.mood === currentMood);

      filtered.forEach((track) => {
        const card = document.createElement('article');
        card.className = `track-card${track.id === selectedId ? ' is-selected' : ''}`;
        card.tabIndex = 0;
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `查看《${track.title}》歌词摘录`);

        const head = document.createElement('div');
        head.className = 'track-head';

        const swatch = document.createElement('span');
        swatch.className = 'track-swatch';
        swatch.style.backgroundColor = track.color;

        const titleGroup = document.createElement('div');
        titleGroup.className = 'track-title-group';

        const title = document.createElement('h4');
        title.className = 'track-title';
        title.textContent = track.title;

        const sub = document.createElement('p');
        sub.className = 'track-subtitle';
        sub.textContent = `${track.year} · ${track.album}`;

        titleGroup.append(title, sub);
        head.append(swatch, titleGroup);

        const excerpt = document.createElement('p');
        excerpt.className = 'track-excerpt';
        excerpt.textContent = track.zhLyric;

        const foot = document.createElement('div');
        foot.className = 'track-foot';

        const tag = document.createElement('span');
        tag.textContent = track.moodLabel;

        const isLiked = likedSet.has(track.id);
        const likeBtn = document.createElement('button');
        likeBtn.type = 'button';
        likeBtn.className = `like-btn${isLiked ? ' is-liked' : ''}`;
        likeBtn.textContent = `${isLiked ? '♥' : '♡'} ${track.baseLikes + (isLiked ? 1 : 0)}`;

        likeBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (likedSet.has(track.id)) {
            likedSet.delete(track.id);
          } else {
            likedSet.add(track.id);
            showToast(`已收藏《${track.title}》`);
          }
          writeJSON(STORAGE_KEYS.likedTracks, Array.from(likedSet));
          renderTracks();
        });

        foot.append(tag, likeBtn);
        card.append(head, excerpt, foot);

        card.addEventListener('click', () => selectTrack(track));
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            selectTrack(track);
          }
        });

        grid.appendChild(card);
      });
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        currentMood = btn.dataset.mood;
        renderTracks();
      });
    });

    selectTrack(TRACKS[0]);
  }

  /* ---------- Support Guide (Swatches & Fanchants) ---------- */

  function initSupportGuide() {
    document.querySelectorAll('.swatch-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const hex = btn.dataset.hex;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(hex).then(
            () => showToast(`已复制应援色值 ${hex}`),
            () => showToast(`应援色值：${hex}`)
          );
        } else {
          showToast(`应援色值：${hex}`);
        }
      });
    });

    const chantTabs = document.querySelectorAll('[data-chant]');
    const chantBox = document.getElementById('fanchant-box');

    function renderChant(key) {
      const lines = FANCHANTS[key] || [];
      chantBox.innerHTML = '';
      lines.forEach((item) => {
        const p = document.createElement('p');
        p.className = 'fanchant-line';
        p.append(document.createTextNode(`${item.lyric} `));

        const shout = document.createElement('span');
        shout.className = 'shout';
        shout.textContent = item.shout;

        p.appendChild(shout);
        chantBox.appendChild(p);
      });
    }

    chantTabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        chantTabs.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        renderChant(btn.dataset.chant);
      });
    });

    renderChant('blueming');
  }

  /* ---------- UAENA Message Wall ---------- */

  function initMessageWall() {
    const form = document.getElementById('message-form');
    const wall = document.getElementById('wall-messages');

    let userMessages = readJSON(STORAGE_KEYS.messages, []);
    let likedMsgSet = new Set(readJSON(STORAGE_KEYS.likedMessages, []));

    function renderMessages() {
      wall.innerHTML = '';
      const all = [...userMessages, ...DEFAULT_MESSAGES];

      all.forEach((msg) => {
        const card = document.createElement('article');
        card.className = 'message-card';

        const head = document.createElement('div');
        head.className = 'message-head';

        const authorWrap = document.createElement('div');
        const author = document.createElement('div');
        author.className = 'message-author';
        author.textContent = msg.author;

        const meta = document.createElement('div');
        meta.className = 'message-meta';
        meta.textContent = msg.city ? `${msg.city} · ${msg.date}` : msg.date;

        authorWrap.append(author, meta);

        const song = document.createElement('span');
        song.className = 'message-song';
        song.textContent = msg.song;

        head.append(authorWrap, song);

        const body = document.createElement('p');
        body.className = 'message-body';
        body.textContent = msg.body;

        const foot = document.createElement('div');
        foot.className = 'message-foot';

        const note = document.createElement('span');
        note.textContent = 'UAENA 应援寄语';

        const isLiked = likedMsgSet.has(msg.id);
        const likeBtn = document.createElement('button');
        likeBtn.type = 'button';
        likeBtn.className = `like-btn${isLiked ? ' is-liked' : ''}`;
        likeBtn.textContent = `${isLiked ? '♥' : '♡'} ${(msg.likes || 0) + (isLiked ? 1 : 0)}`;

        likeBtn.addEventListener('click', () => {
          if (likedMsgSet.has(msg.id)) {
            likedMsgSet.delete(msg.id);
          } else {
            likedMsgSet.add(msg.id);
          }
          writeJSON(STORAGE_KEYS.likedMessages, Array.from(likedMsgSet));
          renderMessages();
        });

        foot.append(note, likeBtn);
        card.append(head, body, foot);
        wall.appendChild(card);
      });
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const author = document.getElementById('msg-author').value.trim();
      const city = document.getElementById('msg-city').value.trim();
      const song = document.getElementById('msg-song').value;
      const body = document.getElementById('msg-body').value.trim();

      if (!author || !body) return;

      const today = new Date().toISOString().slice(0, 10);
      const newMsg = {
        id: `u_${Date.now()}`,
        author,
        city,
        song,
        body,
        date: today,
        likes: 1
      };

      userMessages.unshift(newMsg);
      writeJSON(STORAGE_KEYS.messages, userMessages);
      form.reset();
      renderMessages();
      showToast('你的应援寄语已发布到 UAENA 留言墙！');
    });

    renderMessages();
  }

  /* ---------- Mobile Nav & Scroll Reveal ---------- */

  function initUI() {
    const toggle = document.getElementById('menu-toggle');
    const nav = document.getElementById('site-nav');

    if (toggle && nav) {
      toggle.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', String(isOpen));
      });

      nav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          nav.classList.remove('is-open');
          toggle.setAttribute('aria-expanded', 'false');
        });
      });
    }

    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 }
      );
      revealEls.forEach((el) => observer.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    }
  }

  /* ---------- Boot ---------- */

  document.addEventListener('DOMContentLoaded', () => {
    initMilestones();
    initIkeCheer();
    initChronicle();
    initDiscography();
    initSupportGuide();
    initMessageWall();
    initUI();
  });
})();
