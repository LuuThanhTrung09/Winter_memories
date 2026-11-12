const image = (prefix) => `Asset/Image/${prefix}`;

const scenes = [
  {
    chapter: 'MỞ ĐẦU', eyebrow: 'A LITTLE CHRISTMAS LETTER', title: 'Gửi chị, vào một mùa đông thật dịu dàng',
    image: image('636140055_25921386257510274_2231754882939907201_n.jpg'), stamp: 'Winter, with love',
    lines: ['Chị à,', 'Giáng sinh lại đến rồi. Ngoài kia phố bắt đầu lên đèn, những giai điệu quen thuộc vang lên và không khí cuối năm cũng dịu dàng hơn một chút.', 'Em muốn dành tặng chị một món quà nhỏ — một bộ phim ngắn, kể về mùa lễ hội và những khoảnh khắc đẹp của chị trong năm nay.', 'Và khi ánh đèn Giáng sinh vừa lên, em muốn bắt đầu bằng lời chúc dành riêng cho chị.']
  },
  {
    chapter: 'GIÁNG SINH', eyebrow: 'DECEMBER · A WISH FOR YOU', title: 'Mong chị có một mùa Noel ấm áp',
    image: image('643913651_26022142460767986_8196650785559093257_n.jpg'), stamp: 'For the brightest smile',
    lines: ['Lời đầu tiên, em chúc chị một mùa Giáng sinh thật vui vẻ, ấm áp và bình yên.', 'Mong chị nhận được thật nhiều quà từ ông già Noel — có những món chị thích, những điều chị đang mong, và cả một chàng bạch mã hoàng tử thật tử tế nữa.', 'Người biết lắng nghe, biết quan tâm… và nhớ chiều chị một chút.', 'Còn trước khi năm cũ khép lại, em muốn cùng chị nhìn lại một chút những ngày vừa qua.']
  },
  {
    chapter: 'NHÌN LẠI', eyebrow: 'A YEAR IN LITTLE MOMENTS', title: 'Trước khi năm cũ khép lại…',
    image: image('615322755_25642644305384472_197054950463890554_n.jpg'), stamp: 'Pause for a moment',
    lines: ['Mình cùng dừng lại một chút nhé.', 'Một năm vừa qua chắc hẳn chị có những ngày thật vui, cũng có những hôm nhiều việc phải lo âu và khiến chị mệt lòng.', 'Em không biết hết những điều chị đã trải qua. Nhưng em mong chị có thể nhìn lại hành trình ấy với một chút dịu dàng dành cho chính mình.', 'Vì nhìn lại một năm cũng là nhớ đến cả những ngày không được ghi lại trong ảnh.']
  },
  {
    chapter: 'KHOẢNG LẶNG', eyebrow: 'THE QUIETER DAYS', title: 'Chị đã đi qua nhiều điều',
    image: image('quiet-rain-window.jpg'), stamp: 'A quiet interlude',
    lines: ['Một năm đâu chỉ có những tấm hình rạng rỡ.', 'Chắc cũng có những ngày chị thấy mệt, có chuyện khiến chị buồn, có lúc tổn thương mà chẳng biết kể cùng ai.', 'Em không biết hết những điều ấy, nhưng em biết chị vẫn bước tiếp qua từng ngày, theo cách của riêng mình.', 'Và chị không cần lúc nào cũng phải mạnh mẽ. Những ngày yếu lòng cũng không làm chị kém tuyệt vời hơn đâu.', 'Nhưng câu chuyện của một năm không chỉ có những ngày chênh vênh; rồi những niềm vui giản dị cũng trở lại.']
  },
  {
    chapter: 'NHỮNG NGÀY VUI', eyebrow: 'THE JOY YOU MADE', title: 'Rồi những ngày vui vẫn tìm đến',
    image: image('718418970_27143535761961978_3667962443351435144_n.jpg'), stamp: 'Good food, good company',
    gallery: [
      image('816156943_28416384638010411_7799633308463734244_n.jpg'),
      image('853256593_28777966788518859_3974419826717654336_n.jpg'),
      image('843373318_28721736267475245_6374524650637988285_n.jpg'),
      image('786769089_28110665988582279_4204146489061526892_n.jpg'),
      image('835661811_28595521096763430_1949059216199274724_n.jpg')
    ],
    lines: ['Những buổi đi chơi cùng bạn bè, những bữa ăn ngon, những lần chị cười thật nhiều…', 'Có thể khi ấy chỉ là một ngày bình thường. Nhưng nhìn lại, chính những khoảnh khắc nhỏ như vậy đã làm năm nay có thêm thật nhiều màu sắc.', 'Mong chị sẽ luôn có những người khiến chị thấy vui, và luôn tìm được thời gian để tận hưởng những điều mình thích.', 'Và trong những khoảnh khắc vui ấy, còn có cả những điều chị đã âm thầm cố gắng và hoàn thành.']
  },
  {
    chapter: 'KỶ NIỆM', eyebrow: 'MOMENTS WORTH KEEPING', title: 'Những điều chị đã làm được',
    image: image('651693391_26180634208252143_1022907397437118726_n.jpg'), stamp: 'One step at a time',
    gallery: [
      image('651624741_26180633568252207_4493242112170785178_n.jpg'),
      image('672042520_26531248883190672_8071402143440374034_n.jpg'),
      image('680113306_26610275091954717_1705421155296028337_n.jpg'),
      image('690615220_26726840056964886_4919159581304980641_n.jpg'),
      image('752484788_27659937513655131_3666297775527289743_n.jpg'),
      image('834801911_28595520870096786_7251376557502139714_n.jpg')
    ],
    lines: ['Có những bước chạy, chuyến đi và trải nghiệm mới. Có những buổi gặp gỡ, những niềm vui giản dị và cả những điều chị đã kiên trì hoàn thành.', 'Tất cả đều là một phần trong năm của chị — một năm có nhiều điều để nhớ, và có nhiều lý do để tự hào.', 'Em mong chị đừng quên công sức mình đã bỏ ra, kể cả với những điều nhỏ bé.', 'Tất cả tạo nên một năm rất riêng của chị. Giờ thì mình cùng hướng đến những điều tốt đẹp đang chờ ở phía trước nhé.']
  },
  {
    chapter: 'LỜI CHÚC', eyebrow: 'A NEW YEAR AHEAD', title: 'Chúc chị một năm mới thật dịu dàng',
    image: image('860365452_28878338208481716_6500504875310415110_n.jpg'), stamp: 'The best is yet to come',
    lines: ['Chúc chị một mùa Giáng sinh an lành và một năm mới có thật nhiều tiếng cười, chuyến đi thú vị, món ăn ngon cùng những người chị thương.', 'Nhìn lại những tấm ảnh này, em mong chị sẽ nhớ rằng năm qua vẫn có thật nhiều khoảnh khắc đáng yêu.', 'Mong năm mới sẽ mang đến cho chị thêm nhiều niềm vui và những điều chị đang chờ đợi.', 'Merry Christmas and Happy New Year, chị nhé. — Từ em, với thật nhiều lời chúc tốt đẹp.']
  }
];

