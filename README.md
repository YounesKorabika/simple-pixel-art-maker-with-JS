# simple-pixel-art-maker-with-JS
--> a simple page to practice JavaScript in order to remember how to code, After a long absence.
I focused on JavaScript only, the css styles is AI generated without touching the functionalities I made (the goal is to refresh my JS memory)
----------
started making it in : 12/02/2026 at 3:36 PM
----------

{  Algorithm and how i thought  }: 
1) making permanent event listeners, because the addEventListener() method is always listening, the event listeners that i will use: 
    - 'click' (on submit button): with "makeGrid()" as callback function to create the rows and columns, append columns to each created row, then append the rows to the table element, the size of the table is determined by the input values in width and height fields.
    - 'mousedown'(on table): then i'll handle it in the targeted element (the exact cell where the mousedown happened) through (.target) of the event property.
    - 'mouseup'(on document): handling it by knowing that the mouse is no longer pressed
    - 'mouseover'(on table): i'll handle it by coloring the background in the targeted element while the mouse still down and the target is a cell ("td" element).
    - 'contextmenu'(on table): to prevent the menu from appearing when the right button of the mouse is down, and use it for erase functionality 
2) the first event to respond to it after creating the table, is the 'mousedown' event, and the attached event listener should be on the table element and not on every cell (avoid creating too many events), then i should control it to be handled when it occurs on the table cells by using the concept of "event delegation" through the target property of the event object.
3) when 'mousedown' event occurs i should catch the information of "the mouse still being pressed" by the variable isMouseDown and set it's value to "true" as long as there is no 'mouseup' event on the page, if a 'mouseup' event occurred then i will set isMouseDown to false, on the other hand, we have event listeners already defined and waiting for the event to be delivered on the element that they were defined on , the 'mouseover' event would be heard when the mouse is hovered on the table element (attached to table element again to avoid creating an event listener to every cell), but coloring the background of the targeted element would be only to the cells (event.target.tagName === "TD" ) and only if isMouseDown is true, this would implies the coloring to be only when the mouse is down and hoverd on table cells.
4) for the erase functionality i will use the button property of the 'mousedown' event to know which button is down , and i should first disable the browser's behavior when a 'contextmenu' event occurred on the table element by attaching an event listener to the table element and set in the second parameter a callback function that will execute the preventDefault() method of the 'contextmenu' event when it occurs.
5) to make the "right button mousedown keeps erasing when it still pressed" i should make a condition to check whether it's the right or the left button of the mouse that is currently pressed, based on that i decide whether to set the background color or delete it. 

-----------
finished it in 13/02/2026 at 5:54 pm
-----------
