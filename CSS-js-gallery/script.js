// Runs when the mouse is over (or keyboard focus is on) an image.
// previewPic is the <img> element that triggered the event.
function upDate(previewPic) {
  // Step 3a and 3b: check that the event fires and inspect the variable
  console.log("upDate event triggered");
  console.log("alt: " + previewPic.alt);
  console.log("src: " + previewPic.src);

  // Step 3c: change the text of the div with id "image"
  document.getElementById("image").innerHTML = previewPic.alt;

  // Step 3e: change the background image of the div with id "image"
  document.getElementById("image").style.backgroundImage = "url('" + previewPic.src + "')";
}

// Runs when the mouse leaves (or focus leaves) an image.
function unDo() {
  console.log("unDo event triggered");

  // Step 4a: put the background image back to the original value
  document.getElementById("image").style.backgroundImage = "url('')";

  // Step 4b: put the text back to the original message
  document.getElementById("image").innerHTML = "Hover over an image below to display here.";
}
