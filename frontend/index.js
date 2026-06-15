document.addEventListener('DOMContentLoaded', function() {
    renderGrid()
    startGame()
    stopwatchFunction()
})


let gameID = ""
function startGame() {
    let createGame = {

    }
    fetch('http://localhost:3000/spotTheDifferenceApp/game/post', {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(createGame)})
            .then(response => response.json())
            .then(response => {
                gameID = response.game._id
                localStorage.setItem('gameID', response.game._id);

            })
            .catch(error => {
                console.log('Error:', error);

            });

}


function stopwatchFunction () {
    let stapwatchDisplay = document.getElementById("stopwatch")
    let startTime = performance.now();

    setInterval(() => {
        let elapsed = performance.now() - startTime;
        stapwatchDisplay.innerHTML = `${(elapsed / 1000).toFixed(2) + "s"}`;
        }, 1000);

}



let flowerFound = false;
let houseFound = false;
let sunFound = false;
let cloudFound = false;
let pathFound = false;
let hillFound = false;
let grassFound = false;

function renderGrid () {
    const tileContainer = document.getElementById("tile-container");

    for (let row = 0; row < 10; row++) {
        for (let col = 0; col < 10; col++) {


            const wrapper = document.createElement("div");
            wrapper.className = "dropdown";
            
            const tileDisplay = document.createElement("button");
            tileDisplay.className = "cell btn btn-secondary";
            tileDisplay.id = `${[row, col]}`;
            tileDisplay.type = "button";
            tileDisplay.style.width = "50px";
            tileDisplay.style.height = "50px";
            
            // Bootstrap 5 attribute
            tileDisplay.setAttribute("data-bs-toggle", "dropdown");
            tileDisplay.setAttribute("aria-expanded", `${[row, col]}`);
            
            const dropdownMenu = document.createElement("div");
            dropdownMenu.className = "dropdown-menu";
            dropdownMenu.setAttribute("aria-labelledby", `${[row, col]}`);
            
            const dropdownItem1 = document.createElement("button");
            dropdownItem1.className = "dropdown-item";
            dropdownItem1.type = "button";
            dropdownItem1.textContent = "flower";

            const dropdownItem2 = document.createElement("button");
            dropdownItem2.className = "dropdown-item";
            dropdownItem2.type = "button";
            dropdownItem2.textContent = "house";

            const dropdownItem3 = document.createElement("button");
            dropdownItem3.className = "dropdown-item";
            dropdownItem3.type = "button";
            dropdownItem3.textContent = "sun";

            const dropdownItem4 = document.createElement("button");
            dropdownItem4.className = "dropdown-item";
            dropdownItem4.type = "button";
            dropdownItem4.textContent = "cloud";

            const dropdownItem5 = document.createElement("button");
            dropdownItem5.className = "dropdown-item";
            dropdownItem5.type = "button";
            dropdownItem5.textContent = "path";

            const dropdownItem6 = document.createElement("button");
            dropdownItem6.className = "dropdown-item";
            dropdownItem6.type = "button";
            dropdownItem6.textContent = "hill";

            const dropdownItem7 = document.createElement("button");
            dropdownItem7.className = "dropdown-item";
            dropdownItem7.type = "button";
            dropdownItem7.textContent = "grass";
            
            dropdownMenu.appendChild(dropdownItem1);
            dropdownMenu.appendChild(dropdownItem2);
            dropdownMenu.appendChild(dropdownItem3);
            dropdownMenu.appendChild(dropdownItem4);
            dropdownMenu.appendChild(dropdownItem5);
            dropdownMenu.appendChild(dropdownItem6);
            dropdownMenu.appendChild(dropdownItem7);



            
            // IMPORTANT: structure must be correct
            wrapper.appendChild(tileDisplay);
            wrapper.appendChild(dropdownMenu);
            tileContainer.appendChild(wrapper);
                 
            dropdownItem1.addEventListener("click", function() {
                checkItem("flower", tileDisplay.id)
            })
            dropdownItem2.addEventListener("click", function() {

                checkItem("house", tileDisplay.id)
            })
            dropdownItem3.addEventListener("click", function() {
                checkItem("sun", tileDisplay.id)
            })
            dropdownItem4.addEventListener("click", function() {
                checkItem("cloud", tileDisplay.id)
            })
            dropdownItem5.addEventListener("click", function() {
                checkItem("path", tileDisplay.id)
            })
            dropdownItem6.addEventListener("click", function() {
                checkItem("hill", tileDisplay.id)
            })
            dropdownItem7.addEventListener("click", function() {
                checkItem("grass", tileDisplay.id)
            })



        }
    }
}

