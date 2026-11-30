// Анимация первого экрана: сетка коммитов → лампочка → песочные часы → ракета.
// Это скелет. Каждую функцию пишешь ты, по этапам. Цель — гифка из чата.

const story = document.querySelector("#story");
const canvas = document.querySelector("#story-canvas");
const ctx = canvas.getContext("2d");
const steps = document.querySelectorAll(".story__step");
const intro = document.querySelector(".story__intro");
const outro = document.querySelector(".story__outro");

// ЭТАП 1 — прогресс скролла
// Верни число от 0 до 1: 0 — блок #story только начался, 1 — проскроллен до конца.
// Понадобится: story.getBoundingClientRect(), window.innerHeight, Math.min / Math.max.
function getProgress() {}

// ЭТАП 1 — подписи
// 0–0.25 Practice, 0.25–0.5 Idea, 0.5–0.75 Build, 0.75–1 Ship.
// Текущему .story__step — класс is-active, пройденным — is-done.
// intro прячется (is-hidden) после ~0.1, outro показывается (is-visible) после ~0.9,
// .story__steps получает is-visible, когда intro спрятан.
function updateText(progress) {}

// ЭТАП 2 — холст
// Размер canvas = размер экрана (canvas.width / canvas.height), пересчёт на resize.
function resize() {}

// ЭТАП 2 — сетка коммитов
// Массив из 53 × 7 объектов { x, y, level }. level — 0..4, пока случайный (позже — твой GitHub через fetch).
function makeGrid() {}

// ЭТАП 3 — точки
// Один массив частиц. У каждой: откуда (позиция в сетке) и куда (точка фигуры).
// lerp(a, b, t) = a + (b - a) * t — движение между двумя позициями.
function lerp(a, b, t) {}

// ЭТАП 4 — 3D
// Точка фигуры — { x, y, z }. Поверни её вокруг оси Y на угол angle (Math.cos / Math.sin)
// и спроецируй на экран: чем больше z, тем точка меньше и ближе к центру.
function project(point, angle) {}

// ЭТАП 4 — фигуры (каждая возвращает массив точек { x, y, z })
function makeBulb() {}
function makeHourglass() {}
function makeRocket() {}

// ЭТАП 5 — кадр
// Очистить холст, для каждой частицы посчитать позицию по progress и нарисовать кружок (ctx.arc).
function draw(progress) {}

// ЭТАП 5 — цикл анимации
function loop() {
  const progress = getProgress();
  updateText(progress);
  draw(progress);
  requestAnimationFrame(loop);
}

// ЭТАП 6 (бонус) — цвета брать из CSS, чтобы тема менялась одной строкой:
// getComputedStyle(document.documentElement).getPropertyValue("--spark")
