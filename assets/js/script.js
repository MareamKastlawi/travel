let  mobilenavicon = document.getElementById("mobile-nav-icon");
let asidemenu = document.getElementById("aside");
mobilenavicon.addEventListener("click", ()=>{
    if (asidemenu.style.right == 0 ){
        asidemenu.style.right = "-250px"; 

    }
    else {
        asidemenu.style.right= "0";
    }
});








const swiper = new Swiper('.swiper', {
  // Optional parameters
  direction: 'horizontal',
  loop: true,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  // And if we need scrollbar
  scrollbar: {
    el: '.swiper-scrollbar',
  },


//   breakpoints : {
//         768: {
//             slidesPerView: 4,
//             spaceBetween: 15,
//         }
//       }
});
