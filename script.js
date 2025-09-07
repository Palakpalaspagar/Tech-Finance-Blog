// Dark Mode Toggle
const toggleBtn = document.getElementById("dark-toggle");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  toggleBtn.textContent = document.body.classList.contains("dark") ? "☀️ Light Mode" : "🌙 Dark Mode";
});

// Simple Search
const searchInput = document.getElementById("searchInput");
if(searchInput){
  searchInput.addEventListener("keyup", function(){
    let filter = searchInput.value.toLowerCase();
    let posts = document.getElementsByClassName("blog-post");
    for(let i=0;i<posts.length;i++){
      let txt = posts[i].innerText.toLowerCase();
      posts[i].style.display = txt.includes(filter) ? "" : "none";
    }
  });
}
