// Update these values and the matching link URLs in index.html for each profile.
const profile = {
  name: "Saywow",
  bio: "\nكل ما يخصني هنا",
  pageTitle: "Saywow | Welcome to my page",
};

const nameElement = document.querySelector("#profile-name");
const bioElement = document.querySelector("#profile-bio");
const toastElement = document.querySelector("#toast");
const shareButton = document.querySelector("#share-button");
const themeToggle = document.querySelector("#theme-toggle");

nameElement.textContent = profile.name;
bioElement.textContent = profile.bio;
document.title = profile.pageTitle;

let toastTimeout;

function showToast(message) {
  toastElement.textContent = message;
  toastElement.classList.add("visible");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => {
    toastElement.classList.remove("visible");
  }, 2400);
}

async function copyPageLink() {
  const pageUrl = window.location.href;

  try {
    if (navigator.share) {
      await navigator.share({ title: document.title, url: pageUrl });
      return;
    }

    await navigator.clipboard.writeText(pageUrl);
    showToast("تم نسخ رابط الصفحة");
  } catch (error) {
    if (error.name === "AbortError") {
      return;
    }

    showToast("تعذرت المشاركة، انسخ رابط الصفحة من المتصفح");
  }
}

shareButton.addEventListener("click", copyPageLink);

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  const isLight = document.body.classList.contains("light-theme");
  themeToggle.setAttribute("aria-label", isLight ? "تفعيل المظهر الداكن" : "تفعيل المظهر الفاتح");
  document.querySelector('meta[name="theme-color"]').content = isLight ? "#f2eff8" : "#11131b";
});
