function saveWorkers(){

localStorage.setItem(
"workers",
JSON.stringify(workers)
)

}

function loadWorkers(){

let data=localStorage.getItem("workers")

if(data){

workers=JSON.parse(data)

}

}

loadWorkers()

