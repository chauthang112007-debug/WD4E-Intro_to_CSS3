// Mouse over or keyboard focus: show the image in the big box
function upDate(previewPic) {
  console.log("upDate event triggered");
  console.log("alt: " + previewPic.alt);
  console.log("src: " + previewPic.src);

  document.getElementById("image").innerHTML = previewPic.alt;
  document.getElementById("image").style.backgroundImage = "url('" + previewPic.src + "')";
}

// Mouse leaves or focus leaves: restore the original box
function unDo() {
  console.log("unDo event triggered");

  document.getElementById("image").style.backgroundImage = "url('')";
  document.getElementById("image").innerHTML = "Hover over an image below to display here.";
}

// Runs when the page loads (body onload): make every image reachable with the Tab key
function addTabFocus() {
  console.log("addTabFocus event triggered: page loaded");

  var images = document.getElementsByClassName("preview");
  for (var i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");
  }
}
