// Welcome!
//setting up the shop

let horses = [];
let welcomeMsg = "Welcome To My Final Stable";
let lateFee = 89;
let stalls = 8;

//constructor for my horses
class Horse {
    constructor(name, nickname, talent, age, rent, isOutside, color, speed) {
        this.name = name;
        this.nickname = nickname;
        this.secretTalent = talent;
        this.age = age;
        this.monthlyRent = rent;
        this.isOutside = isOutside;
        this.color = color;
        this.speed = speed;
        this.hungry = true;

        this.introduce = function () {
            console.log(
                `Hi, I am ${this.name} (${this.nickname}). I really love ${this.secretTalent} and I'm ${this.age} years old.`
            );
        };

        this.race = function () {
            console.log(`${this.nickname} runs at ${this.speed} km/h!`);
        };

        this.toggleLocation = function () {
            this.isOutside = !this.isOutside;
            console.log(
                `${this.name} is currently ${
                    this.isOutside ? "outside" : "inside"
                }.`
            );
        };
    }
}

// making horses

let macfin = new Horse(
    "Macfin",
    "Tundra",
    "jumping high",
    6,
    190,
    false,
    "brown",
    35
);
let thor = new Horse(
    "Thor",
    "Hummer",
    "running very fast",
    8,
    200,
    true,
    "black",
    42
);
let captain = new Horse(
    "Captain",
    "Rogers",
    "sleeping for long time",
    7,
    220,
    false,
    "white",
    40
);

horses.push(macfin, thor, captain);

// my another horse

let ishowspeed = {
    name: "Ishowspeed",
    nickname: "Speed",
    secretTalent: "eating apples a lot",
    age: 5,
    monthlyRent: 300,
    isOutside: true,
    color: "black",
    speed: 65,
    hungry: true,
    introduce: function () {
        console.log(
            `Hey, I am ${this.name}, but you can call me ${this.nickname}. I enjoy ${this.secretTalent}.`
        );
    },
    jump: function () {
        console.log(`${this.nickname} jumps fences like a champ!`);
    },
    toggleLocation: function () {
        this.isOutside = !this.isOutside;
        console.log(
            `${this.name} is now ${this.isOutside ? "outside" : "inside"}.`
        );
    },
};

horses.push(ishowspeed);

//growing my business

stalls = stalls - horses.length;

if (stalls < 2) {
    console.log("We should build more stalls");
} else {
    console.log("We have " + stalls + " stalls available right now!");
}

// late payment notice

function latePayment(horse) {
    console.log(
        `${horse.name} owes $${horse.monthlyRent + lateFee} if it's late.`
    );
}
latePayment(macfin);

// secret talent

let secretTalent = "running very fast";
for (let i = 0; i < horses.length; i++) {
    if (horses[i].secretTalent === secretTalent) {
        console.log(`${horses[i].name} really enjoys ${secretTalent}!`);
        break;
    } else {
        console.log(`${horses[i].name} does not like ${secretTalent}.`);
    }
}

function getNick(horse) {
    return horse.nickname;
}
console.log(getNick(macfin));

function checkSpeed(horse) {
    if (horse.speed > 35) {
        console.log(`${horse.name} is super super fast!`);
    } else {
        console.log(`${horse.name} is average speed.`);
    }
}
checkSpeed(macfin);

// running outside
function runOutside() {
    for (let i = 0; i < horses.length; i++) {
        horses[i].isOutside = true;
        console.log(`${horses[i].name} runs outside to enjoy the sun.`);
    }
}
runOutside();

// feed my horses
function feedHorses() {
    for (let i = 0; i < horses.length; i++) {
        if (horses[i].isOutside) {
            horses[i].toggleLocation();
        }
        horses[i].hungry = false;
        console.log(`${horses[i].name} likes ${horses[i].secretTalent}.`);
    }
}
feedHorses();

// bedtime
function bedtime(isDark) {
    for (let i = 0; i < horses.length; i++) {
        if (isDark && horses[i].isOutside) {
            horses[i].toggleLocation();
            console.log(
                `${horses[i].name} came inside for the night and slept a lot.`
            );
        }
    }
}
bedtime(true);
