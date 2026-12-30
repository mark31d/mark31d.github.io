// JS сайта пишешь ты сам. Список фич по этапам:
//
// TODO 1: .reason__toggle — раскрыть/свернуть строку (classList.toggle("reason--open") + aria-expanded, текст кнопки + / −)

const reasonsList = document.querySelector(".reasons");
const toggles = reasonsList.querySelectorAll(".reason__toggle");
const gh_info = document.querySelector("#gh-info");

// TODO 2: #copy-email — скопировать email и показать "Copied ✓" (navigator.clipboard + await)
// TODO 3: .filter + data-tags у .project — фильтр проектов (filter/includes, класс filter--active)
// TODO 4: #gh-repos — твои репозитории с GitHub (fetch + async/await, задача 14)
// TODO 5: #contact-form — проверка полей, статус в #contact-status
// TODO 6: canvas с фигурами из символов, которые разлетаются от мышки (requestAnimationFrame)
// TODO 7: отправка формы в Telegram — через серверную функцию (позже)
async function fetchRepos(username) {
  const response = await fetch(
    `https://api.github.com/users/${username}/repos?per_page=100`,
  );
  if (!response.ok) {
    throw new Error(`GitHub error: ${response.status}`);
  }
  const repos = await response.json();
  return repos;
}

async function showRepos(username) {
try {
    gh_info.textContent = "Loading...";
  const repos = await fetchRepos(username);
  gh_info.textContent = ""
  renderRepos(prepareRepos(repos));
}
catch(err){
gh_info.textContent = "Couldn't load repos: " + err.message
}

}



function prepareRepos(repos) {
  const ownRepos = repos.filter((repo) => !repo.fork);
  const sortedRepo = ownRepos.sort((a, b) => {
    return new Date(b.pushed_at) - new Date(a.pushed_at);
  });
  const slicedRep = sortedRepo.slice(0, 6);
  return slicedRep;
}

const repoList = document.querySelector("#gh-repos");

function renderRepos(repos) {
  repoList.textContent = "";
  repos.forEach((repo) => {
    const { name, html_url, description, language, stargazers_count } = repo;
    const li = document.createElement("li");
    const link = document.createElement("a");
    const p = document.createElement("p");
    const span = document.createElement("span");
    link.textContent = name;
    link.href = html_url;
    link.target = "_blank";
    link.rel = "noopener";

    p.textContent = description || "no description";
   span.textContent = language ? `${language} · ★ ${stargazers_count}` : `★ ${stargazers_count}`;
    li.append(link , p , span);

    repoList.append(li);
  });


}
showRepos("mark31d");

