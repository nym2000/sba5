//Store all posts
var posts = [];

//Track if new post or editing an existing
var editingId = null;

//Generate unique post ID using timestamp + random number
function generateId() {
    return Date.now().toString() + Math.floor(Math.random() * 1000).toString();
}

function savePosts() {
    localStorage.setItem("posts", JSON.stringify(posts));
}

//Fetch previously saved posts
function loadPosts() {
    var stored = localStorage.getItem("posts");

    //Parse stored values into an array
    if (stored) {
        posts = JSON.parse(stored);
    }

    //Display
    renderPosts();
}

//Render post after adding, editing, deleting, etc.
function renderPosts() {
    var container = document.getElementById("posts-container");

    //Clear HTML
    container.innerHTML = "";

    //Message to show if empty
    if (posts.length === 0) {
        container.innerHTML = "<p>No posts yet. Create your first one above!</p>";
        return;
    }

    //Loop through each post
    for (var i = 0; i < posts.length; i++) {
        var post = posts[i];
        //Create the post's card container
        var card = document.createElement("div");
        card.className = "post-card";
        var title = document.createElement("h3");
        title.textContent = post.title;
        var content = document.createElement("p");
        content.textContent = post.content;

        // Edit button — stores the post's unique ID in a data attribute
        var editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "edit-btn";
        editBtn.setAttribute("data-id", post.id);
        editBtn.onclick = function () {
            // "this" refers to the button that was clicked
            handleEditClick(this.getAttribute("data-id"));
        };
        var deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";
        deleteBtn.setAttribute("data-id", post.id);
        deleteBtn.onclick = function () {
            handleDeleteClick(this.getAttribute("data-id"));
        };
        card.appendChild(title);
        card.appendChild(content);
        card.appendChild(document.createElement("br"));
        card.appendChild(editBtn);
        card.appendChild(deleteBtn);
        container.appendChild(card);
    }
}

//Form validation
function validateForm(title, content) {
    var isValid = true;
    document.getElementById("title-error").textContent = "";
    document.getElementById("content-error").textContent = "";
    if (title.trim() === "") {
        document.getElementById("title-error").textContent = "Title is required.";
        isValid = false;
    }
    if (content.trim() === "") {
        document.getElementById("content-error").textContent = "Content is required.";
        isValid = false;
    }

    return isValid;
}

//Add or edit post 
function handleFormSubmit() {
    var titleInput = document.getElementById("post-title");
    var contentInput = document.getElementById("post-content");

    var titleValue = titleInput.value;
    var contentValue = contentInput.value;

    if (!validateForm(titleValue, contentValue)) {
        return;
    }

    if (editingId === null) {
        var newPost = {
            id: generateId(),
            title: titleValue.trim(),
            content: contentValue.trim(),
            timestamp: new Date().toLocaleString()
        };

        posts.push(newPost);

    } else {
        //Update existing post
        for (var i = 0; i < posts.length; i++) {
            if (posts[i].id === editingId) {
                posts[i].title = titleValue.trim();
                posts[i].content = contentValue.trim();
                break;
            }
        }

        // Reset edit mode
        editingId = null;
        document.getElementById("form-heading").textContent = "Create New Post";
        document.getElementById("submit-btn").textContent = "Add";
        document.getElementById("cancel-btn").style.display = "none";
    }
    savePosts();
    renderPosts();
    titleInput.value = "";
    contentInput.value = "";
}

//Go to edit mode (actual submissio happens in handleFormSubmit())
function handleEditClick(id) {
    var postToEdit = null;
    for (var i = 0; i < posts.length; i++) {
        if (posts[i].id === id) {
            postToEdit = posts[i];
            break;
        }
    }

    // If no match found (shouldn't happen), do nothing
    if (!postToEdit) return;

    document.getElementById("post-title").value = postToEdit.title;
    document.getElementById("post-content").value = postToEdit.content;
    editingId = id;
    document.getElementById("form-heading").textContent = "Edit";
    document.getElementById("submit-btn").textContent = "Update";
    document.getElementById("cancel-btn").style.display = "inline";
}

//Cancel - reset form, errors, headings
function cancelEdit() {
    editingId = null;
    document.getElementById("post-title").value = "";
    document.getElementById("post-content").value = "";
    document.getElementById("title-error").textContent = "";
    document.getElementById("content-error").textContent = "";
    document.getElementById("form-heading").textContent = "Create";
    document.getElementById("submit-btn").textContent = "Add";
    document.getElementById("cancel-btn").style.display = "none";
}

//Delete post - remove post using ID, update posts/localStorage, re-render list
function handleDeleteClick(id) {
    var confirmed = confirm("Are you sure you want to delete this post?");
    if (!confirmed) return;
    var updatedPosts = [];
    for (var i = 0; i < posts.length; i++) {
        if (posts[i].id !== id) {
            updatedPosts.push(posts[i]);
        }
    }
    posts = updatedPosts;
    savePosts();
    renderPosts();
}

loadPosts();