function createData(){
   fetch("https://my-data-vault-default-rtdb.firebaseio.com/my-data-vault.json",
    {method:"POST",body:JSON.stringify({
           name:"krishna",
           rollno:501
    })
})
.then((res)=>res.json())
.then((data)=>console.log("Data is added",data))
}
function GetData(){// similar to post
 fetch("https://my-data-vault-default-rtdb.firebaseio.com/my-data-vault.json",{methos:"GET"})
 .then((res)=>res.json())
.then((data)=>console.log("get the data",data))
}
function UpdateData(){
     // update same like "put" but put update fully and patch update patially(sigle element updation)
      fetch("https://my-data-vault-default-rtdb.firebaseio.com/my-data-vault/-OfUSiXCaZ3DnblO-ZSR.json", { method:"PUT",
        body:JSON.stringify({
            name:"Radha",rollno:504

        })
      })
    
}
function DeleteData(){
 fetch("https://my-data-vault-default-rtdb.firebaseio.com/my-data-vault/-OfUSiXCaZ3DnblO-ZSR.json",{method:"DELETE"})
 .then((res)=>res.json())
 .then((data)=>console.log("data deleted",data))
}