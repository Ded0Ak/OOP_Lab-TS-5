import { IPerson } from './IPerson';
import { IParachuteJumper } from './IParachuteJumper';

export type CakeIngredient = 'flour' | 'sugar' | 'eggs' | 'butter' | 'milk' | 'chocolate' | 'vanilla' | 'strawberry';

export class Baker implements IPerson, IParachuteJumper {
  lastName: string;
  firstName: string;
  private experience: number; 

  constructor(firstName: string, lastName: string, experience: number = 0) {
    if (!firstName || firstName.trim().length === 0) {
      throw new Error('First name is required');
    }
    if (!lastName || lastName.trim().length === 0) {
      throw new Error('Last name is required');
    }
    if (experience < 0) {
      throw new Error('Experience cannot be negative');
    }

    this.firstName = firstName;
    this.lastName = lastName;
    this.experience = experience;
  }

  getFullName(): string {
    return `Baker ${this.firstName} ${this.lastName}`;
  }

  getExperience(): number {
    return this.experience;
  }

  prepareCake(ingredients: CakeIngredient[]): string {
    if (!ingredients || ingredients.length === 0) {
      throw new Error('At least one ingredient is required');
    }

    const uniqueIngredients = [...new Set(ingredients)];
    const ingredientList = uniqueIngredients.join(', ');

    return `${this.getFullName()} prepared a delicious cake with: ${ingredientList}`;
  }

  jumpWithParachute(altitude: number): string {
    if (altitude < 500) {
      throw new Error('Altitude too low for safe parachute jump (minimum 500m)');
    }
    if (altitude > 5000) {
      throw new Error('Altitude too high for recreational jump (maximum 5000m)');
    }

    return `${this.getFullName()} successfully jumped from ${altitude}m altitude!`;
  }

  gainExperience(years: number): void {
    if (years < 0) {
      throw new Error('Years cannot be negative');
    }
    this.experience += years;
  }
}