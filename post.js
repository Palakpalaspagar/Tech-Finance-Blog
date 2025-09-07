// post.js

// Dummy blog post data
const posts = {
  tech1: {
    title: "Top Gadgets in 2025 You Must Try",
    subtitle: "Tech innovations shaping the future",
    image: "https://source.unsplash.com/800x400/?gadgets",
    heading: "The Gadgets That Will Blow Your Mind 🚀",
    content: "In 2025, we are seeing gadgets that redefine convenience. From foldable screens to AI-powered assistants, the tech world is evolving rapidly..."
  },
  tech2: {
    title: "Why Python Still Rules in 2025",
    subtitle: "Programming language trends",
    image: "https://source.unsplash.com/800x400/?coding",
    heading: "Python is Still King 🐍",
    content: "Python remains the most widely used language in 2025. It powers AI, machine learning, web development, and automation like no other..."
  },
  ai1: {
    title: "AI Tools Every Entrepreneur Should Use",
    subtitle: "Boost productivity with AI",
    image: "https://source.unsplash.com/800x400/?artificial-intelligence",
    heading: "AI That Works For You 🤖",
    content: "Entrepreneurs are leveraging AI tools to automate repetitive tasks, generate content, and analyze markets with precision..."
  },
  ai2: {
    title: "How AI Automation Saves 10+ Hours a Week",
    subtitle: "Smarter workflows",
    image: "https://source.unsplash.com/800x400/?automation",
    heading: "Work Less, Achieve More ⚡",
    content: "Automation powered by AI is saving businesses hours of manual work every week, freeing up time for innovation and growth..."
  },
  finance1: {
    title: "Beginner’s Guide to Stock Market Investing",
    subtitle: "Safe ways to grow wealth",
    image: "https://source.unsplash.com/800x400/?investment",
    heading: "Investing Made Simple 📈",
    content: "The stock market can feel intimidating, but with the right strategy, anyone can start investing and grow their wealth gradually..."
  },
  finance2: {
    title: "5 Ways to Build Passive Income in 2025",
    subtitle: "Earn while you sleep",
    image: "https://source.unsplash.com/800x400/?money",
    heading: "Passive Income Ideas 💵",
    content: "From affiliate marketing to real estate investments, passive income streams are more accessible than ever in 2025..."
  }
};

// Get post ID from URL
const params = new URLSearchParams(window.location.search);
const postId = params.get("id");

if (postId && posts[postId]) {
  const post = posts[postId];
  document.title = post.title + " - Tech & Finance Blog";
  document.getElementById("post-title").textContent = post.title;
  document.getElementById("post-subtitle").textContent = post.subtitle;
  document.getElementById("post-image").src = post.image;
  document.getElementById("post-heading").textContent = post.heading;
  document.getElementById("post-content").textContent = post.content;
} else {
  document.getElementById("post-title").textContent = "Post Not Found";
  document.getElementById("post-content").textContent = "Sorry, the article you are looking for does not exist.";
}

// Simple comment system (local only)
const commentInput = document.getElementById("comment-input");
const commentList = document.getElementById("comment-list");
const addCommentBtn = document.getElementById("add-comment");

addCommentBtn.addEventListener("click", () => {
  const comment = commentInput.value.trim();
  if (comment) {
    const p = document.createElement("p");
    p.textContent = "💬 " + comment;
    commentList.appendChild(p);
    commentInput.value = "";
  }
});
