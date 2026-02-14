// Selecting the html element using DOM methods and deal with them as Js variables 
const submit = document.getElementById('button');
let width = 1;
let height = 1;
let color = document.getElementById('colorPicker');
let table = document.getElementById("pixelCanvas");
let cellSize = document.getElementById('cellSize');
let isMouseDown = false;
let button = "";
function setEnvironment(){
    table.style.backgroundColor = "transparent";
    table.innerHTML = " ";
    let firstInput = document.getElementById('inputHeight');
    let secondInput = document.getElementById('inputWidth');
    let thirdInput = document.getElementById('colorPicker');
    // take user inputs
    width = Number(secondInput.value);
    height = Number(firstInput.value);
    makeGrid(width, height); //calling the grid maker
}
function makeGrid(width, height) {
    //creating the table cells 
    for(let i = 1; i <= height; i++){
        let row = document.createElement('tr');
        for(let j = 1; j <= width; j++){
            let column = document.createElement('td');
            row.appendChild(column);
            column.style.width = cellSize.value + "px";
        }
        row.style.height = cellSize.value + "px";
      table.appendChild(row);
    }
}
function paint (event){
    event.preventDefault(); // this would block the browser's behavior when the mouse is down which is text selection.
    isMouseDown =true; // the mouse is down now
    if(event.target.tagName === "TD"){
        if(event.button === 0){
            button = true; //left button is down
            event.target.style.backgroundColor = color.value;
        } else {
            button = false; // right button is down
            event.target.style.backgroundColor = '' ;
        }   
    }        
}
function subPaint(evt){
    if(isMouseDown && evt.target.tagName === "TD"){
        if(button){
            evt.target.style.backgroundColor = color.value;
        }else{
        evt.target.style.backgroundColor = '';
        } 
    } 
}
function stopPaint(){
    isMouseDown = false;
}

function prevent(evt){
    /* 
    this function would be executed when a 'contextmenu' event occurrs on the table element and it will block the browser's default behavior to prevent
     the menu from appearing to be able to implement the erasing functionality when a the right button of the mouse is down
     */
    evt.preventDefault();
    evt.target.style.backgroundColor = '';
}
// when the user put the inputs and click submit button, the environment will be created 
submit.addEventListener('click',setEnvironment);

// when mousedown event occurrs on table function, paint will set isMouseDown to true and check if the target is a cell then check wich button is down and act.
table.addEventListener('mousedown', paint);

// when mouseover event occurrs on table function, subPaint will check if the mouse still down and which button is down then act based on it.
table.addEventListener('mouseover', subPaint);

// the mouseup event will cause the execution of stopPaint callback function which set the isMouseDown variable to false
document.addEventListener('mouseup', stopPaint);

// the when the contextmenu event happens, the prevent function will prevent the default behavior of the browser 
table.addEventListener('contextmenu', prevent);