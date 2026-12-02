document.addEventListener("DOMContentLoaded", function(){
    const form = document.getElementById("frm")


form.addEventListener("submit", function(event){
   const Nom= document.getElementById("user").value.trim()
   const Password= document.getElementById("pass").value.trim()
   const Address= document.getElementById("add").value.trim()
   const Email= document.getElementById("em").value.trim()

    if (Nom ==="" || Password ==="" || Address==="" || Email===""){
        alert("fill all the form")
        event.preventDefault();
        return;
    }



    const confirmation = confirm("Do you want to continue ?");
    if (!confirmation) {
      event.preventDefault();
    }
})

})
