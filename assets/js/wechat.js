// Show the WeChat QR code in a popup instead of navigating to the image.
// The link comes from the `wechat` entry in _data/socials.yml.
document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll('.social a[title="WeChat"]');
  if (links.length === 0) return;

  const modal = document.createElement("div");
  modal.className = "wechat-modal";
  const image = document.createElement("img");
  image.alt = "WeChat QR";
  modal.appendChild(image);
  document.body.appendChild(modal);

  const close = () => (modal.style.display = "none");
  modal.addEventListener("click", close);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") close();
  });

  links.forEach((link) =>
    link.addEventListener("click", (event) => {
      event.preventDefault();
      image.src = link.href;
      modal.style.display = "block";
    })
  );
});
