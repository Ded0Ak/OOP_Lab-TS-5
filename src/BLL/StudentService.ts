import { Student, StudentData } from './Student';
import { IDataRepository } from '../DAL/IDataRepository';

export class StudentService {
  private repository: IDataRepository<StudentData>;

  constructor(repository: IDataRepository<StudentData>) {
    this.repository = repository;
  }

  async loadStudents(): Promise<Student[]> {
    const data = await this.repository.getAll();
    return data.map(studentData => Student.fromJSON(studentData));
  }

  async saveStudent(student: Student): Promise<void> {
    await this.repository.save(student.toJSON());
  }

  async saveStudents(students: Student[]): Promise<void> {
    const data = students.map(s => s.toJSON());
    await this.repository.saveAll(data);
  }

  async count4thYearSpringBornStudents(): Promise<number> {
    const students = await this.loadStudents();
    return students.filter(student => 
      student.course === 4 && student.isBornInSpring()
    ).length;
  }

  async get4thYearSpringBornStudents(): Promise<Student[]> {
    const students = await this.loadStudents();
    return students.filter(student => 
      student.course === 4 && student.isBornInSpring()
    );
  }

  async checkBirthdays(currentDate: Date = new Date()): Promise<string[]> {
    const students = await this.loadStudents();
    const notifications: string[] = [];

    for (const student of students) {
      const notification = student.celebrateBirthday(currentDate);
      if (notification) {
        notifications.push(notification);
      }
    }

    return notifications;
  }

  async getStudentById(id: string): Promise<Student | null> {
    const data = await this.repository.getById(id);
    return data ? Student.fromJSON(data) : null;
  }

  async deleteStudent(id: string): Promise<void> {
    await this.repository.delete(id);
  }

  async updateStudent(student: Student): Promise<void> {
    await this.repository.update(student.studentID, student.toJSON());
  }
}