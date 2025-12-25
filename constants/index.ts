export interface NavInterface {
  href: string;
  label: string;
  number: string;
}

export interface AboutImageInterface {
  src: string;
  alt: string;
  width: number;
  height: number;
  className: string;
}

export const navItems: NavInterface[] = [
  { href: '/', label: 'Home', number: '01' },
  { href: '/about', label: 'About', number: '02' },
  { href: '/work', label: 'Work', number: '03' },
  { href: '/blog', label: 'Blog', number: '04' },
];

export const AboutImages: AboutImageInterface[] = [
  {
    src: 'https://framerusercontent.com/images/cBeHf9yDrXWC1vk1zsjx23LkAg.jpeg',
    alt: 'Fragrance Bottle',
    width: 900,
    height: 1060,
    className: 'framer-1jwisht',
  },
  {
    src: 'https://framerusercontent.com/images/k6MQlhREyen09OHgPXu2bfUHg.png',
    alt: 'Shoes',
    width: 896,
    height: 1280,
    className: 'framer-10z9uzq',
  },
  {
    src: 'https://framerusercontent.com/images/hm83XW45QkRTQ4F5ghwKXFl1esY.png',
    alt: 'Bag',
    width: 1024,
    height: 1024,
    className: 'framer-wmqp3s',
  },
];