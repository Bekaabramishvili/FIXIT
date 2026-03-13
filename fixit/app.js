function searchWorker(){

let search=document
.getElementById("search")
.value
.toLowerCase()

let results=document
.getElementById("results")

results.innerHTML=""

workers.forEach(w=>{

if(w.job.toLowerCase().includes(search)){

let status=w.online
?'<p class="online">Online</p>'
:'<p class="offline">Offline</p>'

results.innerHTML+=`

<div class="worker">

<img src="${w.photo}">

<h3>${w.name}</h3>

<p>${w.job}</p>

<p>⭐ ${w.rating}</p>

<p>პროექტები: ${w.projects}</p>

${status}

</div>

`

}

})

}