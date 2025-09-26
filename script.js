document.addEventListener("DOMContentLoaded", () => {
  const poopBtn = document.querySelector("#buy-poop");
  const bighatBtn = document.querySelector("#buy-bighat");
  const header = document.querySelector("header");
  const footer = document.querySelector("footer");
  const strips = document.querySelectorAll(".side-strip");

  // Buy buttons alerts
  poopBtn.addEventListener("click", () => {
    alert("🛑 Nice try! To buy this, you must first defeat Raindrop in a 1v1 PvP duel in Minecraft.");
  });

  bighatBtn.addEventListener("click", () => {
    alert("🛑 Nice try! To buy this, you must first defeat Raindrop in a 1v1 PvP duel in Minecraft.");
  });

  // Function to update strips' position and height dynamically
  function updateStrips() {
    const headerRect = header.getBoundingClientRect();
    const footerRect = footer.getBoundingClientRect();
    const scrollTop = window.scrollY || window.pageYOffset;

    const top = headerRect.bottom + scrollTop; // header bottom relative to document
    const height = footerRect.top + scrollTop - top; // from header bottom to footer top

    strips.forEach(strip => {
      strip.style.top = top + "px";
      strip.style.height = height + "px";
    });
  }

  // Initial update
  updateStrips();

  // Update on window resize and scroll
  window.addEventListener("resize", updateStrips);
  window.addEventListener("scroll", updateStrips);
});
