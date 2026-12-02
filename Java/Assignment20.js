const cToF = c => c*9/5+32;
const fToC = f => (f-32)*5/32;
console.log(cToF(25));
console.log(fToC(77));

const login = (username = "guest",password = "1234") =>
(
    username =="guest" && password == "1234"
)
?
"Access Granted" : "Access Denied";
console.log(login());
console.log(login("guest","1234"));
console.log(login("Admin","1234"));
