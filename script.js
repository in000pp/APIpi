const usercard = document.getElementById("user-card");

async function fetchUserData() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const users = await response.json();
    const topSixUsers = users.slice(0, 6);
    topSixUsers.forEach(displayUserData);
  } catch (error) {
    console.error("Error fetching user data:", error);
    usercard.innerHTML = `<p class="error">Maaf, Data gagal dimuat.</p>`;
  }
}
function displayUserData(DisplayUserData) {   const userInfo = ` 
        <div class="user-card">
        <h2>${DisplayUserData.name}</h2>
        <p><strong>Email:</strong> ${DisplayUserData.email}</p>
        <p><strong>Company:</strong> ${DisplayUserData.company.name}</p>
  `;
  usercard.innerHTML += userInfo;
}

fetchUserData();