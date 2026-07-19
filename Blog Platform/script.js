

function isLoggedIn() {
    return localStorage.getItem("loggedIn") === "true";
}

function checkLogin() {
    if (!isLoggedIn()) {
        alert("Please login first.");
        window.location.href = "login.html";
    }
}

function logout() {
    localStorage.removeItem("loggedIn");
    alert("Logged Out Successfully!");
    window.location.href = "login.html";
}



function getCurrentUser() {
    return JSON.parse(localStorage.getItem("user"));
}



function getPosts() {
    return JSON.parse(localStorage.getItem("posts")) || [];
}

function savePosts(posts) {
    localStorage.setItem("posts", JSON.stringify(posts));
}

// Create Post

function createPost(title, category, content, image) {

    let user = getCurrentUser();

    let posts = getPosts();

    let post = {

        id: Date.now(),

        title: title,

        category: category,

        content: content,

        image: image,

        author: user.name,

        date: new Date().toLocaleDateString(),

        likes: 0,

        comments: []

    };

    posts.push(post);

    savePosts(posts);

}



function displayPosts(containerId) {

    let container = document.getElementById(containerId);

    if (!container) return;

    let posts = getPosts();

    container.innerHTML = "";

    if (posts.length === 0) {

        container.innerHTML =
        "<h4 class='text-center'>No Blog Posts Found.</h4>";

        return;

    }

    posts.slice().reverse().forEach(function(post){

        container.innerHTML += `

<div class="col-lg-4 mb-4">

<div class="card shadow h-100">

<img src="${post.image}" class="card-img-top">

<div class="card-body">

<h4>${post.title}</h4>

<p class="text-muted">

${post.author} | ${post.date}

</p>

<p>

${post.content.substring(0,120)}...

</p>

<a href="blog.html"

class="btn btn-primary">

Read More

</a>

</div>

</div>

</div>

`;

    });

}



function likeLatestPost() {

    let posts = getPosts();

    if(posts.length===0) return;

    posts[posts.length-1].likes++;

    savePosts(posts);

    location.reload();

}



function addComment(commentText){

    if(commentText.trim()==""){

        alert("Enter a comment.");

        return;

    }

    let posts=getPosts();

    let post=posts[posts.length-1];

    let user=getCurrentUser();

    post.comments.push({

        user:user.name,

        text:commentText,

        date:new Date().toLocaleString()

    });

    posts[posts.length-1]=post;

    savePosts(posts);

}

function deleteComment(index){

    let posts=getPosts();

    let post=posts[posts.length-1];

    post.comments.splice(index,1);

    posts[posts.length-1]=post;

    savePosts(posts);

    location.reload();

}



function searchPosts(inputId,containerId){

    let keyword=document.getElementById(inputId).value.toLowerCase();

    let container=document.getElementById(containerId);

    let posts=getPosts();

    container.innerHTML="";

    let filtered=posts.filter(post=>

        post.title.toLowerCase().includes(keyword) ||

        post.category.toLowerCase().includes(keyword)

    );

    if(filtered.length==0){

        container.innerHTML="<h4>No Results Found.</h4>";

        return;

    }

    filtered.forEach(function(post){

        container.innerHTML+=`

<div class="col-lg-4 mb-4">

<div class="card shadow">

<img src="${post.image}" class="card-img-top">

<div class="card-body">

<h4>${post.title}</h4>

<p>${post.content.substring(0,100)}...</p>

<a href="blog.html" class="btn btn-primary">

Read More

</a>

</div>

</div>

</div>

`;

    });

}



function dashboardStats(){

    let posts=getPosts();

    let totalPosts=posts.length;

    let totalLikes=0;

    let totalComments=0;

    posts.forEach(function(post){

        totalLikes+=post.likes;

        totalComments+=post.comments.length;

    });

    let p=document.getElementById("postCount");

    let l=document.getElementById("likeCount");

    let c=document.getElementById("commentCount");

    if(p) p.innerHTML=totalPosts;

    if(l) l.innerHTML=totalLikes;

    if(c) c.innerHTML=totalComments;

}



function profileStats(){

    let user=getCurrentUser();

    if(!user) return;

    let posts=getPosts();

    let myPosts=0;

    let likes=0;

    let comments=0;

    posts.forEach(function(post){

        if(post.author===user.name){

            myPosts++;

            likes+=post.likes;

            comments+=post.comments.length;

        }

    });

    if(document.getElementById("posts"))
        document.getElementById("posts").innerHTML=myPosts;

    if(document.getElementById("likes"))
        document.getElementById("likes").innerHTML=likes;

    if(document.getElementById("comments"))
        document.getElementById("comments").innerHTML=comments;

}




function previewImage(inputId,imageId){

    let input=document.getElementById(inputId);

    let preview=document.getElementById(imageId);

    if(!input || !preview) return;

    input.addEventListener("change",function(){

        let file=this.files[0];

        if(file){

            let reader=new FileReader();

            reader.onload=function(e){

                preview.src=e.target.result;

                preview.style.display="block";

            };

            reader.readAsDataURL(file);

        }

    });

}


document.addEventListener("DOMContentLoaded",function(){

    dashboardStats();

    profileStats();

});