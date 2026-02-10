import type React from "react";
import "./App.css";
import { UserInfo } from "./UserInfo";
import { useState } from "react";

const App = () => {
  const [userInfo, setUserInfo] = useState<UserInfo | null>();
  const [subject, setSubject] = useState({
    english: true,
    maths: false,
    physics: false
  });
  const [course, setCourse] = useState<string>("");
  const [resume, setResume] = useState<File | null>(null);

  const handleSubjectChange = (subject: string) => {
    setSubject((prev) => ({
      ...prev,
      [subject as keyof typeof prev]: !prev[subject as keyof typeof prev]
    }));
  }

  const handleResume = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) 
      setResume(e.target.files[0])
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    const formDataObj = Object.fromEntries(formData.entries());

    const userInfo = new UserInfo(
      formDataObj.firstName as string,
      formDataObj.lastName as string,
      formDataObj.email as string,
      Number(formDataObj.phone),
      formDataObj.gender as string,
      JSON.stringify(subject),
      resume as File,
      formDataObj.url as string,
      Number(course),
      formDataObj.about as string
    );

    setUserInfo(userInfo);
  }

  return (
    <>
      <div className="App">
        <h1>React form</h1>
        <fieldset>
          <form onSubmit={handleSubmit}>
            <label htmlFor="firstName">First name*</label>
            <input name="firstName" id="firstName" type="text" placeholder="Enter first name" />

            <label htmlFor="lastName">Last name*</label>
            <input type="text" name="lastName" id="lastName" placeholder="Enter last name" />

            <label htmlFor="email">Email*</label>
            <input type="email" name="email" id="email" placeholder="Enter email" />

            <label htmlFor="phone">Contact*</label>
            <input type="tel" name="phone" id="phone" placeholder="Enter phone number" />

            <label htmlFor="gender">Gender</label>
            <input type="radio" name="gender" id="male" value="male" checked />Male
            <input type="radio" name="gender" id="female" value="female" />Female
            <input type="radio" name="gender" id="other" value="other" />Other

            <label htmlFor="subject">Best subject</label>
            <input type="checkbox" name="subject" id="english" checked={subject.english === true} onChange={() => handleSubjectChange("english")} />English
            <input type="checkbox" name="subject" id="maths" checked={subject.maths === true} onChange={() => handleSubjectChange("maths")} />Maths
            <input type="checkbox" name="subject" id="Physics" checked={subject.physics === true} onChange={() => handleSubjectChange("physics")} />Physics

            <label htmlFor="resume">Upload resume*</label>
            <input type="file" name="resume" id="resume" onChange={handleResume}></input>

            <label htmlFor="url">URL</label>
            <input type="url" name="url" id="url" placeholder="Enter linkdin link" />

            <label htmlFor="course">Select your choice</label>
            <select name="course" id="course" value={course} onChange={(e) => setCourse(e.target.value) }>
              <option value="" disabled>Select one option</option>
              <optgroup label="Beginners">
                <option value="1">HTML</option>
                <option value="2">CSS</option>
                <option value="3">Javascript</option>
              </optgroup>
              <optgroup label="Advance">
                <option value="4">React</option>
                <option value="5">Node</option>
                <option value="6">Express</option>
              </optgroup>
            </select>

            <label htmlFor="about">About</label>
            <textarea name="about" id="about" cols={30} rows={10} placeholder="About yourself"></textarea>

            <button type="reset" value="reset">Reset</button>
            <button type="submit" value="submit">Submit</button>
          </form>
        </fieldset>
      </div>

      {userInfo && (
        <div className="App">
          <div style={{ wordWrap: "break-word", overflowWrap: "break-word", whiteSpace: "pre-wrap", maxWidth: "100%" }}>
            <p>First Name: {userInfo.firstName}</p>
            <p>Last Name: {userInfo.lastName}</p>
            <p>Email: {userInfo.email}</p>
            <p>Phone: {userInfo.phone}</p>
            <p>Gender: {userInfo.gender}</p>
            <p>Subject: {userInfo.subject}</p>
            <p>Resume: {userInfo.resume.name}</p>
            <p>URL: {userInfo.url}</p>
            <p>Course: {userInfo.course}</p>
            <p>About: {userInfo.about}</p>
          </div>
        </div>
      )}
    </>
  )
}
export default App