const VIDEO_URL = "https://fcngtbi6mzz1.feishu.cn/minutes/obcngq348lb3w1v1lawxwta3?from=from_copylink";

document.querySelectorAll(".video-link").forEach((link) => {
  if (!VIDEO_URL) return;
  link.href = VIDEO_URL;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const href = link.getAttribute("href");
    if (!href || href === "#") return;
    const target = document.querySelector(href);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

document.querySelectorAll(".image-frame img").forEach((image) => {
  image.addEventListener("error", () => {
    image.style.visibility = "hidden";
  });
});
