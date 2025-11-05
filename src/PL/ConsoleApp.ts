import { Student, StudentData } from '../BLL/Student';
import { StudentService } from '../BLL/StudentService';
import { FileDataRepository } from '../DAL/FileDataRepository';
import { Baker } from '../BLL/Baker';
import { Entrepreneur } from '../BLL/Entrepreneur';

class ConsoleApp {
  private studentService: StudentService;

  constructor() {
    const repository = new FileDataRepository<StudentData>('students.json');
    this.studentService = new StudentService(repository);
  }

  async run(): Promise<void> {
    console.log('Student Management System\n');

    try {
      await this.initializeSampleData();
      await this.demonstrateStudentOperations();

      this.demonstrateBakerOperations();
      this.demonstrateEntrepreneurOperations();
    } catch (error) {
      console.error('Error:', (error as Error).message);
    }
  }

  private async initializeSampleData(): Promise<void> {
    console.log('Initializing Sample Data');

    const students: Student[] = [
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
      }),
      new Student({
        lastName: 'Lysenko',
        firstName: 'Andriy',
        course: 4,
        studentID: 'ST005',
        dateOfBirth: '30.01.2001'
      })
    ];

    await this.studentService.saveStudents(students);
    console.log(`Saved ${students.length} students to file\n`);
  }

  private async demonstrateStudentOperations(): Promise<void> {
    console.log('Student Operations');

    const count = await this.studentService.count4thYearSpringBornStudents();
    console.log(`Number of 4th year students born in spring: ${count}`);

    const springStudents = await this.studentService.get4thYearSpringBornStudents();
    console.log('\nDetails of 4th year spring-born students:');
    springStudents.forEach(student => {
      console.log(`  - ${student.getFullName()}, Born: ${student.getDateOfBirth()}, Age: ${student.calculateAge()}`);
    });

    const testDate = new Date(2025, 2, 15); 
    const notifications = await this.studentService.checkBirthdays(testDate);
    console.log(`\nBirthday notifications for ${testDate.toDateString()}:`);
    if (notifications.length > 0) {
      notifications.forEach(notif => console.log(`${notif}`));
    } else {
      console.log('No birthdays today');
    }
    console.log();
  }

  private demonstrateBakerOperations(): void {
    console.log('Baker Operations');

    const baker = new Baker('John', 'Smith', 5);
    console.log(`Created: ${baker.getFullName()}, Experience: ${baker.getExperience()} years`);

    const cake1 = baker.prepareCake(['flour', 'sugar', 'eggs', 'butter', 'vanilla']);
    console.log(cake1);

    const cake2 = baker.prepareCake(['chocolate', 'flour', 'eggs', 'milk']);
    console.log(cake2);

    const jumpResult = baker.jumpWithParachute(3000);
    console.log(jumpResult);
    console.log();
  }

  private demonstrateEntrepreneurOperations(): void {
    console.log('Entrepreneur Operations');

    const entrepreneur = new Entrepreneur('Emily', 'Johnson', 'Sweet Dreams Bakery', 1000);
    console.log(`Created: ${entrepreneur.getFullName()}`);
    console.log(`Initial revenue: $${entrepreneur.getRevenue()}`);

    const cake1 = entrepreneur.prepareCake(['flour', 'sugar', 'eggs', 'strawberry']);
    console.log(cake1);

    const cake2 = entrepreneur.prepareCake(['chocolate', 'flour', 'butter', 'vanilla', 'milk']);
    console.log(cake2);

    console.log(`Current revenue: $${entrepreneur.getRevenue()}`);

    const jumpResult = entrepreneur.jumpWithParachute(2500);
    console.log(jumpResult);
    console.log();
  }
}

const app = new ConsoleApp();
app.run().catch(console.error);