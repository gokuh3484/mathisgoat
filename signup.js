// signup.js

import { auth } from "./firebase-config.js";
import {
  createUserWithEmailAndPassword,
  sendEmailVerification
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const form = document.getElementById("signupForm");
const status = document.getElementById("signupStatus");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  status.textContent = "Creating account...";

  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);

    await sendEmailVerification(userCredential.user);

    status.innerHTML = `
      Account created! Verification email sent to <b>${email}</b>.
      <br><br>
      Please verify before logging in.
    `;

    form.reset();
  } catch (error) {
    console.error(error);
    status.textContent = error.message;
  }
});
