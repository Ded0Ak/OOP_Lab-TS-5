import { StudentService } from '../src/BLL/StudentService';
import { Student, StudentData } from '../src/BLL/Student';
import { IDataRepository } from '../src/DAL/IDataRepository';

class MockRepository implements IDataRepository<StudentData> {
  private data: StudentData[] = [];

  async getAll(): Promise<StudentData[]> {
    return [...this.data];
  }

  async getById(id: string): Promise<StudentData | null> {
    return this.data.find(item => item.studentID === id) || null;
  }

  async save(item: StudentData): Promise<void> {
    this.data.push(item);
  }

  async saveAll(items: StudentData[]): Promise<void> {
    this.data = [...items];
  }

  async delete(id: string): Promise<void> {
    this.data = this.data.filter(item => item.studentID !== id);
  }

  async update(id: string, item: StudentData): Promise<void> {
    const index = this.data.findIndex(i => i.studentID === id);
    if (index !== -1) {
      this.data[index] = item;
    }
  }

  clear(): void {
    this.data = [];
  }
}

describe('StudentService', () => {
  let mockRepository: MockRepository;
  let studentService: StudentService;

  beforeEach(() => {
    mockRepository = new MockRepository();
    studentService = new StudentService(mockRepository);
  });

  describe('loadStudents', () => {
    test('should load students from repository', async () => {
      const studentData: StudentData = {
        lastName: 'Shevchenko',
        firstName: 'Taras',
        course: 4,
        studentID: 'ST001',
        dateOfBirth: '15.03.2001'
      };
      await mockRepository.save(studentData);

      const students = await studentService.loadStudents();

      expect(students).toHaveLength(1);
      expect(students[0].getFullName()).toBe('Taras Shevchenko');
    });

    test('should return empty array when no students', async () => {
      const students = await studentService.loadStudents();

      expect(students).toHaveLength(0);
    });
  });

  describe('saveStudent', () => {
    test('should save student to repository', async () => {
      const student = new Student({
        lastName: 'Kovalenko',
        firstName: 'Olena',
        course: 3,
        studentID: 'ST002',
        dateOfBirth: '22.04.2002'
      });

      await studentService.saveStudent(student);
      const students = await studentService.loadStudents();

      expect(students).toHaveLength(1);
      expect(students[0].studentID).toBe('ST002');
    });
  });

  describe('saveStudents', () => {
    test('should save multiple students to repository', async () => {
      const students = [
        new Student({
          lastName: 'Shevchenko',
          firstName: 'Taras',
          course: 4,
          studentID: 'ST001',
          dateOfBirth: '15.03.2001'
        }),
        new Student({
          lastName: 'Kovalenko',
          firstName: 'Olena',
          course: 3,
          studentID: 'ST002',
          dateOfBirth: '22.04.2002'
        })
      ];

      await studentService.saveStudents(students);
      const loadedStudents = await studentService.loadStudents();

      expect(loadedStudents).toHaveLength(2);
    });
  });

  describe('count4thYearSpringBornStudents', () => {
    test('should count 4th year spring-born students correctly', async () => {
      const students = [
        new Student({
          lastName: 'Shevchenko',
          firstName: 'Taras',
          course: 4,
          studentID: 'ST001',
          dateOfBirth: '15.03.2001'
        }),
        new Student({
          lastName: 'Kovalenko',
          firstName: 'Olena',
          course: 4,
          studentID: 'ST002',
          dateOfBirth: '22.04.2001'
        }),
        new Student({
          lastName: 'Petrenko',
          firstName: 'Ivan',
          course: 4,
          studentID: 'ST003',
          dateOfBirth: '10.07.2001'
        }),
        new Student({
          lastName: 'Bondarenko',
          firstName: 'Maria',
          course: 3,
          studentID: 'ST004',
          dateOfBirth: '05.05.2002'
        })
      ];
      await studentService.saveStudents(students);

      const count = await studentService.count4thYearSpringBornStudents();

      expect(count).toBe(2);
    });

    test('should return 0 when no matching students', async () => {
      const students = [
        new Student({
          lastName: 'Petrenko',
          firstName: 'Ivan',
          course: 3,
          studentID: 'ST003',
          dateOfBirth: '10.07.2001'
        })
      ];
      await studentService.saveStudents(students);

      const count = await studentService.count4thYearSpringBornStudents();

      expect(count).toBe(0);
    });
  });

  describe('get4thYearSpringBornStudents', () => {
    test('should return 4th year spring-born students', async () => {
      const students = [
        new Student({
          lastName: 'Shevchenko',
          firstName: 'Taras',
          course: 4,
          studentID: 'ST001',
          dateOfBirth: '15.03.2001'
        }),
        new Student({
          lastName: 'Kovalenko',
          firstName: 'Olena',
          course: 4,
          studentID: 'ST002',
          dateOfBirth: '22.04.2001'
        }),
        new Student({
          lastName: 'Petrenko',
          firstName: 'Ivan',
          course: 4,
          studentID: 'ST003',
          dateOfBirth: '10.07.2001'
        })
      ];
      await studentService.saveStudents(students);

      const result = await studentService.get4thYearSpringBornStudents();

      expect(result).toHaveLength(2);
      expect(result[0].getFullName()).toBe('Taras Shevchenko');
      expect(result[1].getFullName()).toBe('Olena Kovalenko');
    });
  });

  describe('checkBirthdays', () => {
    test('should return notifications for students with birthday', async () => {
      const students = [
        new Student({
          lastName: 'Shevchenko',
          firstName: 'Taras',
          course: 4,
          studentID: 'ST001',
          dateOfBirth: '15.03.2001'
        }),
        new Student({
          lastName: 'Kovalenko',
          firstName: 'Olena',
          course: 4,
          studentID: 'ST002',
          dateOfBirth: '22.04.2001'
        })
      ];
      await studentService.saveStudents(students);
      const testDate = new Date(2025, 2, 15);

      const notifications = await studentService.checkBirthdays(testDate);

      expect(notifications).toHaveLength(1);
      expect(notifications[0]).toContain('Taras Shevchenko');
      expect(notifications[0]).toContain('24 years old');
    });

    test('should return empty array when no birthdays', async () => {
      const students = [
        new Student({
          lastName: 'Shevchenko',
          firstName: 'Taras',
          course: 4,
          studentID: 'ST001',
          dateOfBirth: '15.03.2001'
        })
      ];
      await studentService.saveStudents(students);
      const testDate = new Date(2025, 2, 16);

      const notifications = await studentService.checkBirthdays(testDate);

      expect(notifications).toHaveLength(0);
    });
  });

  describe('getStudentById', () => {
    test('should return student when found', async () => {
      const student = new Student({
        lastName: 'Shevchenko',
        firstName: 'Taras',
        course: 4,
        studentID: 'ST001',
        dateOfBirth: '15.03.2001'
      });
      await studentService.saveStudent(student);

      const result = await studentService.getStudentById('ST001');

      expect(result).not.toBeNull();
      expect(result?.getFullName()).toBe('Taras Shevchenko');
    });

    test('should return null when student not found', async () => {
      const result = await studentService.getStudentById('NONEXISTENT');

      expect(result).toBeNull();
    });
  });

  describe('deleteStudent', () => {
    test('should delete student from repository', async () => {
      const student = new Student({
        lastName: 'Shevchenko',
        firstName: 'Taras',
        course: 4,
        studentID: 'ST001',
        dateOfBirth: '15.03.2001'
      });
      await studentService.saveStudent(student);

      await studentService.deleteStudent('ST001');
      const students = await studentService.loadStudents();

      expect(students).toHaveLength(0);
    });
  });

  describe('updateStudent', () => {
    test('should update student in repository', async () => {
      const student = new Student({
        lastName: 'Shevchenko',
        firstName: 'Taras',
        course: 4,
        studentID: 'ST001',
        dateOfBirth: '15.03.2001'
      });
      await studentService.saveStudent(student);
      student.promoteToNextCourse();

      await studentService.updateStudent(student);
      const updated = await studentService.getStudentById('ST001');

      expect(updated?.course).toBe(5);
    });
  });
});