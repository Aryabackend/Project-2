interface ICharacter {
    health: number;
    name: string;
}

class Character {
    private ambi: ICharacter
    constructor(ambi: ICharacter) {
        this.ambi = ambi;
    }

    takeDamage(amount: number) {
        this.ambi.health -= amount;
        console.log(`${this.ambi.name} now has ${this.ambi.health} health.`);
    }
}

const knight = new Character({ health: 100, name: "Knight" });
knight.takeDamage(20);