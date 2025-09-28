let countriesApi = "https://flagcdn.com/en/codes.json"

let row = document.querySelector('#row')
let input = document.getElementById("search")
let showBtn = document.getElementById("showBtn")
let sortName = document.getElementById("sortName")

let countries = []
let codes = [] 

function displayCountries(list) {
  row.innerHTML = ""
  list.forEach((item, index) => {
    let card = document.createElement("div")
    card.className = "w-[300px]"
    card.innerHTML = `
      <img src="https://flagcdn.com/w320/${item.code}.png" alt="">
      <p class="text-center">${item.name}</p>
    `
    row.append(card)
  })
}

function searchCountries(list, text) {
  return list.filter(c =>
    c.name.toLowerCase().includes(text.toLowerCase())
  )
}

function sortByName(list, order) {
  return list.sort((a, b) => {
    if (order === "az") return a.name.localeCompare(b.name)
    else if (order === "za") return b.name.localeCompare(a.name)
  })
}

function renderCountries() {
  let text = input.value
  let filtered = searchCountries(countries, text)
  filtered = sortByName(filtered, sortName.value)
  displayCountries(filtered)
}

async function fetchCountries() {
  try {
    const res = await fetch(countriesApi)
    const data = await res.json()
    codes = Object.keys(data)
    let names = Object.values(data)

    countries = codes.map((code, index) => {
      return { code: code, name: names[index] }
    })

    renderCountries()
  } catch (err) {
    console.log(err)
  }
}

showBtn.addEventListener("click", renderCountries)
sortName.addEventListener("change", renderCountries)

fetchCountries()