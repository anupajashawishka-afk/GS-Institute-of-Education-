(function() {
  var parts = [
    "https://",
    "cdn.jotfor.ms/",
    "agent/embedjs/",
    "01a29dc9c9a870008b5aed04757de2fe1ca4/",
    "embed.js"
  ];
  var script = document.createElement("script");
  script.src = parts.join("");
  script.async = true;
  document.body.appendChild(script);
})();
