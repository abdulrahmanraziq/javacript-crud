const API_URL = 'https://6637119b288fedf6937f52ed.mockapi.io/users'

function constructTable(data){
let tbody = document.getElementById('tbody');
tbody.innerHTML = "";

data.forEach((item) => {
    let tr = document.createElement('tr');
    tr.innerHTML = `<td>${item.id}</td> 
    <td>${item.name}</td> 
    <td>${item.email}</td> 
    <td>${item.mobile}</td> 
    <td>
    <label class="switch">
  <input type="checkbox" ${item.status ? 'checked' :''} onchange="toggleUser(${item.id}, ${item.status})">
  <span class="slider round"></span>
</label>
    </td>
    <td>
    <button type="button" class="btn btn-primary" onclick="onNavigate(${item.id})">Edit</button>
    <button type="button" class="btn btn-danger" onclick="onDelete(${item.id})">Delete</button>
    </td>
    `
    tbody.appendChild(tr)
})

}


function onNavigate(id){
    window.location.href = `./../HTML/view.html?id=${id}`
}

async function onDelete(id){
    try{
        let deleteData = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });
        if(deleteData.status === 200){
            fetchData()
        }
        else{
            alert(`${res.status} - ${res.statusText}`)
        }

    }

    catch(error){
        console.error(error)
    }
}

async  function toggleUser(id, status){
    console.log('status:', status)
    try{
        let toggleData = await fetch(`${API_URL}/${id}`, {
            headers: {
                "Content-Type": "application/json",
              },
            method: 'PUT',

            body: JSON.stringify({status: status ? false : true}),
        });

        if(toggleData.status === 200){
            fetchData()
        }

        else{
            alert(`${res.status} - ${res.statusText}`)
        }

    }

    catch(error){
        console.error(error)
    }

}


async function fetchData(){
    try{
        let value = await fetch(API_URL, {
            headers: {
                "Content-Type": "application/json",
              },
              method: "GET",
        })
    
        if(value.status === 200){
            let data = await value.json();
            constructTable(data)
        }

        else{
            alert(`${res.status} - ${res.statusText}`)
        }
        
        
    }
    
    catch(error){
        console.log(error)
    }
}



fetchData()