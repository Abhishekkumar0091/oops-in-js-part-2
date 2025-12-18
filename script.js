// polymorphism
class Animal 
{
    constructor(name)
    {
        this.name=name;
    }
    speak()
    {
        console.log(`${this.name} makes a noise`);
    }
}
class Dog extends Animal
 {
  constructor(name, breed)
  {
     super(name)
     this.breed=breed;
  }
speak()
{
    console.log(`${this.name} barks`)
}
 }
const myDog =new Dog("Buddy", "German");
myDog.speak();


class Cat extends Animal 
{
    speak()
    {
        console.log(`${this.name} memows`)
    }
}
function animalSound(animal)

{
    animal.speak();

}

const genericAnimal = new Animal("Generic")

const doggo = new Dog("Whikers");

 animalSound(doggo);
 animalSound(genericAnimal);

//  Abstraction

class coffeMachine
{
    #waterAmount =0
    #checkwater(amount)
    {
        return amount > 0;
    }
    setWater(value)
    {
        if(this.#checkwater(value))
        {
            this.#waterAmount =value;
            console.log(`water set to ${value}ml`); 
        }
    }
    brew()
    {
        console.log((`Brewing Coffee with ${this.#waterAmount} ml of water`));
        
    }
}
const machine = new coffeMachine()
{
    machine.setWater(200);
    machine.brew();
}
