document.addEventListener("DOMContentLoaded", function(){
    const form = document.getElementById("frm")


form.addEventListener("submit", function(event){
   const Nom= document.getElementById("user").value.trim()
   const Password= document.getElementById("pass").value.trim()

    if (Nom ==="" || Password ===""){
        alert("fill all the form")
        event.preventDefault();
        return;
    }


    const confirmation = confirm("Êtes-vous sûr de vouloir poursuivre ?");
    if (!confirmation) {
      event.preventDefault();
    }
})

})
