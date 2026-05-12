export default function validateForm(data) {

  const errors = {};

  // Name
  if (!data.name || data.name.trim() === "") {
    errors.name = "Name is required";
  }

  // Email
  if (!data.email || data.email.trim() === "") {
    errors.email = "Email is required";
  } else if (
    !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(data.email)
  ) {
    errors.email = "Invalid email address";
  }

  // Password
  if (!data.password || data.password.length < 6) {
    errors.password =
      "Password must be at least 6 characters";
  }

  return errors;
}