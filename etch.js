



function createDivs(num) {

     let container = document.querySelector("#container")
            
        container.style.display = "flex"
        container.style.flexWrap = "wrap"
        container.style.justifyContent = "center"
        container.style.gap = "1px"
        container.style.width = "400px"

    console.log(num)
    for (i = 0; i < num; i++) {

    let newRow = document.createElement("div")
        newRow.className = "row"
        newRow.style.gap = "1px"
        newRow.style.display = "flex"

            for (j = 0; j < num; j++) {

            let newDiv = document.createElement("div")

            newDiv.style.backgroundColor = "lightgray"
            newDiv.style.height = "25px"
            newDiv.style.width = "25px"
            newDiv.className = "box"


                newRow.appendChild(newDiv)
            }
            
        container.appendChild(newRow)
    }


}



createDivs(16)

    let boxes = document.querySelectorAll(".box")
    
    boxes.forEach(box => {
        box.addEventListener("mouseenter", (e) => {
            e.target.style.backgroundColor = "red"
        });
    });
    

    