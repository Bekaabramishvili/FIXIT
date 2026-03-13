function generateStars(rating){

let stars=""

for(let i=0;i<rating;i++){

stars+="⭐"

}

return stars

}

function searchWorker(){

let search=document
.getElementById("search")
.value
.toLowerCase()

let results=document
.getElementById("results")

results.innerHTML=""

workers.forEach(worker=>{

if(worker.job.toLowerCase().includes(search)){

let reviewsHTML=""

worker.reviews.forEach(r=>{
reviewsHTML+=`<p>💬 ${r}</p>`
})

results.innerHTML+=`

<div class="worker">

<img src="${worker.photo}">

<h3>${worker.name}</h3>

<p>${worker.job}</p>

<p class="stars">
${generateStars(worker.rating)}
</p>

<p>პროექტები: ${worker.projects}</p>

${reviewsHTML}

<button onclick="callCenter()">
📞 დარეკვა
</button>

<button onclick="orderService('${worker.name}')">
🧾 შეკვეთა
</button>

</div>

`

}

})

}

function callCenter(){

window.location.href="tel:+995593333360"

}

function orderService(name){

alert("შეკვეთა გაიგზავნა: "+name)

}

function openRegister(){

document
.getElementById("registerModal")
.style.display="block"

}

function closeRegister(){

document
.getElementById("registerModal")
.style.display="none"

}

function registerWorker(){

let name=
document.getElementById("regName").value

let job=
document.getElementById("regJob").value

let phone=
document.getElementById("regPhone").value

let photo=
document.getElementById("regPhoto").value

workers.push({

name:name,
job:job,
phone:phone,
rating:5,
projects:0,
photo:photo,
reviews:[]

})

saveWorkers()

alert("რეგისტრაცია წარმატებულია")

closeRegister()

}

function aiHelp(){

let text=
document.getElementById("aiInput")
.value.toLowerCase()

let result=
document.getElementById("aiResult")

if(text.includes("წყალი") || text.includes("ონკანი")){

result.innerText="AI გირჩევს პლამერს"

document.getElementById("search").value="პლამერი"

searchWorker()

}

else if(text.includes("დენი")){

result.innerText="AI გირჩევს ელექტრიკოსს"

document.getElementById("search").value="ელექტრიკოსი"

searchWorker()

}

else{

result.innerText="AI ვერ მიხვდა პრობლემას"

}

}

