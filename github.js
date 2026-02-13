const username = "beawarevaibhav"; // yaha apna username daal dena

// Profile Data Fetch
fetch(`https://api.github.com/users/${username}`)
  .then(response => response.json())
  .then(data => {
    document.getElementById("profile").innerHTML = `
      <img src="${data.avatar_url}" width="150">
      <h3>${data.name}</h3>
      <p>Followers: ${data.followers}</p>
      <p>Following: ${data.following}</p>
      <p>Public Repos: ${data.public_repos}</p>
    `;
  })
  .catch(error => console.log(error));


// Repo Data Fetch
fetch(`https://api.github.com/users/${username}/repos`)
  .then(response => response.json())
  .then(repos => {
    const repoList = document.getElementById("repos");

    repos.forEach(repo => {
      const li = document.createElement("li");
      li.innerHTML = `<a href="${repo.html_url}" target="_blank">${repo.name}</a>`;
      repoList.appendChild(li);
    });
  })
  .catch(error => console.log(error));
