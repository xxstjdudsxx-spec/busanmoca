function fitScreen() {
  var scale = document.documentElement.clientWidth / 1920;
  document.body.style.zoom = scale;
}

fitScreen();
window.addEventListener('resize', fitScreen);

$(function () {

  $('.gnb > li').on('mouseenter', function () {

    $('.header').toggleClass('switch', $('.header').hasClass('open'));

    $('.gnb > li').removeClass('on');
    $(this).addClass('on');

    if ($(this).find('.sub').length) {
      $('.header').addClass('open');
    } else {
      $('.header').removeClass('open');
    }
  });

  $('.header').on('mouseleave', function () {
    $('.header').removeClass('open switch');
    $('.gnb > li').removeClass('on');
  });

  $(window).on('scroll', function () {

    $('.header').toggleClass('scrolled', $(window).scrollTop() > 0);
  });

  var heroIndex = 0;
  var heroTotal = $('.hero-slides li').length;

  $('.hero-count .total').text(heroTotal);

  function showHero(n) {

    heroIndex = (n + heroTotal) % heroTotal;

    $('.hero-slides').css('transform', 'translateX(' + (-100 * heroIndex) + '%)');
    $('.hero-count .now').text(heroIndex + 1);

    var slide = $('.hero-slides li').eq(heroIndex);
    $('.hero-text').stop().fadeTo(200, 0, function () {
      $('.hero-title').text(slide.data('title'));
      $('.hero-place').text(slide.data('place'));
      $('.hero-date').text(slide.data('date'));
      $('.hero-desc').text(slide.data('desc'));
      $('.hero-text').fadeTo(300, 1);
    });
  }

  $('.hero-next').on('click', function () { showHero(heroIndex + 1); });
  $('.hero-prev').on('click', function () { showHero(heroIndex - 1); });

  var onIndex = 0;
  var onItems = $('.online-track li');
  var onTotal = onItems.length;

  function showOnline(n) {
    onIndex = (n + onTotal) % onTotal;

    onItems.each(function (i) {

      var off = i - onIndex;
      if (off >  onTotal / 2) off -= onTotal;
      if (off < -onTotal / 2) off += onTotal;

      var far = Math.abs(off);
      $(this).toggleClass('on', off === 0).css({
        '--x': (off * 436) + 'px',
        '--s': off === 0 ? 1 : 0.8,
        '--o': far === 0 ? 1 : (far === 1 ? 0.45 : 0),
        '--g': off === 0 ? 0 : 1
      });
    });

    var cur = onItems.eq(onIndex);
    $('.online-caption .title').text(cur.data('title'));
    $('.online-caption .artist').text(cur.data('artist'));
    $('.online-caption').removeClass('go');
    void $('.online-caption')[0].offsetWidth;
    $('.online-caption').addClass('go');

    var two = function (k) { return (k < 10 ? '0' : '') + k; };
    $('.online-pager .now').text(two(onIndex + 1));
    $('.online-pager .total').text(two(onTotal));
    $('.online-pager .bar-fill').css('width', ((onIndex + 1) / onTotal * 100) + '%');
  }

  $('.online-next').on('click', function () { showOnline(onIndex + 1); });
  $('.online-prev').on('click', function () { showOnline(onIndex - 1); });
  onItems.on('click', function () { showOnline($(this).index()); });

  showOnline(0);

  function movePill(li) {
    $('.edu-tab li').removeClass('lit');
    li.addClass('lit');
    $('.edu-tab .tab-pill').css({
      left:  li[0].offsetLeft,
      width: li[0].offsetWidth
    });
  }
  movePill($('.edu-tab li.on'));

  $('.edu-tab li:not(.tab-pill)').on('mouseenter', function () { movePill($(this)); });
  $('.edu-tab').on('mouseleave', function () { movePill($('.edu-tab li.on')); });
  $('.edu-tab li:not(.tab-pill)').on('click', function (e) {
    e.preventDefault();
    $('.edu-tab li').removeClass('on');
    $(this).addClass('on');
    eduCat  = $(this).data('cat');
    drawEdu();
  });

  var eduData = [
    { cat: 'edu', main: true, start: 20261211,
      title: ['2026', '부산현대미술관', '전문인 대상 교육', '미술작품의 보존과 복원'],
      desc: '미술작품의 보존과 복원에 대한 이해를 넓히고, 미술관에서 작품을 관리하고 보존하는 일의 의미를 함께 살펴보는 전문인 대상 교육 프로그램입니다.',
      date: '2026.12.11(금)', img: 'images/education/edu/edu1.jpg' },
    { cat: 'edu', start: 20261017,
      title: ['2026', '부산현대미술관', '그린 랩', '새로운 자연이 나타났다'],
      desc: '장한나 작가와 함께하는 그린 랩 프로그램을 운영합니다.',
      date: '2026.10.17(토) - 2026.10.31(토)', img: 'images/education/edu/edu2.jpg' },
    { cat: 'edu', start: 20260514,
      title: ['2026', '부산현대미술관', '청각 장애인 수어 해설', '코뿔소와 유니콘 연계'],
      desc: '코뿔소와 유니콘 전시와 연계하여 청각 장애인 대상 수어 전시 해설 프로그램을 운영합니다.',
      date: '2026.05.14(목) - 2026.07.08(수)', img: 'images/education/edu/edu3.jpg' },
    { cat: 'culture', main: true, start: 20261219,
      title: ['2026', '부산현대미술관', '연말 문화행사', '조금 더 푸른 크리스마스'],
      desc: '🎄 올해 크리스마스에는 조금 특별한 초록을 더해볼까요? 🌿',
      date: '2026.12.19(토) - 2026.12.20(일)', img: 'images/education/culture/culture1.jpg' },
    { cat: 'culture', start: 20261211,
      title: ['2026', '부산현대미술관', '공생 직조 연계 공연', '노드트리 코퍼스'],
      desc: '사라진 시간이 우리를 다시 직조한다. 보존과학 데이터를 라이브 코딩으로 실시간 번역하는 연계 퍼포먼스입니다.',
      date: '2026.12.11(금)', img: 'images/education/culture/culture2.jpg' },
    { cat: 'culture', start: 20260619,
      title: ['2026', '부산현대미술관', '다원예술 전시 워크숍', '로보틱 사운드 워크숍'],
      desc: '다원예술_몸, 실험 중 전시의 일환으로 권병준 작가와 함께하는 워크숍입니다.',
      date: '2026.06.19(금) - 2026.07.18(금)', img: 'images/education/culture/culture3.png' },
    { cat: 'docent', main: true, start: 20261218,
      title: ['2026', '부산현대미술관', '도슨트', '12월 운영일정'],
      desc: '공생 직조, 세상은 어떻게 읽히는가 전시 해설. 별도의 신청 없이 현장참여 가능합니다.',
      date: '2026.12.18(금) - 2026.12.31(목)', img: 'images/education/docent/docent.jpg', fit: 'contain', bg: '#3c4240' },
    { cat: 'book', start: 20261219,
      title: ['2026', '부산현대미술관', '어린이 독서 공간', '책그림섬'],
      desc: '을숙도 갈대숲을 모티브로 조성된 책그림섬에서 ‘나’와 ‘세상’에 대한 새로운 읽기를 시도해 보세요.',
      date: '팝업 북 · 독립 출판물 · 그림책', img: 'images/education/book/book.jpg' }
  ];
  var catName = { edu: '교육', culture: '문화 행사', docent: '도슨트', book: '책그림섬' };
  var eduCat  = 'all';
  var eduShown = [];

  function showPoster(img, fit, bg) {
    var poster = $('.edu-poster');
    if (!img || poster.data('img') === img) return;
    poster.data('img', img).css({
      'background-image': 'url(' + img + ')',
      'background-size': fit || 'cover',
      'background-color': bg || ''
    }).removeClass('go');
    void poster[0].offsetWidth;
    poster.addClass('go');
  }

  function drawEdu() {
    var html = '';
    var tpl  = $('#tpl-' + eduCat);

    if (eduCat === 'all') {

      eduShown = eduData.filter(function (ev) { return ev.main; })
                        .sort(function (a, b) { return a.start - b.start; });
    } else if (tpl.length) {
      eduShown = [];
    } else {
      eduShown = eduData.filter(function (ev) { return ev.cat === eduCat; });
    }

    eduShown.forEach(function (ev) {
      html += '<li class="card">' +
                '<span class="badge">' + catName[ev.cat] + '</span>' +
                '<h3><span>' + ev.title.join('</span><span>') + '</span></h3>' +
                '<p class="desc">' + ev.desc + '</p>' +
                '<p class="date">' + ev.date + '</p>' +
                '<svg class="card-icon" width="39" height="39" viewBox="0 0 39 39" fill="none" aria-hidden="true">' +
                  '<circle cx="19.5" cy="19.5" r="19.5"/>' +
                  '<path d="M21.9091 26L27 19.7L21.9091 14M27 19.7H11" stroke-width="2" stroke-linecap="round"/>' +
                '</svg>' +
              '</li>';
    });
    if (tpl.length) html = tpl.html();
    else if (!eduShown.length) html = '<li class="empty">' + catName[eduCat] + ' 프로그램은 준비 중이에요.</li>';

    $('.edu-list').html(html);

    $('.edu-cards').removeClass('go');
    void $('.edu-cards')[0].offsetWidth;
    $('.edu-cards').addClass('go');

    var panel = $('.edu-list .edu-panel');
    if (panel.length) showPoster(panel.data('img'), panel.data('fit'), panel.data('bg'));
    else if (eduShown.length) showPoster(eduShown[0].img, eduShown[0].fit, eduShown[0].bg);
  }

  $('.edu-list').on('mouseenter', 'li.card', function () {
    var ev = eduShown[$(this).index()];
    showPoster(ev.img, ev.fit, ev.bg);
  });

  $('.edu-list').on('click', 'li.card', function () {
    var cat = eduShown[$(this).index()].cat;
    if ($('#tpl-' + cat).length) $('.edu-tab li[data-cat="' + cat + '"]').trigger('click');
  });

  $('.edu-list').on('mouseenter', '.docent-card', function () {
    showPoster($(this).data('img'));
  });

  $('.edu-list').on('mouseleave', '.docent-card', function () {
    var panel = $('.edu-list .edu-panel');
    showPoster(panel.data('img'), panel.data('fit'), panel.data('bg'));
  });

  drawEdu();

  $('.collection-list').append($('.collection-list').children().clone().attr('aria-hidden', 'true'));

  $('.collection-list li').each(function () {
    var li  = $(this);
    var url = li.find('.img-box').css('background-image').replace(/^url\(["']?|["']?\)$/g, '');
    var img = new Image();
    img.onload = function () {
      var fullH = 280 * img.height / img.width;
      if (fullH > 196) {
        var h = Math.min(fullH, 340);
        li.addClass('tall')
          .css('--full-h', h + 'px')
          .css('--half', (h - 196) / 2 + 'px');
      }
    };
    img.src = url;
  });

  $('.pagination a').on('click', function (e) {
    e.preventDefault();
    $('.pagination li').removeClass('on');
    $(this).parent().addClass('on');
  });

  var calEvents = [
    { title: '2026 부산현대미술관 플랫폼 《공생 직조》', sub: '전시 · 관람객 자율 참여 프로그램 (10:00~18:00)',
      date: '2026. 12. 11.(금) - 2027. 03. 07.(일)', place: '부산현대미술관', start: 20261211, end: 20270307,
      img: 'images/hero/hero1.jpg' },
    { title: '세상은 어떻게 읽히는가', sub: '전시 · 부산현대미술관 기획전',
      date: '2026. 12. 11.(금) - 2027. 03. 28.(일)', place: '부산현대미술관', start: 20261211, end: 20270328,
      img: 'images/hero/hero2.jpg' },
    { title: '아티스트 토크: 노드 트리 코퍼스', sub: '《공생 직조》 전시연계 프로그램',
      date: '2026. 12. 11.(금) 14:00 - 15:00', place: '부산현대미술관', start: 20261211, end: 20261211 },
    { title: '라이브 퍼포먼스: 노드 트리 코퍼스', sub: '《공생 직조》 전시연계 프로그램',
      date: '2026. 12. 11.(금) 15:30 - 16:00', place: '부산현대미술관', start: 20261211, end: 20261211 },
    { title: '미술작품의 보존과 복원', sub: '2026 부산현대미술관 전문인 대상 교육',
      date: '2026. 12. 11.(금) 14:00 - 17:30', place: '부산현대미술관', start: 20261211, end: 20261211 },
    { title: '순서대로 열람진행', sub: '2026 하반기 전시 기획서가 · 책그림섬',
      date: '2026. 12. 11.(금) - 2027. 03. 28.(일)', place: '부산현대미술관 책그림섬', start: 20261211, end: 20270328 },
    { title: '아티스트 토크: ▽그레디언트', sub: '《공생 직조》 전시연계 프로그램',
      date: '2026. 12. 15.(화) 15:00 - 16:00', place: '부산현대미술관', start: 20261215, end: 20261215 },
    { title: '아티스트 토크: 어나더선데이', sub: '《공생 직조》 전시연계 프로그램',
      date: '2026. 12. 16.(수) 15:00 - 16:00', place: '부산현대미술관', start: 20261216, end: 20261216 },
    { title: '아티스트 토크: 팀레지시스트', sub: '《공생 직조》 전시연계 프로그램',
      date: '2026. 12. 17.(목) 15:00 - 16:00', place: '부산현대미술관', start: 20261217, end: 20261217 },
    { title: '초청 강연: 문보리', sub: '《공생 직조》 전시연계 프로그램',
      date: '2026. 12. 18.(금) 14:00 - 15:00', place: '부산현대미술관', start: 20261218, end: 20261218 },
    { title: '아티스트 토크: 사위', sub: '《공생 직조》 전시연계 프로그램',
      date: '2026. 12. 18.(금) 15:30 - 16:30', place: '부산현대미술관', start: 20261218, end: 20261218 },
    { title: '나무를 보면 어때서', sub: '2026~2027 우리 동그라미 · 책그림섬',
      date: '2026. 12. 19.(토) - 2027. 03. 28.(일)', place: '부산현대미술관 책그림섬', start: 20261219, end: 20270328 },
    { title: '조금 더 푸른 크리스마스', sub: '2026 부산현대미술관 연말 친환경 문화행사 (프로그램①·②·③)',
      date: '2026. 12. 19.(토) - 2026. 12. 20.(일) 10:00 - 15:30', place: '부산현대미술관', start: 20261219, end: 20261220 }
  ];

  var calYear  = 2026;
  var calMonth = 12;
  var calSel   = 20261211;
  var calPage  = 0;
  var perPage  = 3;
  var calShown = [];

  var calFirst = { year: 2026, month: 1 };
  var calLast  = { year: 2027, month: 12 };

  var weekNames = ['일', '월', '화', '수', '목', '금', '토'];
  var closedDay = 2;

  function toNum(y, m, d) { return y * 10000 + m * 100 + d; }

  function eventsOn(num) {
    return calEvents.filter(function (ev) { return num >= ev.start && num <= ev.end; });
  }

  function showPeriod(ev) {
    var lastDate = new Date(calYear, calMonth, 0).getDate();
    $('.cal-dates li[data-num]').each(function () {
      var num  = $(this).data('num');
      var week = $(this).data('week');
      var d    = $(this).data('day');
      $(this).removeClass('hl hl-start hl-end');
      if (ev && num >= ev.start && num <= ev.end) {
        $(this).addClass('hl');

        if (num === ev.start || week === 0 || d === 1)      $(this).addClass('hl-start');
        if (num === ev.end   || week === 6 || d === lastDate) $(this).addClass('hl-end');
      }
    });
  }

  function drawCalendar(dir) {
    var firstDay = new Date(calYear, calMonth - 1, 1).getDay();
    var lastDate = new Date(calYear, calMonth, 0).getDate();
    var html = '';

    for (var i = 0; i < firstDay; i++) {
      html += '<li></li>';
    }

    for (var d = 1; d <= lastDate; d++) {
      var week = (firstDay + d - 1) % 7;
      var num  = toNum(calYear, calMonth, d);
      var cls  = [];

      if (week === 0 || week === 6) cls.push('weekend');
      if (week === closedDay) cls.push('closed');

      if (eventsOn(num).length) cls.push('has');
      if (num === calSel) cls.push('sel');

      html += '<li class="' + cls.join(' ') + '" data-num="' + num + '" data-week="' + week + '" data-day="' + d + '"><span>' + d + '</span></li>';
    }

    $('.cal-dates').html(html);
    $('.cal-month').text(calMonth);
    $('.cal-year').text(calYear);

    if (dir) {
      $('.cal-dates, .cal-month').css('--dir', dir).removeClass('go');
      void $('.cal-month')[0].offsetWidth;
      $('.cal-dates, .cal-month').addClass('go');
    }

    $('.cal-prev').prop('disabled', calYear === calFirst.year && calMonth === calFirst.month);
    $('.cal-next').prop('disabled', calYear === calLast.year && calMonth === calLast.month);
  }

  function drawList(animate) {
    var list  = eventsOn(calSel);
    var pages = Math.max(1, Math.ceil(list.length / perPage));
    var y = Math.floor(calSel / 10000), m = Math.floor(calSel / 100) % 100, d = calSel % 100;
    var html = '';

    $('.cal-sel-date').text(m + '. ' + d + ' (' + weekNames[new Date(y, m - 1, d).getDay()] + ')');
    var isClosed = new Date(y, m - 1, d).getDay() === closedDay;
    $('.cal-sel-count').text((isClosed ? '휴관일 · ' : '') + '일정 ' + list.length + '건');
    $('.cal-page-num').text((calPage + 1) + ' / ' + pages);
    $('.cal-page-prev').prop('disabled', calPage === 0);
    $('.cal-page-next').prop('disabled', calPage >= pages - 1);

    calShown = list.slice(calPage * perPage, calPage * perPage + perPage);
    calShown.forEach(function (ev) {
      html += '<li>' +
                (ev.img ? '<div class="cal-ex-img" style="background-image: url(' + ev.img + ');"></div>' : '') +
                '<h3 class="cal-ex-title">' + ev.title + '</h3>' +
                '<div class="cal-ex-detail">' +
                  '<p class="cal-ex-artist">' + ev.sub + '</p>' +
                  '<p class="cal-ex-info">' + ev.date + '</p>' +
                  '<p class="cal-ex-info">' + ev.place + '</p>' +
                '</div>' +
                '<a href="#" class="more">상세보기 <img src="images/arrow-more.svg" alt=""></a>' +
              '</li>';
    });
    if (!list.length) html = '<li class="empty">이 날은 예정된 일정이 없어요.</li>';

    $('.cal-exhibit').html(html).removeClass('active');
    if (animate) {
      $('.cal-exhibit').removeClass('go');
      void $('.cal-exhibit')[0].offsetWidth;
      $('.cal-exhibit').addClass('go');
    }
  }

  $('.cal-prev').on('click', function () {
    if ($(this).prop('disabled')) return;
    calMonth--;
    if (calMonth < 1) { calMonth = 12; calYear--; }
    drawCalendar(-1);
  });
  $('.cal-next').on('click', function () {
    if ($(this).prop('disabled')) return;
    calMonth++;
    if (calMonth > 12) { calMonth = 1; calYear++; }
    drawCalendar(1);
  });

  $('.cal-dates').on('click', 'li.has', function () {
    calSel  = $(this).data('num');
    calPage = 0;
    $('.cal-dates li').removeClass('sel');
    $(this).addClass('sel');
    drawList(true);
  });

  $('.cal-page-prev').on('click', function () {
    if (calPage > 0) { calPage--; drawList(true); }
  });
  $('.cal-page-next').on('click', function () {
    if (calPage < Math.ceil(eventsOn(calSel).length / perPage) - 1) { calPage++; drawList(true); }
  });

  $('.cal-exhibit').on('mouseenter', 'li:not(.empty)', function () {
    $('.cal-exhibit li').removeClass('on');
    $(this).addClass('on');
    showPeriod(calShown[$(this).index()]);

    $('.cal-exhibit').toggleClass('active', $(this).find('.cal-ex-img').length > 0);
  });
  $('.cal-exhibit').on('mouseleave', function () {
    $('.cal-exhibit').removeClass('active');
    $('.cal-exhibit li').removeClass('on');
    showPeriod(null);
  });

  drawCalendar();
  drawList();

});
