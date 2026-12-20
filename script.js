
function addMovie() {
    var movieTitle = document.getElementById("inputTitle").value;
    var movieActors = document.getElementById("inputActor").value;
    var movieYear = document.getElementById("inputYear").value;
    if( movieTitle.length === 0){
        alert("Tytul musi byc podany");
    } else if (movieActors.length === 0) {
        alert("Actor musi byc podany");
    } else if (movieYear.length === 0) {
        alert("Year musi byc podany");
    } else {
       appendChild();
    }
    console.log("Add movie title: " + movieTitle + ", movieActors " + movieActors 
        + ", movieYear  " + movieYear);    
}

function appendChild() {   
    console.log("appendChild");
    var li = document.createElement("li");
    var movieTitle = document.getElementById("inputTitle").value;
    var movieActors = document.getElementById("inputActor").value;
    var movieYear = document.getElementById("inputYear").value;
    li.innerHTML = "<input type='checkbox'> " + movieTitle + ", " + movieYear + ", " + movieActors;
    document.getElementById("moviesList").appendChild(li)    
    document.getElementById("inputTitle").value = "";
    movieActors = document.getElementById("inputActor").value = "";
    movieYear = document.getElementById("inputYear").value = "";
}

function deleteMovie() {
    console.log("deleteMovie")
    var checkedBoxes = document.querySelectorAll("input[type='checkbox']:checked");
    for (let i=0; i<checkedBoxes.length; i++){
         document.getElementById("moviesList").removeChild(checkedBoxes[i].parentNode)
    }   
}