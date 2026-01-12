// document.addEventListener("DOMContentLoaded", () => {

//   const modal = document.getElementById("authModal");
//   const openAuth = document.getElementById("openAuth");
//   const closeAuth = document.getElementById("closeAuth");

//   const authWrapper = document.querySelector(".auth-wrapper");
//   const registerTrigger = document.querySelector(".register-trigger");
//   const loginTrigger = document.querySelector(".login-trigger");

//   openAuth.onclick = e => {
//     e.preventDefault();
//     modal.classList.add("active");
//   };

//   closeAuth.onclick = () => modal.classList.remove("active");

//   modal.onclick = e => {
//     if (e.target === modal) modal.classList.remove("active");
//   };

//   registerTrigger.onclick = e => {
//     e.preventDefault();
//     authWrapper.classList.add("toggled");
//   };

//   loginTrigger.onclick = e => {
//     e.preventDefault();
//     authWrapper.classList.remove("toggled");
//   };

//   document.querySelector(".signup .submit-button").onclick = async () => {
//     const isim = document.querySelector(".reguser").value.trim();
//     const familya = document.querySelector(".regusername").value.trim();
//     const nomer = document.querySelector(".regnumber").value.trim();

//     if (!isim || !familya || !nomer) {
//       alert("Hammasini to‘ldir");
//       return;
//     }

//     await fetch("http://localhost:3001/users", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ isim, familya, nomer })
//     });

//     alert("Ro‘yxatdan o‘tdingiz");
//     document.querySelector(".signup form").reset();
//   };

//   // ================= LOGIN =================
//   const phoneInput = document.querySelector(".signin input");
//   const sendBtn = document.querySelector(".signin button:nth-of-type(1)");
//   const codeWrapper = document.querySelector(".code-wrapper");
//   const codeInput = codeWrapper.querySelector("input");
//   const loginBtn = document.querySelector(".signin button:nth-of-type(2)");

//   const BOT_TOKEN = "BOT_TOKEN";
//   const CHAT_ID = "CHAT_ID";
//   let secretCode = null;

//   sendBtn.onclick = async () => {
//     const phone = phoneInput.value.trim();
//     if (!phone) return alert("Nomer yoz");

//     const res = await fetch("http://localhost:3001/users");
//     const users = await res.json();
//     const user = users.find(u => u.nomer === phone);

//     if (!user) return alert("Ro‘yxatdan o‘tmagan");

//     secretCode = Math.floor(100000 + Math.random() * 900000);

//     await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({
//         chat_id: CHAT_ID,
//         text: `Login kodi: ${secretCode}`
//       })
//     });

//     alert("Kod yuborildi");
//     codeWrapper.classList.remove("hidden");
//   };

//   loginBtn.onclick = () => {
//     if (codeInput.value === String(secretCode)) {
//       alert("Muvaffaqiyatli kirdingiz");
//       modal.classList.remove("active");
//       secretCode = null;
//       codeWrapper.classList.add("hidden");
//     } else {
//       alert("Kod noto‘g‘ri");
//     }
//   };
// });
