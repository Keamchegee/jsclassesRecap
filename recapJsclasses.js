class UltimatePerson {
  // ===== Public Fields =====
  name = "Default Name";         // instance property
  age = 20;                      // instance property
  greetArrow = () => {           // arrow function method (auto-bound)
    console.log(`Hello, my name is ${this.name}`);
  }

  // ===== Private Field =====
  #secret = "I love JS";

  // ===== Static Field =====
  static species = "Homo sapiens";

  // ===== Constructor =====
  constructor(name, age) {
    if (name) this.name = name;
    if (age) this.age = age;
  }

  // ===== Traditional Method (on prototype) =====
  greet() {
    console.log(`Hi, I'm ${this.name} and I'm ${this.age} years old.`);
  }

  // ===== Private Method =====
  #revealSecret() {
    console.log(`Secret: ${this.#secret}`);
  }

  // ===== Public Method to Access Private Method =====
  reveal() {
    this.#revealSecret();
  }

  // ===== Static Method =====
  static describeSpecies() {
    console.log(`All humans belong to: ${UltimatePerson.species}`);
  }

  // ===== Getter and Setter =====
  get upperName() {
    return this.name.toUpperCase();
  }

  set upperName(newName) {
    this.name = newName.toUpperCase();
  }

  // ===== Computed Field =====
  area = this.age * 2; // example computation
}

// ===== Usage =====
const person = new UltimatePerson("Alice", 25);

// Instance methods
person.greet();           // Hi, I'm Alice and I'm 25 years old.
person.greetArrow();      // Hello, my name is Alice

// Private access
person.reveal();          // Secret: I love JS
// person.#revealSecret(); // ❌ SyntaxError

// Getter/Setter
console.log(person.upperName); // ALICE
person.upperName = "bob";
console.log(person.name);      // BOB

// Static usage
UltimatePerson.describeSpecies(); // All humans belong to: Homo sapiens

// Computed field
console.log(person.area);     // 50
