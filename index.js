
const dino = document.querySelector('.dino')
let cactusArray = []
let cloudArray = []

let score = 0
let highScore = localStorage.getItem("highScore") || 0

let dinoWidth = 125
let dinoHeight = 125
let floor = (69 / 100) * window.innerHeight
let dinoX = 50
let dinoY = 400
let gravity = 0.5
let velocity = 0

let lastCactiCreated = Date.now()
let cactiSpawnSpeed = 3000
let cactiSpeed = 5
let cactiSpawnRate = 400

let lastCloudCreated = Date.now()
let cloudSpawnSpeed = 700

let gameover = true

const render = () => {
    document.querySelector('.score').innerHTML = "Score: " + score
    document.querySelector('.highScore').innerHTML = "High Score: " + highScore
    document.querySelector('.cactus').innerHTML = ``
    document.querySelector('.clouds').innerHTML = ``
    document.querySelector('.scoreDialog').innerHTML = "Score: " + score
    document.querySelector('.highScoreDialog').innerHTML = "High Score: " + highScore
}

const draw = () => {




    dino.style.top = dinoY + "px"
    dino.style.left = dinoX + "px"

    for (let i = 0; i < cactusArray.length; i++) {
        const cacti = document.createElement('div')
        cacti.style.left = cactusArray[i].x + "px"
        cacti.style.top = cactusArray[i].y + "px"
        cacti.style.height = cactusArray[i].height + "px"
        cacti.style.width = cactusArray[i].width + "px"
        cacti.classList.add(cactusArray[i].classlist)
        document.querySelector('.cactus').appendChild(cacti)
    }

    for (let i = 0; i < cloudArray.length; i++) {
        const cloud = document.createElement('div')
        cloud.style.left = cloudArray[i].x + "px"
        cloud.style.top = cloudArray[i].y + "px"
        cloud.style.height = cloudArray[i].height + "px"
        cloud.style.width = cloudArray[i].width + "px"
        document.querySelector('.clouds').appendChild(cloud)
    }

}

const createCacti = () => {
    if (Date.now() - lastCactiCreated > cactiSpawnSpeed) {
        let cactiSize = Math.random() * (130 - 90) + 90
        let classlistNum = Math.ceil(Math.random() * (3 - 0) + 0)
        cactusArray.push({ x: window.innerWidth, y: floor + (dinoHeight - cactiSize), width: cactiSize, height: cactiSize, classlist: "cacti" + classlistNum })
        lastCactiCreated = Date.now()
    }
}

const createCloud = () => {
    if (Date.now() - lastCloudCreated > cloudSpawnSpeed) {
        console.log('asd')
        let cloudSize = Math.random() * (300 - 100) + 100
        cloudArray.push({ x: window.innerWidth, y: 300, width: cloudSize, height: cloudSize })
        lastCloudCreated = Date.now()
    }
}

const collisionDetect = () => {
    for (let i = 0; i < cactusArray.length; i++) {
        if ((dinoX + dinoWidth >= cactusArray[i].x) && (dinoY + dinoHeight >= cactusArray[i].y) && (dinoX < cactusArray[i].x + cactusArray[i].width)) {
            if (score >= highScore) {
                highScore = score
                localStorage.setItem("highScore", highScore)
            }
            gameover = true
            document.querySelector('.gameOver').showModal()
        }
    }
}



const update = () => {
    velocity = velocity + gravity
    dinoY = dinoY + velocity
    if (dinoY > floor) {
        dinoY = floor

    }

    for (let i = 0; i < cactusArray.length; i++) {
        if (!gameover) {
            cactusArray[i].x = cactusArray[i].x - cactiSpeed
            if (cactusArray[i].x < -cactusArray[i].width) {
                score = score + 10
                if (score >= highScore) {
                    highScore = score
                }
                cactiSpeed = cactiSpeed + 0.25

                if (cactiSpawnRate > 50) {
                    cactiSpawnSpeed = cactiSpawnSpeed - cactiSpawnRate
                    cactiSpawnRate = cactiSpawnRate - 50
                }
            }
        }
    }

    for (let i = 0; i < cloudArray.length; i++) {
        if (!gameover) {
            cloudArray[i].x = cloudArray[i].x - (cloudArray[i].width / 150)
        }
    }

    cactusArray = cactusArray.filter((cacti) => cacti.x > -cacti.width)
    cloudArray = cloudArray.filter((cloud) => cloud.x > -cloud.width)


}

const logic = () => {
    render()
    draw()
    update()
    if (!gameover) {
        createCacti()
        createCloud()
    }
    collisionDetect()
    requestAnimationFrame(logic)
}

requestAnimationFrame(logic)


document.addEventListener('keydown', event => {
    if ((dinoY == floor) && !gameover) {
        if (event.key == " ") {
            velocity = -20
        }

    }
})

document.querySelector('.restart').addEventListener('click', event => {
    gameover = false
    score = 0
    lastCactiCreated = Date.now()
    cactiSpawnSpeed = 3000
    cactiSpeed = 5
    cactiSpawnRate = 400
    lastCloudCreated = Date.now()
    cloudSpawnSpeed = 700
    cactusArray = []
    cloudArray = []
    document.querySelector('.gameOver').close()
    highScore = localStorage.getItem("highScore")
})

document.querySelector('.startScreen').showModal()

document.querySelector('.start').addEventListener('click', event => {
    document.querySelector('.startScreen').close()
    gameover = false
})