const $ = (id) => document.getElementById(id);
const art = $('sceneArt');
const photo = $('sceneImage');
const copy = $('sceneCopy');
const dialogue = $('dialogue');
const nextButton = $('nextButton');
let current = -1;
let musicOn = false;
const backgroundMusic = $('backgroundMusic');
// Keep the music present without competing with the on-screen letter.
backgroundMusic.volume = 0.22;
const memoryWall = $('memoryWall');
const photoLightbox = $('photoLightbox');
let lightboxOpener = null;


function closePhotoLightbox() {
  if (!photoLightbox.classList.contains('visible')) return;
  photoLightbox.classList.remove('visible');
  photoLightbox.setAttribute('aria-hidden', 'true');
  if (lightboxOpener?.isConnected) lightboxOpener.focus();
}

function openPhotoLightbox(photoCard) {
  const image = photoCard.tagName === 'IMG' ? photoCard : photoCard.querySelector('img');
  if (!image || !image.getAttribute('src')) return;
  lightboxOpener = photoCard;
  $('lightboxImage').src = image.currentSrc || image.src;
  $('lightboxImage').alt = image.alt;
  $('lightboxCaption').textContent = image.alt;
  photoLightbox.classList.add('visible');
  photoLightbox.setAttribute('aria-hidden', 'false');
  $('lightboxClose').focus();
}

