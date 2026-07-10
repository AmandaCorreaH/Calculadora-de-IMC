const form = document.querySelector(".convert-form")
const height = document.getElementById("height")
const weight = document.getElementById("weight")
const recalculate = document.getElementById("recalculate")

const cardResult = document.querySelector(".result")
const ressult = document.getElementById("ressult")
const classification = document.querySelector(".classification")
const titleInfo = document.querySelector(".info h4")
const paragraph = document.querySelector(".info p")
const minMaxResult = document.querySelector(".min-max-result")

const indexHeightContainer = document.querySelector(".index-height")
const indexHeight = document.querySelector(".index-height span")
const valueHeight = document.querySelector(".value-height")


const faixas = [
    {
      min: -Infinity, max: 18, text: "Abaixo do Peso",
      title: "Seu peso está abaixo do recomendado para sua altura.",
      description: "Consulte um nutricionista para desenvolver um plano alimentar equilibrado e ganho de massa saudável.", color: "#60a5fa", colorBg: '--bg-hight-1',
    },
    {
     min: 18.5, max: 24.9, text: "Peso Normal",
      title: "Seu peso está dentro da faixa saudável recomendada.",
      description: "Mantenha seus hábitos saudáveis com alimentação balanceada e atividade física regular.", color: "hsl(142, 69%, 58%)", colorBg: "--bg-hight-2",
    },
    {
     min: 25.0, max: 29.9, text: "Sobrepeso",
      title: "Seu peso está acima do ideal para sua altura.",
      description: "Considere ajustar a dieta e aumentar a atividade física. Consulte um profissional de saúde.", color: "#facc15", colorBg: "--bg-hight-3",
    },
    {
     min: 30, max: 34.9, text: "Obesidade Grau I",
      title: "Você está na faixa de obesidade moderada.",
      description: "É importante buscar acompanhamento médico para um plano de emagrecimento seguro e eficaz.", color: "#fb923c", colorBg: "--bg-hight-4",
    },
    {
     min: 35, max: 39.9, text: "Obesidade Grau II",
      title: "Você está na faixa de obesidade severa.",
      description: "Procure orientação médica imediata. Riscos à saúde significativamente elevados.", color: "#f87171", colorBg: "--bg-hight-5",
    },
    {
     min: 40, max: Infinity, text: "Obesidade Grau III",
      title: "Obesidade mórbida — risco de saúde muito alto.",
      description: "Tratamento médico urgente necessário. Consulte um especialista em obesidade.", color: "#c084fc", colorBg: "--bg-hight-6",
    },
]


height.oninput = () => {
    height.value = height.value.replace(/\D/g, "")

    if(height.value > 3){
    height.value = height.value.slice(0, 3);
    }
}

weight.oninput = () => {
    weight.value = weight.value.replace(/\D/g, "")
}

form.onsubmit = (event) => {
    event.preventDefault();

    const heightValue = height.value
    const weightValue = weight.value

    calculateImc(heightValue, weightValue)
}

function calculateImc(height, weight){
    try {
        
        const sub = height / 100

        const imc = weight / (sub * sub)

        console.log(imc)

        cardResult.classList.remove("hidden")
        ressult.textContent = imc.toFixed(1)

        const tab = faixas.find(faixa => imc >= faixa.min && imc <= faixa.max)

        classification.textContent = tab.text
        titleInfo.textContent = tab.title
        paragraph.textContent = tab.description

        const pesoMinimo = 18.5 * (sub * sub)
        const pesoMaximo = 24.9 * (sub * sub)

        ressult.style.color = tab.color
        classification.style.color = tab.color

        if(weight < pesoMinimo){
            indexHeightContainer.classList.remove("hidden")
            indexHeight.textContent = "Ganhar"
            valueHeight.textContent = (pesoMinimo - weight).toFixed(1) + 'kg'
            valueHeight.style.color = "#4ade80"
        } else if (weight > pesoMaximo){
            indexHeightContainer.classList.remove("hidden")
            indexHeight.textContent = "Perder"
            valueHeight.textContent = (pesoMaximo - weight).toFixed(1) + 'kg'
            valueHeight.style.color = "#f87171"
        } else {
            indexHeightContainer.classList.add("hidden")
        }

    } catch (error) {
        console.log(error)
    }
}

recalculate.addEventListener("click", () => {
    cardResult.classList.add("hidden")

    height.value = ""
    weight.value = ""

    height.focus()
})