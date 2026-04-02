import { v4 as uuidv4 } from "uuid";
export default function EnrollmentsDao(db) {
  function enrollUserInCourse(userId, courseId) {
    const { enrollments } = db;
    enrollments.push({ _id: uuidv4(), user: userId, course: courseId });
  }
  function unenrollUserFromCourse(userId, courseId) {
    db.enrollments = db.enrollments.filter(
      (e) => !(e.user === userId && e.course === courseId)
    );
  }
  function findCoursesForUser(userId) {
    const { courses, enrollments } = db;
    return courses.filter((course) =>
      enrollments.some((e) => e.user === userId && e.course === course._id)
    );
  }
  function isEnrolled(userId, courseId) {
    return db.enrollments.some((e) => e.user === userId && e.course === courseId);
  }
  return { enrollUserInCourse, unenrollUserFromCourse, findCoursesForUser, isEnrolled };
}
