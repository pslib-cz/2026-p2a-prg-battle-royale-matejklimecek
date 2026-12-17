import { Fighter } from "./Fighter";

export class Knight extends Fighter {
    
    armorBuff: number = -2;
    damage = 5;

    receiveDmg(amount: number): void {
        this.currentHP -= amount - this.armorBuff;
    }

    toString(): string {
        return `Type: ${this.constructor.name}, Current HP: ${this.currentHP}, DMG: ${this.damage}, Armor Buff: ${this.armorBuff}`
    };

}