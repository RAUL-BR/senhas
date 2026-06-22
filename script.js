const passwordInput = document.getElementById("password");
const generateBtn = document.getElementById("generate");

const plusBtn = document.getElementById("plus");
const minusBtn = document.getElementById("minus");
const lengthValue = document.getElementById("lengthValue");

const uppercase = document.getElementById("uppercase");
const lowercase = document.getElementById("lowercase");
const numbers = document.getElementById("numbers");
const symbols = document.getElementById("symbols");

const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");
const crackTime = document.getElementById("crackTime");

let passwordLength = 12;

plusBtn.addEventListener("click", () => {
    if(passwordLength < 64){
        passwordLength++;
        lengthValue.textContent = passwordLength;
        generatePassword();
    }
});

minusBtn.addEventListener("click", () => {
    if(passwordLength > 4){
        passwordLength--;
        lengthValue.textContent = passwordLength;
        generatePassword();
    }
});

generateBtn.addEventListener("click", generatePassword);

function generatePassword(){

    let chars = "";

    if(uppercase.checked)
        chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    if(lowercase.checked)
        chars += "abcdefghijklmnopqrstuvwxyz";

    if(numbers.checked)
        chars += "0123456789";

    if(symbols.checked)
        chars += "!@#$%^&*()_+-=[]{}|;:,.<>?";

    if(chars === ""){
        alert("Selecione pelo menos uma opção.");
        return;
    }

    let password = "";

    for(let i=0; i<passwordLength; i++){
        const randomIndex = Math.floor(Math.random() * chars.length);
        password += chars[randomIndex];
    }

    passwordInput.value = password;

    updateStrength(chars.length);
}

function updateStrength(poolSize){

    const entropy = passwordLength * Math.log2(poolSize);

    let percent = Math.min(entropy, 100);

    strengthBar.style.width = percent + "%";

    let level = "";
    let color = "";

    if(entropy < 40){
        level = "Fraca";
        color = "#ff3b30";
    }
    else if(entropy < 60){
        level = "Média";
        color = "#ff9500";
    }
    else if(entropy < 80){
        level = "Forte";
        color = "#34c759";
    }
    else{
        level = "Muito Forte";
        color = "#00c7ff";
    }

    strengthBar.style.background = color;
    strengthText.textContent = level;

    estimateCrackTime(poolSize);
}

function estimateCrackTime(poolSize){

    const combinations = Math.pow(poolSize, passwordLength);

    const guessesPerSecond = 10000000000;

    const seconds = combinations / guessesPerSecond;

    const days = seconds / 86400;

    if(days < 1){
        crackTime.textContent = "Menos de 1 dia";
    }
    else if(days < 365){
        crackTime.textContent = `${Math.floor(days)} dias`;
    }
    else if(days < 365000){
        crackTime.textContent =
            `${Math.floor(days / 365)} anos`;
    }
    else{
        crackTime.textContent =
            "Milhões de anos";
    }
}

generatePassword();