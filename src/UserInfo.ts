export class UserInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: number;
  gender: string;
  subject: string;
  resume: File;
  url: string;
  course: number;
  about: string;

  constructor(
    firstName: string,
    lastName: string,
    email: string,
    phone: number,
    gender: string,
    subject: string,
    resume: File,
    url: string,
    course: number,
    about: string
  ) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.email = email;
    this.phone = phone;
    this.gender = gender;
    this.subject = subject;
    this.resume = resume;
    this.url = url;
    this.course = course;
    this.about = about;
  }
}
