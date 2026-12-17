import { Enemy } from "./Enemy";

export class Fighter extends Enemy {
    
    protected maxHP: number = 100;
    protected currentHP: number = this.maxHP;
    protected damage: number = 10;

    name: string;

    constructor(n: string){
        super();
        this.name = n;
    }

    attack(opponent: Enemy): void {
        opponent.receiveDmg(this.damage);
    }

    toString(): string {
        return `Type: ${this.constructor.name}, Current HP: ${this.currentHP}, DMG: ${this.damage}`
    };

}