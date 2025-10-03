let calcScrollValue = () => {
  let scrollProgress = document.getElementById("progress"); 
  let progressValue = document.getElementById("value");

  if (!scrollProgress || !progressValue) {
    console.warn("Element with ID 'progress' or 'value' not found!");
    return;
  }

  let pos = document.documentElement.scrollTop;
  console.log(pos);


  let calcHeight =
    document.documentElement.scrollHeight - document.documentElement.clientHeight;


  let scrollValue = Math.round((pos * 100) / calcHeight);
  if (pos > 100) {
    scrollProgress.style.display = "grid";
  } 
  else {
    scrollProgress.style.display = "none";
  }
  scrollProgress.style.background = `conic-gradient(#000000 ${scrollValue}%, #d7d7d7 ${scrollValue}%)`;

  scrollProgress.addEventListener("click", () => {
    document.documentElement.scrollTop = 0;
  });
  
};
window.onscroll = calcScrollValue;
window.onload = calcScrollValue;
