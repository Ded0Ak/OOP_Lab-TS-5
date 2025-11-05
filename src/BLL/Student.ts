import { IPerson } from './IPerson';

export interface StudentData {
  lastName: string;
  firstName: string;
  course: number;
  studentID: string;
  dateOfBirth: string;
}

export class Student implements IPerson {
  lastName: string;
  firstName: string;
  course: number;
  studentID: string;
  private dateOfBirth: string;
  private birthDate: Date;

  constructor(data: StudentData) {
    this.validateStudentData(data);
    
    this.lastName = data.lastName;
    this.firstName = data.firstName;
    this.course = data.course;
    this.studentID = data.studentID;
    this.dateOfBirth = data.dateOfBirth;
    this.birthDate = this.parseDateOfBirth(data.dateOfBirth);
  }

  private validateStudentData(data: StudentData): void {
    if (!data.lastName || data.lastName.trim().length === 0) {
      throw new Error('Last name is required');
    }
    
    if (!data.firstName || data.firstName.trim().length === 0) {
      throw new Error('First name is required');
    }
    
    if (data.course < 1 || data.course > 6) {
      throw new Error('Course must be between 1 and 6');
    }
    
    if (!data.studentID || data.studentID.trim().length === 0) {
      throw new Error('Student ID is required');
    }
    
    if (!this.isValidDateFormat(data.dateOfBirth)) {
      throw new Error('Date of birth must be in format DD.MM.YYYY');
    }
  }

  private isValidDateFormat(dateStr: string): boolean {
    const regex = /^\d{2}\.\d{2}\.\d{4}$/;
    if (!regex.test(dateStr)) {
      return false;
    }
    
    const parts = dateStr.split('.');
    const day = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10);
    const year = parseInt(parts[2], 10);
    
    if (month < 1 || month > 12) {
      return false;
    }
    
    if (day < 1 || day > 31) {
      return false;
    }
    
    const date = new Date(year, month - 1, day);
    return date.getDate() === day && 
           date.getMonth() === month - 1 && 
           date.getFullYear() === year;
  }

  private parseDateOfBirth(dateStr: string): Date {
    const parts = dateStr.split('.');
    const day = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10) - 1;
    const year = parseInt(parts[2], 10);
    
    return new Date(year, month, day);
  }

  getFullName(): string {
    return `${this.firstName} ${this.lastName}`;
  }

  getDateOfBirth(): string {
    return this.dateOfBirth;
  }

  calculateAge(currentDate: Date = new Date()): number {
    let age = currentDate.getFullYear() - this.birthDate.getFullYear();
    const monthDiff = currentDate.getMonth() - this.birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && currentDate.getDate() < this.birthDate.getDate())) {
      age--;
    }
    
    return age;
  }

  isBornInSpring(): boolean {
    const month = this.birthDate.getMonth();
    return month >= 2 && month <= 4;
  }

  isBirthdayToday(currentDate: Date = new Date()): boolean {
    return this.birthDate.getDate() === currentDate.getDate() &&
           this.birthDate.getMonth() === currentDate.getMonth();
  }

  celebrateBirthday(currentDate: Date = new Date()): string | null {
    if (this.isBirthdayToday(currentDate)) {
      const newAge = this.calculateAge(currentDate);
      return `Happy Birthday, ${this.getFullName()}! You are now ${newAge} years old!`;
    }
    return null;
  }

  promoteToNextCourse(): void {
    if (this.course >= 6) {
      throw new Error('Student is already in the final course');
    }
    this.course++;
  }

  toJSON(): StudentData {
    return {
      lastName: this.lastName,
      firstName: this.firstName,
      course: this.course,
      studentID: this.studentID,
      dateOfBirth: this.dateOfBirth
    };
  }

  static fromJSON(data: StudentData): Student {
    return new Student(data);
  }
}