let countryName = "https://flagcdn.com/en/codes.json"
let row = document.querySelector('.test')
let btn = document.querySelector('#btn')

async function getFlags() {
    try {
        const res = await fetch(countryName)
        const data = await res.json()
        
        let flag = Object.entries(data)
        let random = Math.floor(Math.random() * flag.length)
        let result = flag[random]

        let options = [result[1]]
        while (options.length < 4) {
            let random2 = Math.floor(Math.random() * flag.length)
            let wrong = flag[random2][1]
            if (!options.includes(wrong)) {
                options.push(wrong)
            }
        }

        options.sort(() => Math.random() - 0.5)

        row.innerHTML = `
          <div>
            <img src="https://flagcdn.com/w320/${result[0]}.png" alt="${result[1]}">
          </div>
          <div id="options" class="flex flex-col gap-2 mt-4"></div>
        `

        let optionsDiv = document.querySelector("#options")
        options.forEach(country => {
            let btn = document.createElement("button")
            btn.textContent = country
            btn.className = "px-3 py-2 bg-gray-300 hover:bg-gray-400 rounded"
            btn.addEventListener("click", () => {
                if (country === result[1]) {
                    alert("To'g'ri: " + result[1])
                } else {
                    alert("Xato davlat bayrog'ini kiritdingiz!")
                }
            })
            optionsDiv.appendChild(btn)
        })

    } catch(err) {
        console.log(err)
    }
}

getFlags()
btn.addEventListener("click", getFlags)

        
