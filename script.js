let username = document.querySelector("#username");
let form = document.querySelector("#searchForm");
let nameOfUser = document.querySelector("#name");
let avatar = document.querySelector("#avatar");
let followers = document.querySelector("#followers");
let following = document.querySelector("#following");
let submit = document.querySelector("#searchBtn");
let profileLink = document.querySelector("#profileLink");
let bio = document.querySelector("#bio");
let repos = document.querySelector("#repos");
let locationOfUser = document.querySelector("#location");
let company = document.querySelector("#company");
let joinedDate = document.querySelector("#joined");
let profile = document.querySelector("#profile");
let githubBtn = document.querySelector("#githubBtn");
let repoSection = document.querySelector("#repoSection");
let sortRepos = document.querySelector("#sortRepos");
let repoList = document.querySelector("#repoList");

let repoData = [];

form.addEventListener("submit", async function (dets) {
  dets.preventDefault();

  let user = username.value.trim();
  async function getUser() {
    try {
      let response = await fetch(`https://api.github.com/users/${user}`);
      if (!response.ok) {
        throw new Error("User not found!");
      }
      let data = await response.json();
      nameOfUser.textContent = data.name;
      avatar.src = data.avatar_url;
      followers.textContent = data.followers;
      profileLink.textContent = data.login;
      profileLink.href = data.html_url;
      bio.textContent = data.bio;
      repos.textContent = data.public_repos;
      locationOfUser.textContent = data.location;
      company.textContent = data.company;
      joinedDate.textContent = data.created_at;
      following.textContent = data.following;
      githubBtn.href = data.html_url;

      profile.classList.remove("hidden");
    } catch (error) {
      console.log(error);
    }
  }

  async function getRepos() {
    let response = await fetch(`https://api.github.com/users/${user}/repos`);
    if (!response.ok) {
      throw new Error("Repo not found");
    }
    let data = await response.json();

    repoSection.classList.remove("hidden");
    return data;
  }

  repoData = await getRepos();
  await getUser();
  renderRepos(repoData);
});

function renderRepos(data) {
    repoList.innerHTML = "";
    data.forEach((repo) => {
      let div = document.createElement("div");
      div.classList.add("repo-card");
      let h3 = document.createElement("h3");
      let p = document.createElement("p");
      let stars = document.createElement("span");
      let forks = document.createElement("span");
      let lang = document.createElement("span");

      p.textContent = repo.description;
      h3.textContent = repo.name;
      div.append(h3);
      div.append(p);
      repoList.append(div);

      let div2 = document.createElement("div");
      div2.classList.add("repo-meta");
      stars.textContent = `⭐${repo.stargazers_count}`;
      forks.textContent = `🍴${repo.forks_count}`;
      lang.textContent = repo.language;
      div2.append(stars);
      div2.append(forks);
      div2.append(lang);
      div.append(div2);
    });
  }

  renderRepos(repoData);

sortRepos.addEventListener("change", function () {
  let ele = sortRepos.value;
  if (ele === "stars") {
    repoData.sort((a, b) => b.stargazers_count - a.stargazers_count);
  
  } else if (ele === "forks") {
    repoData.sort((a, b) => b.forks_count - a.forks_count);
    

  } else if (ele === "updated") {
    repoData.sort((a,b)=>new Date(b.updated_at) - new Date(a.updated_at));
  
  }
    renderRepos(repoData);
});
