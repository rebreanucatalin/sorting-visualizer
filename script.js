const container = document.getElementById("container");

function generateNewArray() {
    container.innerHTML = ""; 
    for (let i = 0; i < 20; i++) {
        const value = Math.floor(Math.random() * 30) + 15; 
        const bubble = document.createElement("div");
        bubble.classList.add("bar");
        
        bubble.style.width = `${value}px`;
        bubble.style.height = `${value}px`;
        
        bubble.style.fontSize = value < 25 ? "8px" : "10px";
        bubble.innerText = value; 
        container.appendChild(bubble);
    }
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

generateNewArray();

async function bubbleSort() {
    const buttons = document.querySelectorAll("button");
    buttons.forEach(btn => btn.disabled = true);

    let bars = document.querySelectorAll(".bar");

    for (let i = 0; i < bars.length; i++) {
        for (let j = 0; j < bars.length - i - 1; j++) {
            
            bars[j].style.background = "#FF4949"; 
            bars[j + 1].style.background = "#FF4949";

            await sleep(50);

            let val1 = Number(bars[j].innerText);
            let val2 = Number(bars[j + 1].innerText);

            if (val1 > val2) {
                let tempHeight = bars[j].style.height;
                bars[j].style.height = bars[j + 1].style.height;
                bars[j + 1].style.height = tempHeight;

                let tempWidth = bars[j].style.width;
                bars[j].style.width = bars[j + 1].style.width;
                bars[j + 1].style.width = tempWidth;

                let tempText = bars[j].innerText;
                bars[j].innerText = bars[j + 1].innerText;
                bars[j + 1].innerText = tempText;
            }

            bars[j].style.background = ""; 
            bars[j + 1].style.background = "";
        }

        // Marcam bula sortată cu verde
        bars[bars.length - i - 1].style.background = "#13CE66";
    }

    // DEBLOCĂM BUTOANELE la final
    buttons.forEach(btn => btn.disabled = false);
}