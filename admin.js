async function fetchData(){
   let res= await fetch("http://localhost:3000/birds")
   try{
    if(!res){
        throw new Error("data not found");   
    }
    let data=await res.json()
    // console.log(data);
    showData(data)
   }catch(error){

   }
}

//show Data
function showData(data){
    let container=document.getElementById("container")
    let item=document.createElement("div")
    item.innerHTML=data.map(student=>{
        return`
        <h3>id: ${student.id}</h3>
        <p>name: ${student.name}</p>
        <img src="${student.image}">
        <button id='deletebtn${student.id}'>Delete</button>
        <button id='editbtn${student.id}'>Edit</button>

        `
    }).join("")
    container.appendChild(item)

    data.forEach(student => {
        let deletebtn=document.getElementById(`deletebtn${student.id}`)
        let editbtn=document.getElementById(`editbtn${student.id}`)
        deletebtn.onclick=()=>{
            deleteData(student.id)
        }
        editbtn.onclick=()=>{
            editData(student.id)
        }
    });
}

//Delete Data

async function deleteData(id){
    let res=await fetch(`http://localhost:3000/birds/${id}`,{"method":"DELETE"})
    try{
        if(!res){
            throw new Error("Data not deleted")
        }
        alert("Data successfully deleted")
    }catch(error){
        console.log(error);
        
    }

}
// Edit Data

async function editData(id){
    let studentId=document.getElementById("id")
    let studentName=document.getElementById("name")
    let image=document.getElementById("img")
    let res=await fetch(`http://localhost:3000/birds/${id}`)
    try{
        if(!res){
            throw new Error("data not getting")
        }
        let student=await res.json();
        studentId.value=student.id
        studentName.value=student.name
        image.value=student.img
    }catch(error){
        console.log(error);
        
    }
}

//Send Data

async function sendData(){
    let studentId=document.getElementById("id").value
    let name=document.getElementById("name").value
    let img=document.getElementById("img").value
    let obj={
        "name": name,
        "image": img

    }
    let URL =studentId?`http://localhost:3000/birds/${studentId}`: "http://localhost:3000/birds/";
    let studentmethod=studentId?"PUT":"POST";
    let res=await fetch (URL,{
        "method":studentmethod,
        "headers":{
            "content-Type":"application/json"
        },
        "body":JSON.stringify(obj)
    })
    try{
        if(!res){
            throw new Error("Data not updated");
        }
        alert("data updated successfully")
    }catch(error){
        console.log(error);   
    }

}

// fetchData()
document.addEventListener("DOMContentLoaded",fetchData)