const container = document.getElementById('comic-viewport');

let Dragging = false;

let isDown = false;
let startX;
let scrollLeft;
let velocityX = 0;
let lastX;
let animationId;

container.addEventListener('mousemove', () => {
  // hacky way to make it switch between mobile and desktop, but I think it aughta work
  container.style.pointerEvents = "none";
  Dragging = true;
});
container.addEventListener('mousedown', () => {
  Dragging = false;
});

container.addEventListener('click', (e) => {
  if (Dragging) {
    e.preventDefault();
    e.stopPropagation();
  }
}, true);

const startDragging = (e) => {
 isDown = true;
  container.classList.add('active');

  startX = e.pageX - container.offsetLeft;
  scrollLeft = container.scrollLeft;
  lastX = e.pageX;

  cancelAnimationFrame(animationId);
};

const isDragging = (e) => {
  if (!isDown) return;
  e.preventDefault();

  const currentX = e.pageX - container.offsetLeft;
  const walk = currentX - startX;

  velocityX = e.pageX - lastX;
  lastX = e.pageX;

  container.scrollLeft = scrollLeft - walk;
};

const touchPassthrough = () => {
  container.style.pointerEvents = "auto";
};
// const touchStopthrough = () => {
//   container.style.pointerEvents = "none";
// };
container.addEventListener('touchmove', touchPassthrough);
// container.addEventListener('touchend', touchStopthrough);
// container.addEventListener('touchstart', startDragging);
// container.addEventListener('touchmove', isDragging);

container.addEventListener('mousedown', startDragging);
container.addEventListener('mousemove', isDragging);

const stopDragging = () => {
  if (!isDown) return;
  isDown = false;
  container.classList.remove('active');

  startInertia();
};

container.addEventListener('mouseup', stopDragging);
container.addEventListener('mouseleave', stopDragging);

// container.addEventListener('touchend', stopDragging);

function startInertia() {
  container.scrollLeft -= velocityX;

  velocityX *= 0.97;

  if (Math.abs(velocityX) > 0.5) {
    animationId = requestAnimationFrame(startInertia);
  }
}

const cfwContainer = document.querySelector('.comicsegments');
const localContainer = document.getElementById('rightpage');

const gmNextpage = document.getElementById('nextpage');
const gmRightpage = document.getElementById('rightpage') || document.querySelectorAll('.comicsegmentimage')[1];

// i can't do draggable=false in the dom on cfw
switch (true) {
    case cfwContainer == null && localContainer == null:
        break;
    case document.getElementById('comicimagelink') != null: //cfw adds an <a id="comicimagelink"> in between the img and stuff before it, so i have to check this
        document.querySelectorAll('#comicimagelink')[0].draggable = false;
        document.querySelectorAll('#comicimagelink')[1].draggable = false;
    case cfwContainer != null:
        const gmLeftpage = document.getElementById('currentpage') || document.querySelectorAll('.comicsegmentimage')[0];
        gmLeftpage.draggable = false;
        gmRightpage.draggable = false;
        break;
    default:
        function Overlaper(el1, el2) {
        const rect1 = el1.getBoundingClientRect();
        const rect2 = el2.getBoundingClientRect();

        const isOverlapping = !(
            rect1.right < rect2.left ||
            rect1.left > rect2.right ||
            rect1.bottom < rect2.top ||
            rect1.top > rect2.bottom
        );

          if (isOverlapping) {
            el1.classList.add('gmDodge');
          } else {
            el1.classList.remove('gmDodge');
          };

        };

        container.addEventListener('scroll', () => Overlaper(gmNextpage, gmRightpage));
        window.addEventListener('resize', () => Overlaper(gmNextpage, gmRightpage));

        //scroll 50
        window.addEventListener('DOMContentLoaded', () => {
          if (container) {
            setTimeout(() => {
            const halfScrolled = (container.scrollWidth - container.clientWidth) / 2;
            //container.scrollLeft = (container.scrollWidth - container.clientWidth) / 2;

            container.scrollTo({
              left: halfScrolled,
              behavior: 'smooth'
            });
            }, 1360);
          }
        });
}

