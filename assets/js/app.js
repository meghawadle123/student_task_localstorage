
let todoarr;
if(localStorage.getItem("stdarr")){
	stdarr=JSON.parse(localStorage.getItem("stdarr"))
}else{
	stdarr=[]
}
let stdform=document.getElementById("stdform");
let fnamecontrol=document.getElementById("fname");
let lnamecontrol=document.getElementById("lname");
let emailcontrol=document.getElementById("email");
let contactcontrol=document.getElementById("contact");
let Addbtn=document.getElementById("Addbtn");
let updatebtn=document.getElementById("updatebtn");
// function Snackbar(msg,value){
// 	Swal.fire({
// title:msg,
// timer:3000,
// icon:value
// 	})
// }
function createStd(arr){
let result=""
arr.forEach((ele,i)=>{
	result+=`<tr id="${ele.stdid}">
								<td>${i+1}</td>
								<td>${ele.fname}${ele.lname}</td>
								<td>${ele.email}</td>
								<td>${ele.contact}</td>
								<td>
                                
                                <i onclick="onEdit(this)" role="button" class="fa-solid fa-pen-to-square fa-2x text-success"></i>
                                </td>
                                <td>
                                <i onclick="onremove(this)" role="button" class="fa-solid fa-trash fa-2x fa-2x text-danger"></i>
                                
                                </td>
							</tr>`
});
let stdcontainer=document.getElementById("stdcontainer");
stdcontainer.innerHTML=result;
return result;
}
createStd(stdarr);


function onsubmit(ele){
ele.preventDefault();
let stdObj={
	lname:fnamecontrol.value,
	fname:lnamecontrol.value,
	email:emailcontrol.value,
	contact:contactcontrol.value,
	stdid:Date.now().toString()
}

stdarr.push(stdObj);
localStorage.setItem("stdarr",JSON.stringify(stdarr));
let tr=document.createElement("tr");
tr.id=stdObj.stdid;
tr.innerHTML=`<tr id="${ele.stdid}">
								<td>${stdarr.length}</td>
								<td>${stdObj.fname}${stdObj.lname}</td>
								<td>${stdObj.email}</td>
								<td>${stdObj.contact}</td>
								<td>
                                
                                <i onclick="onEdit(this)" role="button" class="fa-solid fa-pen-to-square fa-2x text-success"></i>
                                </td>
                                <td>
                                <i onclick="onremove(this)" role="button" class="fa-solid fa-trash fa-2x fa-2x text-danger"></i>
                                
                                </td>
							</tr>`
stdcontainer.append(tr)	;
stdform.reset();
Swal.fire({
    icon: 'success',
    title: 'Student Added',
    timer: 1500,
    
  });
}
stdform.addEventListener("submit",onsubmit);


function onremove(ele){
let remove_id=ele.closest("tr").id;
let getconfirm=confirm(`are u want to delete ${remove_id}`);
if(getconfirm){
	let getindex=stdarr.findIndex((t)=>t.stdid===remove_id);
	stdarr.splice(getindex,1);
	localStorage.setItem("stdarr",JSON.stringify(stdarr));
	ele.closest("tr").remove();
	Swal.fire({
      icon: 'success',
     title: 'Removed!',
     timer: 1500,
       });
}
}

function onEdit(ele){
let edit_id=ele.closest("tr").id;
localStorage.setItem("edit_id",edit_id)
let edit_obj=stdarr.find(t=>t.stdid===edit_id);
fnamecontrol.value = edit_obj.fname;
  lnamecontrol.value = edit_obj.lname;
  emailcontrol.value = edit_obj.email;
  contactcontrol.value = edit_obj.contact;
Addbtn.classList.add("d-none");
updatebtn.classList.remove("d-none")
}



function onupdate(ele){
let update_id=localStorage.getItem("edit_id");
localStorage.removeItem("edit_id");
let update_obj={
	stdid:update_id,
	fname:fnamecontrol.value,
	lname:lnamecontrol.value,
	email:emailcontrol.value,
	contact:contactcontrol.value
}
stdform.reset();
let getindex=stdarr.findIndex(t=>t.stdid===update_id);
stdarr[getindex]=update_obj;
localStorage.setItem("stdarr",JSON.stringify(stdarr)); 
 let tr=[...document.getElementById(update_id).children];
    tr[1].innerText=`${update_obj.fname} ${update_obj.lname}`
    tr[2].innerText=update_obj.email;
    tr[3].innerText=update_obj.contact;
    Addbtn.classList.remove("d-none");
  updatebtn.classList.add("d-none");

}
updatebtn.addEventListener("click",onupdate);



