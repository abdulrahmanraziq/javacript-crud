const API_URL = "https://6637119b288fedf6937f52ed.mockapi.io/users";

const myForms = document.getElementById("editForm");
let params = new URLSearchParams(document.location.search);
let id = params.get("id");

console.log(id)



myForms.addEventListener("submit", async(e) => {
    e.preventDefault();
    try{
        let data = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            mobile: document.getElementById('mobile').value,
            address: {
                state:document.getElementById('state').value,
                city: document.getElementById('city').value,
                zipcode: document.getElementById('zipcode').value
            }
        }

        let fetchData = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        if(fetchData.status === 200){
            window.location.href ="/"
        }
        
        else{
            alert(`${fetchData.status} - ${fetchData.statusText}`)
        }

    }
    catch(error){
        console.log(error)
    }
   

})


async function getData(){
    try{
        let data = await fetch(`${API_URL}/${id}`, {
            method: "GET",
            headers: {
                'Content-Type': 'application/json'
            }
        });
        let values = await data.json();
        console.log('values:', values)

        document.getElementById('name').value= values.name;
        document.getElementById('email').value = values.email;
        document.getElementById('mobile').value = values.mobile;
        document.getElementById('state').value = values.address.state;
        document.getElementById('city').value = values.address.city;
        document.getElementById('zipcode').value = values.address.zipcode;
    }
    catch(err){
        console.log(err)
    }
}

getData()