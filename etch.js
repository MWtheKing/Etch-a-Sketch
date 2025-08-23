function getGridSize() {
        let answer = parseInt(prompt("Enter the grid size (example: 16 for a 16x16 grid):"));

        if (!answer) {
            return getGridSize();   
            } else if (answer > 100) {
                alert("Max grid size is 100")
                return getGridSize();
            } else {
                return answer
            }
            
    }



function createDivs(size = 16) {

    

     let container = document.querySelector("#container")
     container.innerHTML = "";
     container.style.display = "flex"
     container.style.justifyContent = "center"
     container.style.flexDirection = "column"
     container.style.alignItems = "center"
//  Button
     let newBtn = document.createElement("button")

        newBtn.style.width = "75px"
        newBtn.style.height = "auto"
        newBtn.style.margin = "25px"
        newBtn.textContent = "Grid Size"
        newBtn.className = "size"

     
     container.appendChild(newBtn)

     let btn = document.querySelector(".size")

            btn.addEventListener("click", () => {
                let newSize = getGridSize()
                createDivs(newSize)
            });
//  Container
     let gridContainer = document.createElement("div")
        gridContainer.style.display = "flex"
        gridContainer.style.justifyContent = "center"
        gridContainer.style.flexDirection = "column"
        gridContainer.style.gap = "1px"
        gridContainer.style.width = "400px"
        gridContainer.style.height = "400px"
        gridContainer.style.margin = "25px"
        gridContainer.style.border = "1px solid black";

    console.log(`${size}x${size} grid`)
    
//  Boxes
    for (i = 0; i < size; i++) {

    let newRow = document.createElement("div")
        newRow.className = "row"
        newRow.style.gap = "1px"
        newRow.style.display = "flex"
        newRow.style.flex = "1"
        
        

            for (j = 0; j < size; j++) {

            let newDiv = document.createElement("div")

            newDiv.style.backgroundColor = "lightgray"
            newDiv.style.display = "flex"
            newDiv.className = "box"
            newDiv.style.flex = "1"


                newRow.appendChild(newDiv)
            }
        
        gridContainer.appendChild(newRow)
        container.appendChild(gridContainer)
        container.insertBefore(gridContainer, newBtn)
    }

    let boxes = document.querySelectorAll(".box")
    
    boxes.forEach(box => {
        box.addEventListener("mouseenter", (e) => {
            e.target.style.backgroundColor = "red"
        });
    });
}


createDivs()

    
    

    