function updateSoundButton(playing) {
  musicOn = playing;
  $('soundToggle').querySelector('.sound-label').textContent = playing ? 'Tắt nhạc' : 'Âm thanh';
  $('soundToggle').title = playing ? 'Tắt nhạc nền' : 'Bật nhạc nền';
  $('soundToggle').setAttribute('aria-label', playing ? 'Tắt nhạc nền' : 'Bật nhạc nền');
  $('soundToggle').classList.toggle('is-on', playing);
}

function setMusicLevel(target, duration = 700) {
  if (backgroundMusic.paused) return;
  const start = backgroundMusic.volume;
  const startedAt = performance.now();
  const tick = (now) => {
    const progress = Math.min(1, (now - startedAt) / duration);
    backgroundMusic.volume = start + (target - start) * progress;
    if (progress < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function startBackgroundMusic() {
  backgroundMusic.play().then(() => updateSoundButton(true)).catch(() => {
    updateSoundButton(false);
    $('soundToggle').querySelector('.sound-label').textContent = 'Không phát được';
    $('soundToggle').title = 'Kiểm tra file Asset/Music/christmas-fireplace.mp3';
  });
}

function showScene(index) {
  current = Math.max(-1, Math.min(index, scenes.length - 1));
  if (current < 0) {
    copy.classList.remove('long-scene');
    backgroundMusic.volume = 0.22;
    $('sceneTitle').classList.add('opening-title');
    $('endCard').classList.remove('visible');
    $('endCard').setAttribute('aria-hidden', 'true');
    $('sceneEyebrow').textContent = 'A LITTLE CHRISTMAS LETTER';
    $('sceneTitle').innerHTML = 'Một năm của chị,<br><em>qua những ánh đèn mùa đông</em>';
    dialogue.innerHTML = '<p>Một bộ phim nhỏ dành riêng cho chị.</p><p>Nhấn “Bắt đầu bộ phim” nhé. Nhạc sẽ bắt đầu cùng lúc.</p>';
    art.classList.remove('no-image');
    art.classList.add('landscape');
    art.classList.remove('wall-scene');
    memoryWall.innerHTML = '';
    photo.src = image('christmas-letter-cover.jpg');
    photo.style.display = '';
    photo.alt = 'Một người viết thiệp Giáng sinh bên ánh nến';
    $('memoryStamp').textContent = 'A little Christmas letter';
    $('chapterLabel').textContent = 'SẮP BẮT ĐẦU';
    $('progressLabel').textContent = '00 / 07';
    $('progressFill').style.width = '0%';
    $('backButton').disabled = true;
    $('skipButton').style.visibility = 'hidden';
    $('nextLabel').textContent = 'Bắt đầu bộ phim';
    return;
  }
  $('sceneTitle').classList.remove('opening-title');
  const scene = scenes[current];
  copy.classList.toggle('long-scene', scene.lines.length >= 5);
  copy.classList.add('changing');
  art.classList.add('changing');
  window.setTimeout(() => {
    $('sceneEyebrow').textContent = scene.eyebrow;
    $('sceneTitle').textContent = scene.title;
    dialogue.innerHTML = scene.lines.map((line) => `<p>${line}</p>`).join('');
    $('memoryStamp').textContent = scene.stamp || '';
    const wallPhotos = [scene.image, ...(scene.gallery || [])].filter(Boolean);
    const showWall = wallPhotos.length > 1;
    art.classList.toggle('no-image', !scene.image);
    art.classList.toggle('landscape', Boolean(scene.landscape));
    art.classList.toggle('wall-scene', showWall);
    if (showWall) {
      photo.style.display = 'none';
      memoryWall.className = `memory-wall rows-${Math.ceil(wallPhotos.length / 3)}`;
      memoryWall.innerHTML = wallPhotos.map((src, i) => `<figure class="wall-photo" role="button" tabindex="0" aria-label="Phóng to ảnh kỷ niệm ${i + 1}" data-photo-index="${i}" style="--tilt:${[-2,1.5,-1,2,-1.5,1,0.5][i % 7]}deg;--clip:${['#d7a27f','#7c9b99','#d6c08a','#8a8aa1','#c18f86','#8398b3','#d4ad6b'][i % 7]};--reveal-delay:${i * 110}ms"><img src="${src}" alt="${scene.title} — ảnh kỷ niệm ${i + 1}"><figcaption>Kỷ niệm ${String(i + 1).padStart(2, '0')}</figcaption><span class="photo-clip" aria-hidden="true"></span></figure>`).join('');
    } else {
      memoryWall.className = 'memory-wall';
      memoryWall.innerHTML = '';
      photo.style.display = '';
      if (scene.image) photo.src = scene.image;
      photo.alt = scene.image ? scene.title : '';
    }
    $('chapterLabel').textContent = scene.chapter;
    $('progressLabel').textContent = `${String(current + 1).padStart(2, '0')} / ${String(scenes.length).padStart(2, '0')}`;
    $('progressFill').style.width = `${((current + 1) / scenes.length) * 100}%`;
    $('backButton').disabled = false;
    $('skipButton').style.visibility = 'visible';
    $('nextLabel').textContent = current === scenes.length - 1 ? 'Khép lại' : 'Tiếp tục';
    setMusicLevel(current === scenes.length - 1 ? 0.25 : 0.20);
    copy.classList.remove('changing');
    art.classList.remove('changing');
  }, 220);
}

nextButton.addEventListener('click', () => {
  if (current < 0) { startBackgroundMusic(); showScene(0); return; }
  if (current === scenes.length - 1) {
    setMusicLevel(0.30, 1200);
    $('endCard').classList.add('visible'); $('endCard').setAttribute('aria-hidden', 'false'); return;
  }
  showScene(current + 1);
});
$('backButton').addEventListener('click', () => showScene(current - 1));
$('skipButton').addEventListener('click', () => current < scenes.length - 1 ? showScene(current + 1) : (setMusicLevel(0.30, 1200), $('endCard').classList.add('visible'), $('endCard').setAttribute('aria-hidden', 'false')));
$('replayButton').addEventListener('click', () => showScene(-1));
$('soundToggle').addEventListener('click', async () => {
  if (musicOn) {
    backgroundMusic.pause();
    updateSoundButton(false);
    return;
  }
  startBackgroundMusic();
});
memoryWall.addEventListener('click', (event) => {
  const card = event.target.closest('.wall-photo');
  if (card) openPhotoLightbox(card);
});
memoryWall.addEventListener('keydown', (event) => {
  const card = event.target.closest('.wall-photo');
  if (card && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault();
    openPhotoLightbox(card);
  }
});
// Single (non-wall) photo: click or press Enter/Space to zoom.
photo.setAttribute('role', 'button');
photo.setAttribute('tabindex', '0');
photo.setAttribute('aria-label', 'Phóng to ảnh');
photo.addEventListener('click', () => {
  if (art.classList.contains('wall-scene') || art.classList.contains('no-image')) return;
  openPhotoLightbox(photo);
});
photo.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    if (!art.classList.contains('wall-scene') && !art.classList.contains('no-image')) openPhotoLightbox(photo);
  }
});
$('lightboxClose').addEventListener('click', closePhotoLightbox);
photoLightbox.addEventListener('click', (event) => {
  if (event.target === photoLightbox) closePhotoLightbox();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && photoLightbox.classList.contains('visible')) {
    closePhotoLightbox();
    return;
  }
  if (photoLightbox.classList.contains('visible')) return;
  if (event.key === 'ArrowRight') nextButton.click();
  if (event.key === 'ArrowLeft' && current > 0) showScene(current - 1);
});

const artFrame = document.querySelector('.art-frame');
const memoryStamp = $('memoryStamp');
// Keep the stamp hugging the bottom-right corner of the photo frame, whatever its size.
function positionStamp() {
  const a = art.getBoundingClientRect();
  const f = artFrame.getBoundingClientRect();
  if (!f.width || !f.height) return;
  memoryStamp.style.right = `${Math.max(0, a.right - f.right + 10)}px`;
  memoryStamp.style.bottom = `${Math.max(0, a.bottom - f.bottom - 14)}px`;
}
new ResizeObserver(positionStamp).observe(artFrame);
new ResizeObserver(positionStamp).observe(art);
window.addEventListener('resize', positionStamp);
photo.addEventListener('load', positionStamp);
[300, 700, 1100].forEach((ms) => document.addEventListener('click', () => setTimeout(positionStamp, ms)));
document.addEventListener('keydown', () => setTimeout(positionStamp, 700));

showScene(-1);
setTimeout(positionStamp, 300);