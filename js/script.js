// ---------- mobile menu ----------
var menuBtn = document.getElementById("menuBtn");
var nav = document.getElementById("nav");

menuBtn.onclick = function () {
  nav.classList.toggle("open");
};

// get a value from the url, example: ?id=3
function getParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

// ---------- service card ----------
function makeCard(s) {
  return (
    '<div class="card">' +
    '<span class="tag">' + s.category + "</span>" +
    "<h3>" + s.name + "</h3>" +
    "<p>" + s.description.slice(0, 80) + "...</p>" +
    '<div class="card-bottom">' +
    '<p class="price">' + s.price + "</p>" +
    '<p class="small">By ' + s.provider + "</p>" +
    "</div>" +
    '<a class="btn" href="service-details.html?id=' + s.id + '">View Details</a>' +
    "</div>"
  );
}

// ---------- home page: first 3 services ----------
var featured = document.getElementById("featured");
if (featured) {
  for (var i = 0; i < 3; i++) {
    featured.innerHTML += makeCard(services[i]);
  }
}

// ---------- home page search box ----------
var heroSearch = document.getElementById("heroSearch");
if (heroSearch) {
  heroSearch.onsubmit = function (e) {
    e.preventDefault();
    var text = document.getElementById("heroText").value.trim();
    window.location.href = "services.html?search=" + encodeURIComponent(text);
  };
}

// ---------- categories list (home + categories page) ----------
var catList = document.getElementById("catList");
if (catList) {
  categories.forEach(function (c) {
    var count = services.filter(function (s) {
      return s.category === c;
    }).length;
    catList.innerHTML +=
      '<div class="card"><h3>' + c + "</h3><p>" + count + (count === 1 ? " service" : " services") + '</p>' +
      '<a class="btn" href="services.html?category=' + c + '">Browse</a></div>';
  });
}

// ---------- services page: search + filter ----------
var list = document.getElementById("servicesList");
if (list) {
  var searchBox = document.getElementById("searchBox");
  var catSelect = document.getElementById("catSelect");
  var count = document.getElementById("count");

  categories.forEach(function (c) {
    catSelect.innerHTML += "<option>" + c + "</option>";
  });

  // if we came from the categories page or the home search
  if (getParam("category")) {
    catSelect.value = getParam("category");
  }
  if (getParam("search")) {
    searchBox.value = getParam("search");
  }

  function showServices() {
    var text = searchBox.value.toLowerCase();
    var cat = catSelect.value;
    list.innerHTML = "";
    var found = 0;

    services.forEach(function (s) {
      var matchText =
        s.name.toLowerCase().includes(text) || s.category.toLowerCase().includes(text);
      var matchCat = cat === "all" || s.category === cat;
      if (matchText && matchCat) {
        list.innerHTML += makeCard(s);
        found++;
      }
    });

    count.textContent = found + " service(s) found";
  }

  searchBox.oninput = showServices;
  catSelect.onchange = showServices;
  showServices();
}

// ---------- details page ----------
var details = document.getElementById("details");
if (details) {
  var id = getParam("id");
  var service = services.find(function (s) {
    return s.id == id;
  });

  if (service) {
    details.innerHTML =
      '<div class="details-box">' +
      '<span class="tag">' + service.category + "</span>" +
      "<h1>" + service.name + "</h1>" +
      "<p>" + service.description + "</p>" +
      '<p class="price">Price: ' + service.price + "</p>" +
      '<a class="btn" href="request.html?id=' + service.id + '">Request this service</a>' +
      "</div>" +
      '<div class="contact-box">' +
      "<h3>Contact Information</h3>" +
      '<div class="avatar">' + service.provider.charAt(0) + "</div><br>" +
      "<p><b>" + service.provider + "</b></p>" +
      "<p>Phone: " + service.phone + "</p>" +
      "<p>Email: " + service.email + "</p>" +
      "</div>";
  } else {
    details.innerHTML = "<p>Service not found. <a href='services.html'>Back to services</a></p>";
  }
}

// ---------- request page: fill the service list ----------
var serviceSelect = document.getElementById("serviceSelect");
if (serviceSelect) {
  services.forEach(function (s) {
    serviceSelect.innerHTML += '<option value="' + s.id + '">' + s.name + "</option>";
  });
  if (getParam("id")) {
    serviceSelect.value = getParam("id");
  }
}

// ---------- form validation (all forms with class check-form) ----------
var forms = document.querySelectorAll(".check-form");

forms.forEach(function (form) {
  form.onsubmit = function (e) {
    e.preventDefault();
    var ok = true;

    form.querySelectorAll("[required]").forEach(function (field) {
      var msg = "";
      var value = field.value.trim();

      if (value === "") {
        msg = "This field is required";
      } else if (field.type === "email" && !value.includes("@")) {
        msg = "Enter a valid email";
      } else if (field.name === "phone" && !/^01[0-9]{9}$/.test(value)) {
        msg = "Phone must be 11 digits and start with 01";
      } else if (field.type === "password" && value.length < 6) {
        msg = "Password must be at least 6 characters";
      } else if (field.name === "confirm" && value !== form.elements["password"].value) {
        msg = "Passwords do not match";
      }

      field.parentElement.querySelector(".error").textContent = msg;
      if (msg !== "") {
        ok = false;
      }
    });

    var success = document.getElementById("success");
    if (ok) {
      form.reset();
      success.style.display = "block";
    } else {
      success.style.display = "none";
    }
  };
});
