// login.js

import { auth } from "./firebase-config.js";
import {
  signInWithEmailAndPassword,
  sendEmailVerification
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const form = document.getElementById("loginForm");
const status = document.getElementById("loginStatus");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  status.textContent = "Logging in...";

  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    if (!user.emailVerified) {
      status.innerHTML = `
        Your email is not verified yet.  
        <button id="resendVerify">Resend Verification Email</button>
      `;

      document.getElementById("resendVerify").onclick = async () => {
        await sendEmailVerification(user);
        status.textContent = "Verification email has been resent!";
      };

      return;
    }

    // Store in local storage for navbar display
    localStorage.setItem("nexus_user", JSON.stringify({
      uid: user.uid,
      email: user.email
    }));

    sessionStorage.setItem("nexus_session_active", "true");

    // Redirect after login
    window.location.href = "chat.html";

  } catch (error) {
    console.error(error);
    status.textContent = error.message;
  }
});
