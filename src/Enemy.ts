export abstract class Enemy {

    protected abstract currentHP: number;
    protected abstract maxHP: number;
    isParalyzed: boolean = false;

    get hp(): number {
        return this.currentHP;
    }

    get isAlive(): boolean {
        return this.currentHP > 0;
    }

    receiveDmg(amount: number): void {
        this.currentHP -= amount;
    }

    pickOpponent(combatants: Enemy[]): Enemy | null {

        const aliveCombatants: Enemy[] = combatants.filter((combatant) => (combatant.isAlive)) 
        const randIndex = Math.floor(Math.random() * aliveCombatants.length + 1);

        if(aliveCombatants.length = 0){
            return null;
        }
        
        return aliveCombatants[randIndex];
    }

    abstract attack(opponent: Enemy): void;

    abstract toString(): string;

    removeParalyzed()

}