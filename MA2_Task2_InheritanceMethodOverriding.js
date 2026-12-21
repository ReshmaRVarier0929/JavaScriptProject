class Animal{
    makeSound(){
        console.log("Different sounds of animals");
    }
}
class Dog extends Animal{
    makeSound(){
        console.log("Dog says: Woof Woof");
    }

}
class Cat extends Animal{
    makeSound(){
        console.log("Cat says: Meow Meow");
    }
}
const d1 = new Dog();
d1.makeSound();
const c1 = new Cat();
c1.makeSound();