class BankAccount {
    #balance = 0;

    constructor(owner) {
        this.owner = owner;
    }

    deposit(amount) {
        if (amount > 0) {
            this.#balance += amount;
            console.log(`Deposited ${amount}. New balance: ${this.#balance}`);
        } else {
            console.log(" Deposit amount must be positive");
        }
    }

     withdraw(amount) {
    if (amount <= 0) {
      console.log(" Withdrawal amount must be positive");
    } else if (amount > this.#balance) {
      console.log(`Insufficient funds. Current balance: ${this.#balance}`);
    } else {
      this.#balance -= amount;
      console.log(` Withdrew ${amount}. New balance: ${this.#balance}`);
    }
  }

  getBalance() {
    return this.#balance;
  }
}

console.log("=== A3: BankAccount Class ===");
const acc = new BankAccount("Adolat");

acc.deposit(100);
acc.withdraw(30);
console.log(`Final balance: ${acc.getBalance()}`);

console.log("\nTrying to withdraw more than balance:");
acc.withdraw(100);

console.log("\nTrying invalid amounts:");
acc.deposit(-50);
acc.withdraw(-20);