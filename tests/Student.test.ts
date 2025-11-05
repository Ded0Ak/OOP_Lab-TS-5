import { Student, StudentData } from '../src/BLL/Student';

describe('Student', () => {
  let validStudentData: StudentData;

  beforeEach(() => {
    validStudentData = {
      lastName: 'Shevchenko',
      firstName: 'Taras',
      course: 4,
      studentID: 'ST001',
      dateOfBirth: '15.03.2001'
    };
  });

  describe('Constructor and Validation', () => {
    test('should create student with valid data', () => {
      const student = new Student(validStudentData);

      expect(student.lastName).toBe('Shevchenko');
      expect(student.firstName).toBe('Taras');
      expect(student.course).toBe(4);
      expect(student.studentID).toBe('ST001');
      expect(student.getDateOfBirth()).toBe('15.03.2001');
    });

    test('should throw error if last name is empty', () => {
      const invalidData = { ...validStudentData, lastName: '' };

      expect(() => new Student(invalidData)).toThrow('Last name is required');
    });

    test('should throw error if first name is empty', () => {
      const invalidData = { ...validStudentData, firstName: '   ' };

      expect(() => new Student(invalidData)).toThrow('First name is required');
    });

    test('should throw error if course is less than 1', () => {
      const invalidData = { ...validStudentData, course: 0 };

      expect(() => new Student(invalidData)).toThrow('Course must be between 1 and 6');
    });

    test('should throw error if course is greater than 6', () => {
      const invalidData = { ...validStudentData, course: 7 };

      expect(() => new Student(invalidData)).toThrow('Course must be between 1 and 6');
    });

    test('should throw error if student ID is empty', () => {
      const invalidData = { ...validStudentData, studentID: '' };

      expect(() => new Student(invalidData)).toThrow('Student ID is required');
    });

    test('should throw error if date format is invalid', () => {
      const invalidData = { ...validStudentData, dateOfBirth: '2001-03-15' };

      expect(() => new Student(invalidData)).toThrow('Date of birth must be in format DD.MM.YYYY');
    });

    test('should throw error if date is invalid (e.g., 32.01.2001)', () => {
      const invalidData = { ...validStudentData, dateOfBirth: '32.01.2001' };

      expect(() => new Student(invalidData)).toThrow('Date of birth must be in format DD.MM.YYYY');
    });

    test('should throw error if month is invalid', () => {
      const invalidData = { ...validStudentData, dateOfBirth: '15.13.2001' };

      expect(() => new Student(invalidData)).toThrow('Date of birth must be in format DD.MM.YYYY');
    });
  });

  describe('getFullName', () => {
    test('should return full name in correct format', () => {
      const student = new Student(validStudentData);

      const fullName = student.getFullName();

      expect(fullName).toBe('Taras Shevchenko');
    });
  });

  describe('calculateAge', () => {
    test('should calculate age correctly', () => {
      const student = new Student(validStudentData);
      const currentDate = new Date(2025, 10, 5);

      const age = student.calculateAge(currentDate);

      expect(age).toBe(24);
    });

    test('should calculate age correctly when birthday has not occurred this year', () => {
      const student = new Student(validStudentData);
      const currentDate = new Date(2025, 1, 1);

      const age = student.calculateAge(currentDate);

      expect(age).toBe(23);
    });

    test('should calculate age correctly on exact birthday', () => {
      const student = new Student(validStudentData);
      const currentDate = new Date(2025, 2, 15);

      const age = student.calculateAge(currentDate);

      expect(age).toBe(24);
    });
  });

  describe('isBornInSpring', () => {
    test('should return true for March birth', () => {
      const marchData = { ...validStudentData, dateOfBirth: '15.03.2001' };
      const student = new Student(marchData);

      const result = student.isBornInSpring();

      expect(result).toBe(true);
    });

    test('should return true for April birth', () => {
      const aprilData = { ...validStudentData, dateOfBirth: '22.04.2001' };
      const student = new Student(aprilData);

      const result = student.isBornInSpring();

      expect(result).toBe(true);
    });

    test('should return true for May birth', () => {
      const mayData = { ...validStudentData, dateOfBirth: '10.05.2001' };
      const student = new Student(mayData);

      const result = student.isBornInSpring();

      expect(result).toBe(true);
    });

    test('should return false for January birth', () => {
      const januaryData = { ...validStudentData, dateOfBirth: '20.01.2001' };
      const student = new Student(januaryData);

      const result = student.isBornInSpring();

      expect(result).toBe(false);
    });

    test('should return false for July birth', () => {
      const julyData = { ...validStudentData, dateOfBirth: '15.07.2001' };
      const student = new Student(julyData);

      const result = student.isBornInSpring();

      expect(result).toBe(false);
    });
  });

  describe('isBirthdayToday', () => {
    test('should return true when it is birthday', () => {
      const student = new Student(validStudentData);
      const testDate = new Date(2025, 2, 15);

      const result = student.isBirthdayToday(testDate);

      expect(result).toBe(true);
    });

    test('should return false when it is not birthday', () => {
      const student = new Student(validStudentData);
      const testDate = new Date(2025, 2, 16);

      const result = student.isBirthdayToday(testDate);

      expect(result).toBe(false);
    });
  });

  describe('celebrateBirthday', () => {
    test('should return notification on birthday', () => {
      const student = new Student(validStudentData);
      const testDate = new Date(2025, 2, 15);

      const notification = student.celebrateBirthday(testDate);

      expect(notification).toBe('Happy Birthday, Taras Shevchenko! You are now 24 years old!');
    });

    test('should return null when it is not birthday', () => {
      const student = new Student(validStudentData);
      const testDate = new Date(2025, 2, 16);

      const notification = student.celebrateBirthday(testDate);

      expect(notification).toBeNull();
    });
  });

  describe('promoteToNextCourse', () => {
    test('should promote student to next course', () => {
      const student = new Student(validStudentData);

      student.promoteToNextCourse();

      expect(student.course).toBe(5);
    });

    test('should throw error when student is in final course', () => {
      const finalCourseData = { ...validStudentData, course: 6 };
      const student = new Student(finalCourseData);

      expect(() => student.promoteToNextCourse()).toThrow('Student is already in the final course');
    });
  });

  describe('toJSON and fromJSON', () => {
    test('should serialize to JSON correctly', () => {
      const student = new Student(validStudentData);

      const json = student.toJSON();

      expect(json).toEqual(validStudentData);
    });

    test('should deserialize from JSON correctly', () => {
      const student1 = new Student(validStudentData);
      const json = student1.toJSON();

      const student2 = Student.fromJSON(json);

      expect(student2.getFullName()).toBe(student1.getFullName());
      expect(student2.course).toBe(student1.course);
      expect(student2.studentID).toBe(student1.studentID);
      expect(student2.getDateOfBirth()).toBe(student1.getDateOfBirth());
    });
  });
});