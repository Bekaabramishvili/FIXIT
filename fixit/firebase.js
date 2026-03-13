const firebaseConfig={

apiKey:"YOUR_KEY",
authDomain:"YOUR_DOMAIN",
projectId:"YOUR_PROJECT"

}

firebase.initializeApp(firebaseConfig)

const auth=firebase.auth()
const db=firebase.firestore()

function register(){

let email=document
.getElementById("email").value

let password=document
.getElementById("password").value

auth.createUserWithEmailAndPassword(
email,
password
)

}

function login(){

let email=document
.getElementById("email").value

let password=document
.getElementById("password").value

auth.signInWithEmailAndPassword(
email,
password
)

}