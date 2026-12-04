(function () {
  "use strict";
  function renderServices() {
    var container = document.getElementById("services-list");
    var services = window.HSS_SERVICES;
    if (!container || !Array.isArray(services)) return;
    container.textContent = "";
    services.forEach(function (service) {
      if (!service || !service.name || !service.page || !service.description) return;
      var card = document.createElement("article");
      card.className = "card";
      var icon = document.createElement("div");
      icon.className = "im";
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = service.icon || "🛠️";
      var body = document.createElement("div");
      body.className = "b";
      var title = document.createElement("h2");
      title.textContent = service.name;
      var description = document.createElement("p");
      description.textContent = service.description;
      var links = document.createElement("div");
      links.className = "row";
      var link = document.createElement("a");
      link.className = "btn s";
      link.href = service.page;
      link.textContent = "View service details";
      links.appendChild(link);
      body.appendChild(title);
      body.appendChild(description);
      body.appendChild(links);
      card.appendChild(icon);
      card.appendChild(body);
      container.appendChild(card);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", renderServices);
  else renderServices();
})();