function checkItem (item, coordinates) {
    const gameID = localStorage.getItem('gameID');
                let itemObject = {
                    itemName: `${item}`,
                    coordinates: `${coordinates}`
                }
                fetch(`http://localhost:3000/spotTheDifferenceApp/game/put/${gameID}/gameupdateitems`, {
                    method: 'POST',
                    headers: {
                    'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(itemObject)
                })
                .then(response => response.json())
                .then(response => {
                    console.log("response", response)
                    if (response.isFound) {
                        let tileColorChange = document.getElementById(`${coordinates}`)
                        tileColorChange.style.backgroundColor = "green"
                    }
                    isAllItemsFound()
                })
                .catch(error => {
                    console.log("error", error)
                })

}

function isAllItemsFound () {
    const gameID = localStorage.getItem('gameID');
    console.log("gameID", gameID)
    let itemObject = {}
    fetch(`http://localhost:3000/spotTheDifferenceApp/game/put/${gameID}/getitemsfound`, {
        method: 'POST',
        headers: {
        'Content-Type': 'application/json',
        },
        body: JSON.stringify(itemObject)
        }) 
            .then(response => response.json())
            .then(response => {

                console.log("response", response.itemsFound)
                if (response.itemsFound.flower === true && response.itemsFound.house === true && response.itemsFound.sun === true && response.itemsFound.cloud === true && response.itemsFound.path === true && response.itemsFound.hill === true && response.itemsFound.grass === true) {
                    stopGame()
                }
            })
            .catch(error => {
                console.log('Error:', error);

            });
}

function stopGame () {
    const gameID = localStorage.getItem('gameID');
    console.log("gameID", gameID)
    let itemObject = {}
    fetch(`http://localhost:3000/spotTheDifferenceApp/game/put/${gameID}/gameupdateendtime`, {
        method: 'POST',
        headers: {
        'Content-Type': 'application/json',
        },
        body: JSON.stringify(itemObject)
        }) 
            .then(response => response.json())
            .then(response => {
                console.log("response", response.time)
                checkWin (response.time)
            })
            .catch(error => {
                console.log('Error:', error);

            });

}


function checkWin (time) {
        console.log("all found")
        let stapwatchDisplay = document.getElementById("stopwatch")

        let winButton = document.createElement("button")
        winButton.type = "button"
        winButton.className = "btn btn-primary"
        winButton.setAttribute("data-bs-toggle", "modal");
        winButton.setAttribute("data-bs-target", "#exampleModal");
        winButton.style.backgroundColor = "antiquewhite"
        winButton.style.border = "1px solid antiquewhite"
        let winButtonContainer = document.getElementById("win-button")
        winButtonContainer.appendChild(winButton)

        document.getElementById('win-popup').innerHTML = `
        <div class="modal fade" id="exampleModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                <div class="modal-header">
                    <h1 class="modal-title fs-5" id="exampleModalLabel">Your Score</h1>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <form>
                    <br>
                    <label for="winnername" class="form-label">Name:</label>
                    <input class="form-control" id="winnername">
                    <br>
                    <div>Your Time:</div>
                    <div>${time} seconds</div>
                    </form>
                </div>
                <div class="modal-footer">
                    <button id="winSubmit" type="button" class="btn btn-primary">Submit Score</button>
                </div>
                </div>
            </div>
        </div>
        `
        const gameID = localStorage.getItem('gameID');
        winButton.click();
        document.getElementById("winSubmit").addEventListener("click", function(event) {
            event.preventDefault()
            let winnername = document.getElementById("winnername").value
            let nameObject = {
                name: `${winnername}`
            }
            fetch(`http://localhost:3000/spotTheDifferenceApp/game/put/${gameID}/gameupdateusername`, {
                method: 'POST',
                headers: {
                'Content-Type': 'application/json',
                },
                body: JSON.stringify(nameObject)
                }) 
                    .then(response => response.json())
                    .then(response => {
                        console.log(response)
                    })
                    .catch(error => {
                        console.log('Error:', error);
        
                    });
        })
    
}

// backend items and coordinate:

