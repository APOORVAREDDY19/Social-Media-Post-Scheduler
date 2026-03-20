
const postText = document.getElementById("postText");
const postTime = document.getElementById("postTime");
const scheduleBtn = document.getElementById("scheduleBtn");
const postList = document.getElementById("postList");


let posts = [];

scheduleBtn.addEventListener("click", () => {
  const text = postText.value.trim();
  const time = postTime.value;

  if (!text || !time) {
    alert("Please fill all fields");
    return;
  }

  const post = {
    text: text,
    time: new Date(time),
    posted: false
  };

  posts.push(post);

  displayPosts();

  
  postText.value = "";
  postTime.value = "";
});


function displayPosts() {
  postList.innerHTML = "";

  posts.forEach((post, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <b>${post.text}</b>
      <small> ${post.time.toLocaleString()}</small>
      <span style="color:${post.posted ? 'green' : 'orange'}">
        ${post.posted ? " Posted" : " Waiting"}
      </span>
      <button onclick="deletePost(${index})">Delete</button>
    `;

    postList.appendChild(li);
  });
}


function deletePost(index) {
  posts.splice(index, 1);
  displayPosts();
}


setInterval(() => {
  const now = new Date();

  posts.forEach(post => {
    if (!post.posted && now >= post.time) {
      post.posted = true;
    }
  });

  displayPosts();
}, 1000);