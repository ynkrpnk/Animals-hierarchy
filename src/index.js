class Animals {
  static maxAge = 1000;
  static maxWeight = 10000;

  constructor(name, age, weight, limbAmount) {
    this.name = name;
    this.age = age;
    this.weight = weight;
    this.limbAmount = limbAmount;
  }

  move() {
    console.log(`${this.name} is moving`);
  }

  say() {
    console.log(`${this.name} makes a sound`);
  }

  eat() {
    console.log(`${this.name} is eating`);
  }

  static isAnimals(obj) {
    return obj instanceof Animals;
  }
}

class Mammals extends Animals {
  static maxAge = 120;
  static maxWeight = 8000;

  constructor(name, age, weight, limbAmount) {
    super(name, age, weight, limbAmount);
  }

  static isMammals(obj) {
    return obj instanceof Mammals;
  }
}

class Birds extends Animals {
  static maxAge = 80;
  static maxWeight = 150;

  constructor(name, age, weight, limbAmount) {
    super(name, age, weight, limbAmount);
  }

  move() {
    console.log(`${this.name} is flying`);
  }

  say() {
    console.log(`${this.name} is chirping`);
  }

  eat() {
    console.log(`${this.name} pecks food`);
  }

  static isBirds(obj) {
    return obj instanceof Birds;
  }
}

class Fish extends Animals {
  static maxAge = 50;
  static maxWeight = 2000;

  constructor(name, age, weight, limbAmount = 0) {
    super(name, age, weight, limbAmount);
  }

  move() {
    console.log(`${this.name} is swimming`);
  }

  say() {
    console.log(`${this.name} cannot speak`);
  }

  eat() {
    console.log(`${this.name} swallows food`);
  }

  static isFish(obj) {
    return obj instanceof Fish;
  }
}

class Predators extends Mammals {
  static maxAge = 40;
  static maxWeight = 500;

  constructor(name, age, weight, limbAmount) {
    super(name, age, weight, limbAmount);
  }

  static isPredators(obj) {
    return obj instanceof Predators;
  }
}

class Whales extends Mammals {
  static maxAge = 110;
  static maxWeight = 150000;

  constructor(name, age, weight, limbAmount = 0) {
    super(name, age, weight, limbAmount);
  }

  static isWhales(obj) {
    return obj instanceof Whales;
  }
}

class Primates extends Mammals {
  static maxAge = 90;
  static maxWeight = 250;

  constructor(name, age, weight, limbAmount) {
    super(name, age, weight, limbAmount);
  }

  static isPrimates(obj) {
    return obj instanceof Primates;
  }
}

class Dog extends Predators {
  static maxAge = 25;
  static maxWeight = 120;

  constructor(name, age, weight) {
    super(name, age, weight, 4);
  }

  move() {
    console.log(`${this.name} is running`);
  }

  say() {
    console.log(`${this.name}: Woof!`);
  }

  eat() {
    console.log(`${this.name} eats meat`);
  }

  static isDog(obj) {
    return obj instanceof Dog;
  }
}

class Dolphin extends Whales {
  static maxAge = 60;
  static maxWeight = 400;

  constructor(name, age, weight) {
    super(name, age, weight, 2);
  }

  move() {
    console.log(`${this.name} swims very fast`);
  }

  say() {
    console.log(`${this.name} makes clicking sounds`);
  }

  eat() {
    console.log(`${this.name} eats fish`);
  }

  static isDolphin(obj) {
    return obj instanceof Dolphin;
  }
}

class Human extends Primates {
  static maxAge = 100;
  static maxWeight = 300;

  constructor(name, age, weight) {
    super(name, age, weight, 4);
  }

  move() {
    console.log(`${this.name} is walking`);
  }

  say() {
    console.log(`${this.name}: Hello!`);
  }

  eat() {
    console.log(`${this.name} eats different food`);
  }

  static isHuman(obj) {
    return obj instanceof Human;
  }
}

const dog1 = new Dog("Rex", 4, 30);
const dog2 = new Dog("Max", 3, 25);

const dolphin1 = new Dolphin("Flipper", 8, 150);
const dolphin2 = new Dolphin("Blue", 12, 180);

const human1 = new Human("Yan", 28, 75);
const human2 = new Human("Yana", 24, 60);

const bird1 = new Birds("Parrot", 2, 1.5, 2);
const bird2 = new Birds("Eagle", 4, 6, 2);

const fish1 = new Fish("Nemo", 1, 0.5);
const fish2 = new Fish("Shark", 15, 700);

const animals = [
  dog1, dog2,
  dolphin1, dolphin2,
  human1, human2,
  bird1, bird2,
  fish1, fish2
];

animals.forEach(animal => {
  console.log("---------------");

  console.log("Class:", animal.constructor.name);
  console.log("Name:", animal.name);
  console.log("Age:", animal.age);
  console.log("Weight:", animal.weight);
  console.log("Limb amount:", animal.limbAmount);

  animal.move();
  animal.say();
  animal.eat();
});

console.log(Dog.maxAge);
console.log(Dolphin.maxWeight);
console.log(Human.maxAge);



let commit;
