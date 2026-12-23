// Christmas logo: shows the animated logo until 1 January 2027, then the normal logo comes back by itself.
// To remove it earlier: take the christmas-logo.js line out of the pages. logo.png is never changed.
(function () {
  if (new Date() >= new Date(2027, 0, 2)) return; // from 2 January 2027 (month 0 is January)

  var still = "assets/images/christmas-logo.png";
  var phoneStill = "assets/images/christmas-logo-phone.png";
  var link = document.querySelector(".header-logo a");
  var css = document.createElement("style");
  css.textContent =
    ".header-logo a{display:block;height:100%}" +
    ".header-logo a>img,.header-logo a>video{display:block;width:100%;height:100%;object-fit:contain}" +
    ".mobile-logo img{content:url(" + phoneStill + ")}";
  document.head.appendChild(css);
  if (!link) return;

  // Phones and tablets, and visitors who turned animations off, get the still picture.
  var image = link.querySelector("img");
  image.src = still;
  if (!matchMedia("(min-width: 992px)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // Plays once and stops on its last picture, the logo with the hat.
  var video = document.createElement("video");
  video.muted = true;
  video.playsInline = true;
  video.poster = still;
  video.setAttribute("aria-label", "Galsoft Tech");
  video.onerror = function () { video.replaceWith(image); };
  video.src = "assets/images/christmas-logo.mp4";
  image.replaceWith(video);
  var playing = video.play();
  if (playing) playing.catch(function () { if (video.isConnected) video.replaceWith(image); });
})();
