// STEP 1 → STEP 2
function goToStep2() {
    let recipe = document.getElementById("recipeName").value;
    let people = document.getElementById("people").value;

    if (!recipe || !people || people <= 0) {
        alert("Please enter valid details");
        return;
    }

    // updateProgress(60);
    showStep(2);
}

// ADD INGREDIENT
function addIngredient() {
    let div = document.getElementById("ingredientsList");

    div.innerHTML += `
        <input type="text" placeholder="Ingredient Name" class="name">
        <input type="number" placeholder="Quantity" class="qty">
        <select class="unit">
            <option>g</option>
            <option>ml</option>
            <option>tbsp</option>
            <option>cups</option>
        </select>
    `;
}

// STEP 2 → STEP 3
function goToStep3() {
    let names = document.querySelectorAll(".name");
    let qtys = document.querySelectorAll(".qty");
    let units = document.querySelectorAll(".unit");

    let resultDiv = document.getElementById("results");
    resultDiv.innerHTML = "";

    for (let i = 0; i < names.length; i++) {
        let name = names[i].value;
        let qty = parseFloat(qtys[i].value);
        let unit = units[i].value;

        if (!name || isNaN(qty)) continue;

        let ideal = 75; // base logic
        let status = "";
        let className = "";
        let suggestion = "";

        if (qty >= 70 && qty <= 80) {
            status = "Perfect ✅";
            className = "ok";
            suggestion = `Correct: ${qty} ${unit}`;
        }
        else if (qty > 80) {
            status = "Too Much ❌";
            className = "high";
            let diff = qty - ideal;
            suggestion = `Reduce ${diff.toFixed(1)} ${unit} → Use ${ideal}`;
        }
        else {
            status = "Too Less ⚠️";
            className = "low";
            let diff = ideal - qty;
            suggestion = `Add ${diff.toFixed(1)} ${unit} → Use ${ideal}`;
        }

        resultDiv.innerHTML += `
            <p class="${className}">
            <strong>${name.toUpperCase()}</strong><br>
            ${status}<br>
            👉 ${suggestion}
            </p>
        `;
    }

    // updateProgress(100);
    showStep(3);
}

// SWITCH STEP
function showStep(step) {
    document.querySelectorAll(".card").forEach(c => c.classList.remove("active"));
    document.getElementById("step" + step).classList.add("active");
}

// PROGRESS BAR
function updateProgress(value) {
    document.getElementById("progressBar").style.width = value + "%";
}

// RESTART
function restart() {
    location.reload();
}