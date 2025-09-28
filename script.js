let first = document.getElementById("first");
let lists = document.getElementsByClassName("lists");
let second = document.getElementById("second");

for (list of lists){
  list.addEventListener("dragstart", function(e){
    let selected = e.target;
    second.addEventListener("dragover", function(e){
    e.preventDefault();
    });
    second.addEventListener("drop", function(e){
        second.appendChild(selected);
        selected = null;
    });
    first.addEventListener("dragover", function(e){
        e.preventDefault();
        });
        first.addEventListener("drop", function(){
            first.appendChild(selected);
            selected = null;
        });

  });    
};