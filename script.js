// STORAGE
let users = JSON.parse(localStorage.getItem("users")) || [];
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// SHOW LOGIN / SIGNUP
function showLogin() {
    signupDiv.style.display = "none";
    loginDiv.style.display = "block";
}

function showSignup() {
    signupDiv.style.display = "block";
    loginDiv.style.display = "none";
}

// SIGNUP
function signup() {
    let name = signupName.value;
    let email = signupEmail.value;
    let password = signupPassword.value;
    let confirmPassword = signupConfirmPassword.value;

    if (!name || !email || !password || !confirmPassword) {
        return alert("Please fill all fields");
    }

    if (password !== confirmPassword) {
        return alert("Passwords do not match");
    }

    let exists = users.find(u => u.email === email);
    if (exists) return alert("User already exists");

    users.push({ name, email, password });
    localStorage.setItem("users", JSON.stringify(users));

    alert("Signup successful");

    signupName.value = "";
    signupEmail.value = "";
    signupPassword.value = "";
    signupConfirmPassword.value = "";

    showLogin();
}

// LOGIN
function login() {
    let email = loginEmail.value;
    let password = loginPassword.value;

    let user = users.find(u => u.email === email && u.password === password);

    if (user) {
        localStorage.setItem("user", email);
        showApp();
    } else {
        alert("Invalid credentials");
    }
}

// LOGOUT
function logout() {
    localStorage.removeItem("user");
    location.reload();
}

// SHOW APP
function showApp() {
    signupDiv.style.display = "none";
    loginDiv.style.display = "none";
    appDiv.style.display = "block";

    let email = localStorage.getItem("user");
    let user = users.find(u => u.email === email);

    document.getElementById("welcome").innerText =
        "Welcome " + (user ? user.name : email);

    displayTasks();
}

// ADD TASK (USER-SPECIFIC ✅)
function addTask() {
    if (!title.value) return alert("Enter title");

    let currentUser = localStorage.getItem("user");

    tasks.push({
        user: currentUser,
        title: title.value,
        desc: desc.value,
        completed: false
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));

    title.value = "";
    desc.value = "";

    displayTasks();
}

// DISPLAY TASKS (FILTERED ✅)
function displayTasks() {
    pending.innerHTML = "";
    completed.innerHTML = "";

    let currentUser = localStorage.getItem("user");

    tasks
        .filter(task => task.user === currentUser)
        .forEach((task, index) => {

            let div = document.createElement("div");
            div.className = task.completed ? "task completed-task" : "task";

            div.innerHTML = `
                <b>${task.title}</b><br>
                ${task.desc}<br>
                <button onclick="toggle(${index})">
                    ${task.completed ? "Mark Pending" : "Mark Done"}
                </button>
                <button onclick="editTask(${index})">Edit</button>
                <button onclick="deleteTask(${index})">Delete</button>
            `;

            if (task.completed) {
                completed.appendChild(div);
            } else {
                pending.appendChild(div);
            }
        });
}

// TOGGLE
function toggle(index) {
    tasks[index].completed = !tasks[index].completed;
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTasks();
}

// DELETE
function deleteTask(index) {
    tasks.splice(index, 1);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTasks();
}

// EDIT
function editTask(index) {
    let newTitle = prompt("Edit title", tasks[index].title);
    let newDesc = prompt("Edit description", tasks[index].desc);

    if (newTitle !== null) tasks[index].title = newTitle;
    if (newDesc !== null) tasks[index].desc = newDesc;

    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTasks();
}

// AUTO LOGIN
if (localStorage.getItem("user")) {
    showApp();
}