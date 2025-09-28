// document.addEventListener("DOMContentLoaded", function() {
//   const video = document.getElementById("myVideo");
//   const playBtn = document.getElementById("playBtn");

//   function togglePlay() {
//     if (video.paused || video.ended) {
//       video.muted = true;
//       video.play().then(() => playBtn.classList.add("hidden"))
//         .catch(err => console.log("Video cannot play:", err));
//     } else {
//       video.pause();
//       playBtn.classList.remove("hidden");
//     }
//   }

//   video.addEventListener("click", togglePlay);
//   playBtn.addEventListener("click", togglePlay);
//   video.addEventListener("ended", () => playBtn.classList.remove("hidden"));
// });

document.addEventListener("DOMContentLoaded", function() {
  const video = document.getElementById("myVideo");
  const playBtn = document.getElementById("playBtn");
  const videoWrap = document.querySelector(".video-wrap");

  function togglePlay() {
    if (video.paused || video.ended) {
      video.muted = true;
      video.play().then(() => {
        playBtn.classList.add("hidden");
        videoWrap.classList.add("playing"); // remove thumbnail
      }).catch(err => console.log("Video cannot play:", err));
    } else {
      video.pause();
      playBtn.classList.remove("hidden");
      videoWrap.classList.remove("playing"); // show thumbnail again
    }
  }

  video.addEventListener("click", togglePlay);
  playBtn.addEventListener("click", togglePlay);
  video.addEventListener("ended", () => {
    playBtn.classList.remove("hidden");
    videoWrap.classList.remove("playing"); // restore thumbnail
  });
});

 //Testimonial carousel code
document.addEventListener("DOMContentLoaded", () => {
    // Testimonial carousel code

    const wrapper = document.querySelector('.testimonial-wrapper');
    const dots = document.querySelectorAll('.dot');
    const total = document.querySelectorAll('.testimonial-item').length;
    let current = 0;

    function showTestimonial(index) {
        wrapper.style.transform = `translateX(-${index * 100}%)`;
        dots.forEach((d, i) => d.classList.toggle('active', i === index));
    }

    // Dot click event
    dots.forEach((dot, i) => {
        dot.addEventListener('click', () => {
            current = i;
            showTestimonial(current);
        });
    });

    // Auto slide every 5 seconds
    setInterval(() => {
        current = (current + 1) % total;
        showTestimonial(current);
    }, 5000);

    // Initialize
    showTestimonial(current);
});


//contact


const form = document.getElementById('contactForm');
const modal = document.getElementById('successModal');
const closeBtn = document.getElementById('closeModal');

form.addEventListener('submit', function(e) {
  e.preventDefault();
  modal.style.display = 'flex';
  document.body.classList.add('modal-open');
});

closeBtn.addEventListener('click', function() {
  modal.style.display = 'none';
  document.body.classList.remove('modal-open');
  form.reset();
});

window.addEventListener('click', function(e) {
  if (e.target === modal) {
    modal.style.display = 'none';
    document.body.classList.remove('modal-open');
  }
});