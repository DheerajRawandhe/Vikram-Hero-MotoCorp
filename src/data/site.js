// // Edit this file to change footer links and the sign-off.
// export const site = {
//   sender: 'Vikram',
//   signOff: 'Best regards,',
//   company: 'Hero MotoCorp',
//   // heroPhoto: '/photos/vikarm-sir-img.jpeg', // photo in public/photos shown on the home page



//   // heroPhoto: '/photos/vm.jpeg', // photo in public/photos shown on the home page
//   heroPhoto: '/photos/vm-new.jfif', // photo in public/photos shown on the home page
  
//   email: 'vikramkumar.dei@gmail.com',
//   phone: '+91 8882066604',
//   linkedin: 'https://www.linkedin.com/in/your-linkedin-id', // TODO: put your real LinkedIn URL
//   instagram: 'https://www.instagram.com/_vikram_malviya', // TODO: put your real Instagram URL
// };

// // Gallery: photos 1..48 then the closing video.
// export const photoCount = 48;
// export const gallery = [
//   ...Array.from({ length: photoCount }, (_, i) => ({ type: 'image', src: `/images/${i + 1}.jpeg`, alt: `Memory ${i + 1}` })),
//   { type: 'video', src: '/videos/last-video.mp4', alt: 'Closing video' },
// ];


// Edit this file to change footer links, the sign-off and the music.
export const site = {
  sender: 'Vikram',
  signOff: 'Best regards,',
  company: 'Hero MotoCorp',

  // Photo in public/photos shown on the home page
  heroPhoto: '/photos/vm-new.jfif',

  // Background music for the photo slideshow.
  // 1st = your own local file (optional), 2nd = free online copy
  // (Chopin, Nocturne Op. 9 No. 2, public domain). Use music: [] to remove the music button.
  music: [
    '/music/memories.mp3',
    'https://commons.wikimedia.org/wiki/Special:FilePath/Frederic_Chopin_-_Nocturne_Eb_major_Opus_9,_number_2.ogg',
  ],

  email: 'vikramkumar.dei@gmail.com',
  phone: '+91 8882066604',
  linkedin: 'https://www.linkedin.com', // TODO: put your real LinkedIn URL
  instagram: 'https://www.instagram.com/_vikram_malviya',

    // Developer credit shown in the footer
  // developer: { name: 'Code with DR', url: 'https://www.instagram.com/code_with_dr_' },

    // Developer credit shown in the footer (name links to the profile, icon is the contact button)
  // developer: {
  //   name: 'Code with DR',
  //   url: 'https://www.instagram.com/code_with_dr_',
  //   instagram: 'https://www.instagram.com/code_with_dr_',
  // },
};



// Gallery: photos 1..48 then the closing video.
export const photoCount = 48;
export const gallery = [
  ...Array.from({ length: photoCount }, (_, i) => ({ type: 'image', src: `/images/${i + 1}.jpeg`, alt: `Memory ${i + 1}` })),
  { type: 'video', src: '/videos/last-video.mp4', alt: 'Closing video' },
];