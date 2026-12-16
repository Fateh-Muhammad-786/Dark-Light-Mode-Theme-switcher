const btn = document.querySelector("#themeBtn");
btn.addEventListener("click",()=>{
    document.body.classList.toggle("dark");
    btn.textContent = document.body.classList.contains("dark")
    ? "Light Mode on Karein" : "Dark Mode on Karein"
});