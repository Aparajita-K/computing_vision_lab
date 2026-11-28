/* Shared header, navigation and footer for every page.
   To add or rename a menu item, edit the NAV list below — every page updates. */
(function () {
  var NAV = [
    ["index.html", "Home"],
    ["research.html", "Research"],
    ["team.html", "Team"],
    ["publications.html", "Publications"],
    ["projects.html", "Projects"],
    ["teaching.html", "Teaching"],
    ["talks.html", "Talks"],
    ["news.html", "News"],
    ["join.html", "Join Us"]
  ];

  var here = location.pathname.split("/").pop() || "index.html";
  if (here === "pi.html") here = "team.html";

  var navItems = NAV.map(function (n) {
    var cur = n[0] === here ? ' aria-current="page"' : "";
    return '<li><a href="' + n[0] + '"' + cur + ">" + n[1] + "</a></li>";
  }).join("");

  var header =
    '<a class="skip" href="#main">Skip to content</a>' +
    '<div class="idbar"><div class="wrap">' +
      '<a class="inst" href="https://www.iitbhu.ac.in/">Indian Institute of Technology (BHU) Varanasi</a>' +
      '<a class="dept" href="https://www.iitbhu.ac.in/dept/cse">Department of Computer Science and Engineering</a>' +
    "</div></div>" +
    '<header class="masthead"><div class="wrap">' +
      '<img src="images/iitbhu-logo.png" alt="IIT (BHU) Varanasi logo" width="64" height="64">' +
      '<a class="brand" href="index.html"><span class="name">Computing &amp; Vision Lab</span>' +
      '<span class="sub">Machine learning for vision, Earth observation and healthcare · CSE, IIT (BHU) Varanasi</span></a>' +
    "</div></header>" +
    '<nav class="nav" aria-label="Main"><div class="wrap">' +
      '<button class="menu-btn" aria-expanded="false" aria-controls="menu">Menu</button>' +
      '<ul id="menu">' + navItems + "</ul>" +
    "</div></nav>";

  var year = new Date().getFullYear();
  var footer =
    '<footer class="footer"><div class="wrap">' +
      "<div>" +
        '<span class="lab">Computing &amp; Vision Lab</span>' +
        "<p>Department of Computer Science and Engineering<br>Indian Institute of Technology (BHU) Varanasi<br>Varanasi, Uttar Pradesh 221005, India</p>" +
      "</div>" +
      "<div><h4>Explore</h4><ul>" +
        '<li><a href="research.html">Research</a></li>' +
        '<li><a href="publications.html">Publications</a></li>' +
        '<li><a href="team.html">Team</a></li>' +
        '<li><a href="join.html">Join the lab</a></li>' +
      "</ul></div>" +
      "<div><h4>Contact</h4><ul>" +
        '<li><a href="mailto:aparajita.cse@iitbhu.ac.in">aparajita.cse@iitbhu.ac.in</a></li>' +
        '<li><a href="https://scholar.google.com/citations?user=2c-EW9oAAAAJ">Google Scholar</a></li>' +
        '<li><a href="https://orcid.org/0000-0003-0415-9070">ORCID</a></li>' +
        '<li><a href="https://github.com/Aparajita-K">GitHub</a></li>' +
        '<li><a href="files/CV_AKhan.pdf">CV of Dr. Aparajita Khan (PDF)</a></li>' +
      "</ul></div>" +
    "</div></footer>" +
    '<div class="footer-base"><div class="wrap">' +
      "<span>&copy; " + year + " Computing &amp; Vision Lab, IIT (BHU) Varanasi</span>" +
      '<a href="#top">Back to top &uarr;</a>' +
    "</div></div>";

  var h = document.getElementById("site-header");
  var f = document.getElementById("site-footer");
  if (h) h.outerHTML = header;
  if (f) f.outerHTML = footer;

  // Mobile menu
  var btn = document.querySelector(".menu-btn");
  var menu = document.getElementById("menu");
  if (btn && menu) {
    btn.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Publication filters (publications.html)
  var filters = document.querySelectorAll(".pub-filters button");
  if (filters.length) {
    filters.forEach(function (b) {
      b.addEventListener("click", function () {
        var t = b.getAttribute("data-filter");
        filters.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        document.querySelectorAll("[data-type]").forEach(function (el) {
          var show = t === "all" || el.getAttribute("data-type").split(" ").indexOf(t) > -1;
          el.hidden = !show;
        });
        document.querySelectorAll(".pub-year").forEach(function (y) {
          var n = y.nextElementSibling, any = false;
          while (n && !n.classList.contains("pub-year")) { if (!n.hidden) any = true; n = n.nextElementSibling; }
          y.hidden = !any;
        });
      });
    });
  }
})();
