//Variaveis
const tabelaPreco = document.getElementById('tabela-preco')
const secCombo = document.getElementById('combos')
const secLocal = document.getElementById('local')
const abertura = document.getElementById('loja-aberta')
const online = document.getElementById('online')

//Funções
const topo = () => {
    document.body.scrollTo({
        top: 0,
        behavior: 'smooth'
    })
}

const tabela = () => {
    tabelaPreco.scrollIntoView({
        behavior: 'smooth'
    })
}

const combo = () => {
    secCombo.scrollIntoView({
        behavior: 'smooth'
    })
}

const local = () => {
    secLocal.scrollIntoView({
        behavior: 'smooth'
    })
}

const atualizarHora = setInterval(() => {
    var Horas = new Date()
    Horas = Horas.getHours()
    var dia = new Date()
    dia = dia.getDay()

    if (Horas >= 8 && Horas < 20 && dia >= 1 && dia <= 6) {
        abertura.innerText = 'Loja Aberta'
        abertura.style.color = '#1fd699'
        online.style.display = 'inline-flex'
    } else if (Horas >= 9 && Horas < 12 && dia == 0) {
        abertura.innerText = 'Loja Aberta'
        abertura.style.color = '#1fd699'
        online.style.display = 'inline-flex'
    } else {
        abertura.innerText = 'Loja fechada'
        abertura.style.color = 'red'
        online.style.display = 'none'
    }
}, 100)

//Codigo para pegar e rolar os cards da tabela
const containerTabela = document.querySelector(".container-tabela")

let isDragging = false, startX, startScrollLeft

const dragStart = (e) => {
    isDragging = true
    containerTabela.classList.add('dragging')
    startX = e.pageX
    startScrollLeft = containerTabela.scrollLeft
}

const dragEnd = () => {
    isDragging = false
    containerTabela.classList.remove('dragging')
}

const dragging = (e) => {
    if (!isDragging) return
    containerTabela.scrollLeft = startScrollLeft - (e.pageX - startX)
}

containerTabela.addEventListener('mousemove', dragging)
containerTabela.addEventListener('mousedown', dragStart)
containerTabela.addEventListener('mouseup', dragEnd)

//Codigo para pegar e rolar os cards do combo
const containerCombo = document.querySelector(".container-card-combo")

const dragStart1 = (e) => {
    isDragging = true
    containerCombo.classList.add('dragging')
    startX = e.pageX
    startScrollLeft = containerCombo.scrollLeft
}

const dragEnd1 = () => {
    isDragging = false
    containerCombo.classList.remove('dragging')
}

const dragging1 = (e) => {
    if (!isDragging) return
    containerCombo.scrollLeft = startScrollLeft - (e.pageX - startX)
}

containerCombo.addEventListener('mousemove', dragging1)
containerCombo.addEventListener('mousedown', dragStart1)
containerCombo.addEventListener('mouseup', dragEnd1)