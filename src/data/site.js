// Edit this file to change footer links and the sign-off.
export const site = {
  sender: 'Vikram',
  signOff: 'Best regards,',
  company: 'Hero MotoCorp',
  // heroPhoto: '/photos/vikarm-sir-img.jpeg', // photo in public/photos shown on the home page
  heroPhoto: '/photos/vm.jpeg', // photo in public/photos shown on the home page
  email: 'vikramkumar.dei@gmail.com',
  phone: '+91 8882066604',
  linkedin: 'https://www.linkedin.com/in/your-linkedin-id', // TODO: put your real LinkedIn URL
  instagram: 'https://www.instagram.com/your-instagram-id', // TODO: put your real Instagram URL
};

// Gallery: photos 1..48 then the closing video.
export const photoCount = 48;
export const gallery = [
  ...Array.from({ length: photoCount }, (_, i) => ({ type: 'image', src: `/images/${i + 1}.jpeg`, alt: `Memory ${i + 1}` })),
  { type: 'video', src: '/videos/last-video.mp4', alt: 'Closing video' },
];
