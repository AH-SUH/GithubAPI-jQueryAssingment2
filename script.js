$(document).ready(function () {
  let users = [];
  let currentPage = 1;
  const usersPerPage = 9;

  function fetchUsers() {
    $("#messageArea")
      .removeClass("error-message")
      .addClass("loading-message")
      .text("Loading GitHub users...");
    $("#userContainer").empty();
    $("#pagination").empty();

    $.ajax({
      url: "https://api.github.com/users?per_page=30&since=0",
      method: "GET",
      success: function (data) {
        users = data;
        currentPage = 1;
        $("#messageArea").text("");
        displayUsers();
        createPagination();
      },
      error: function () {
        $("#messageArea")
          .removeClass("loading-message")
          .addClass("error-message text-danger")
          .text("Sorry, something went wrong while loading GitHub users.");
      },
    });
  }

  function displayUsers() {
    $("#userContainer").empty();

    const startIndex = (currentPage - 1) * usersPerPage;
    const endIndex = startIndex + usersPerPage;
    const currentUsers = users.slice(startIndex, endIndex);

    $.each(currentUsers, function (index, user) {
      const card = `
        <div class="col">
          <div class="card shadow-sm h-100">
            <img
              src="${user.avatar_url}"
              class="card-img-top"
              alt="${user.login}'s avatar"
            />

            <div class="card-body d-flex flex-column">
              <p class="card-text">
                <strong>Username:</strong> ${user.login}<br />
                <strong>ID:</strong> ${user.id}<br />
                <strong>Type:</strong> ${user.type}
              </p>

              <div class="d-flex justify-content-between align-items-center mt-auto">
                <div class="btn-group">
                  <a href="${user.html_url}" target="_blank" class="btn btn-sm btn-outline-secondary">
                    View
                  </a>
                  <a href="https://github.com/${user.login}?tab=repositories" target="_blank" class="btn btn-sm btn-outline-secondary">
                    Repos
                  </a>
                </div>
                <small class="text-body-secondary">@${user.login}</small>
              </div>
            </div>
          </div>
        </div>
      `;

      $("#userContainer").append(card);
    });
  }

  function createPagination() {
    $("#pagination").empty();

    const totalPages = Math.ceil(users.length / usersPerPage);

    const prevDisabled = currentPage === 1 ? "disabled" : "";
    $("#pagination").append(`
      <li class="page-item ${prevDisabled}">
        <a class="page-link" href="#" id="prevPage">Previous</a>
      </li>
    `);

    for (let i = 1; i <= totalPages; i++) {
      const activeClass = currentPage === i ? "active" : "";
      $("#pagination").append(`
        <li class="page-item ${activeClass}">
          <a class="page-link page-number" href="#" data-page="${i}">${i}</a>
        </li>
      `);
    }

    const nextDisabled = currentPage === totalPages ? "disabled" : "";
    $("#pagination").append(`
      <li class="page-item ${nextDisabled}">
        <a class="page-link" href="#" id="nextPage">Next</a>
      </li>
    `);
  }

  $(document).on("click", "#loadUsersBtn, #reloadBtn", function (e) {
    e.preventDefault();
    fetchUsers();
  });

  $(document).on("click", ".page-number", function (e) {
    e.preventDefault();
    currentPage = parseInt($(this).data("page"));
    displayUsers();
    createPagination();
  });

  $(document).on("click", "#prevPage", function (e) {
    e.preventDefault();
    if (currentPage > 1) {
      currentPage--;
      displayUsers();
      createPagination();
    }
  });

  $(document).on("click", "#nextPage", function (e) {
    e.preventDefault();
    const totalPages = Math.ceil(users.length / usersPerPage);
    if (currentPage < totalPages) {
      currentPage++;
      displayUsers();
      createPagination();
    }
  });
});
