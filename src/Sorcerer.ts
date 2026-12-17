//jujutsu?

import { Enemy } from "./Enemy";

export class Sorcerer {

    maxHP = 70;
    currentHP = this.maxHP;
    damage = 0;

    maxMana: number = 100;
    currentMana: number = this.maxMana;
    manaCost: number = 10;

    attack(opponent: Enemy){

        this.damage = this.currentMana ? 20 : 2
        
        if(this.currentMana >= this.manaCost){
            this.currentMana -= this.manaCost;
        }

        opponent.receiveDmg(this.damage)
    }

    toString(): string {
        return `Type: ${this.constructor.name}, HP: ${this.currentHP}, DMG: ${this.damage}, CurrentMana: ${this.currentMana}`
    };

    
}