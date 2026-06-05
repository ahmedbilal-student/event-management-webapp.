let events = [
{
    name:"Workshop",
    date:"2026-06-20",
    description:"HTML CSS Workshop"
},
{
    name:"Seminar",
    date:"2025-01-01",
    description:"Past Event"
}
];

function showEvents(list = events){

    let output = "";

    list.forEach((event,index)=>{

        let cls = "";

        if(new Date(event.date) < new Date()){
            cls = "past";
        }

        output += `
        <div class="card ${cls}">
            <h3>${event.name}</h3>
            <p>${event.date}</p>
            <p>${event.description}</p>
            <button onclick="deleteEvent(${index})">
            Delete
            </button>
        </div>
        `;
    });

    document.getElementById("eventList").innerHTML = output;
}

function deleteEvent(index){
    events.splice(index,1);
    showEvents();
}

document.getElementById("eventForm").addEventListener("submit",function(e){

    e.preventDefault();

    let name = document.getElementById("name").value;
    let date = document.getElementById("date").value;
    let description = document.getElementById("description").value;

    if(name==="" || date==="" || description===""){
        document.getElementById("warning").innerText =
        "All fields are required";
        return;
    }

    document.getElementById("warning").innerText = "";

    events.push({
        name:name,
        date:date,
        description:description
    });

    events.sort((a,b)=>
    new Date(a.date)-new Date(b.date));

    showEvents();

    this.reset();
});

document.getElementById("search").addEventListener("keyup",function(){

    let value = this.value.toLowerCase();

    let filtered = events.filter(event =>
    event.name.toLowerCase().includes(value) ||
    event.date.includes(value));

    showEvents(filtered);
});

showEvents();