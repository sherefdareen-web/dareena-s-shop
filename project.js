const buttons = document.querySelectorAll(".filter-btn");
const menuItems = document.querySelectorAll(".menuItems");

buttons.forEach((button) => {
   button.addEventListener("click", () => {
const category = button.getAttribute("data-category");  
    
    menuItems.forEach((item) => {
        
    if(category === "All" || category === item.getAttribute("data-category")) {
        item.style.display = "flex";
    } else {
     item.style.display = "none";    
    }
     });
  });
});

