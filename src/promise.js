// let flag=0;
// let promise=new Promise((resolve,reject)=>{
//     if(flag){
//         resolve("Successfull");
//     }
//     else{
//         reject("Error Occured");
//     }
// })

fetch("https://jsonplaceholder.typicode.com/users")
.then(res=>res.json())
.then(data=>data.forEach(e =>console.log("Name->",e.name," Username->",e.username)))
.catch(rej=>console.log(rej))