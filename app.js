const illustrations = [
  { src: 'assets/apple.png', alt: 'りんご' },
  { src: 'assets/leaf.png', alt: '葉っぱ' },
  { src: 'assets/star.png', alt: '星' },
];

const image = document.querySelector('#illustration');
const nextButton = document.querySelector('#next');
let currentIndex = 0;

nextButton.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % illustrations.length;
  const { src, alt } = illustrations[currentIndex];
  image.src = src;
  image.alt = alt;
});
