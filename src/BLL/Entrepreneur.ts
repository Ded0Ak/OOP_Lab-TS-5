import { IPerson } from './IPerson';
import { IParachuteJumper } from './IParachuteJumper';
import { CakeIngredient } from './Baker';

export class Entrepreneur implements IPerson, IParachuteJumper {
  lastName: string;
  firstName: string;
  private businessName: string;
  private revenue: number;

  constructor(firstName: string, lastName: string, businessName: string, revenue: number = 0) {
    if (!firstName || firstName.trim().length === 0) {
      throw new Error('First name is required');
    }
    if (!lastName || lastName.trim().length === 0) {
      throw new Error('Last name is required');
    }
    if (!businessName || businessName.trim().length === 0) {
      throw new Error('Business name is required');
    }
    if (revenue < 0) {
      throw new Error('Revenue cannot be negative');
    }

    this.firstName = firstName;
    this.lastName = lastName;
    this.businessName = businessName;
    this.revenue = revenue;
  }

  getFullName(): string {
    return `Entrepreneur ${this.firstName} ${this.lastName} (${this.businessName})`;
  }

  getBusinessName(): string {
    return this.businessName;
  }

  getRevenue(): number {
    return this.revenue;
  }

  prepareCake(ingredients: CakeIngredient[]): string {
    if (!ingredients || ingredients.length === 0) {
      throw new Error('At least one ingredient is required');
    }

    const uniqueIngredients = [...new Set(ingredients)];
    const ingredientList = uniqueIngredients.join(', ');
    const price = this.calculateCakePrice(uniqueIngredients.length);

    this.revenue += price;

    return `${this.businessName} prepared a premium cake with: ${ingredientList}. Price: $${price}`;
  }

  private calculateCakePrice(ingredientCount: number): number {
    const basePrice = 10;
    const pricePerIngredient = 5;
    return basePrice + (ingredientCount * pricePerIngredient);
  }

  jumpWithParachute(altitude: number): string {
    if (altitude < 500) {
      throw new Error('Altitude too low for safe parachute jump (minimum 500m)');
    }
    if (altitude > 5000) {
      throw new Error('Altitude too high for recreational jump (maximum 5000m)');
    }

    return `${this.getFullName()} took a break and jumped from ${altitude}m altitude!`;
  }

  addRevenue(amount: number): void {
    if (amount < 0) {
      throw new Error('Amount cannot be negative');
    }
    this.revenue += amount;
  }
}