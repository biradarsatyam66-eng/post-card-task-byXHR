const cl = console.log;

const Base_URL = `https://jsonplaceholder.typicode.com`

const Post_URL = `${Base_URL}/posts`

const spinner = document.getElementById('spinner');
const postConatiner = document.getElementById('postConatiner');
const postForm = document.getElementById('postForm')
const titleControl = document.getElementById('title');
const bodyControl = document.getElementById('body');
const userIdControl = document.getElementById('userId');
const addBtn = document.getElementById('addBtn');
const updateBtn = document.getElementById('updateBtn');addBtn


function CreateCards(arr){
    let result = ''
    arr.forEach(post => {
        result += `
            <div class="col-md-3 mb-2" id="${post.id}">
                    <div class="card h-100">

                        <div class="card-header">
                            <h3>${post.title}</h3>
                        </div>

                        <div class="card-body">
                            <p>${post.body}</p>
                        </div>

                        <div class="card-footer  d-flex justify-content-between">
                            <button onclick='onEdit(this)' class="btn btn-outline-primary btn-sm">Edit</button>
                            <button onclick='onRemove(this)' class="btn btn-outline-danger btn-sm">Delete</button>
                        </div>

                    </div>
            </div>
        `
    });
    postConatiner.innerHTML = result
}




function fetchpost(){
    let xhr = new XMLHttpRequest();

    xhr.open('GET', Post_URL)

    xhr.send(null)

    xhr.onload = function(){
        if(xhr.status >= 200 && xhr.status <= 299){
        let data = JSON.parse(xhr.response)
        CreateCards(data)
        }else{
            // snackbar
        }
    }
};

fetchpost();


function onPostSubmit(eve){
    spinner.classList.remove('d-none')
    eve.preventDefault();

    let Post_Obj = {
        title : titleControl.value,
        body : bodyControl.value,
        userId : userIdControl.value 
    }
    cl(Post_Obj)

    let xhr = new XMLHttpRequest();

    xhr.open('POST', Post_URL)

    xhr.send(JSON.stringify(Post_Obj))

    xhr.onload = function(){
        if(xhr.status >= 200 && xhr.status <= 299){
        let data =JSON.parse( xhr.response)

        let col = document.createElement('div')  
        col.className = 'col-md-3 mb-2'
        col.id = data.id

        col.innerHTML = `
            <div class="card h-100">

                    <div class="card-header">
                            <h3>${Post_Obj.title}</h3>
                    </div>

                    <div class="card-body">
                            <p>${Post_Obj.body}</p>
                    </div>

                    <div class="card-footer  d-flex justify-content-between">
                            <button onclick='onEdit(this)' class="btn btn-outline-primary btn-sm">Edit</button>
                            <button onclick='onRemove(this)' class="btn btn-outline-danger btn-sm">Delete</button>
                    </div>

            </div>
        `
        postForm.reset()
        postConatiner.prepend(col)

        }else{
            // snackbar
        }
        spinner.classList.add('d-none')
    }

}


function onEdit(ele){
    spinner.classList.remove('d-none')

    let Edit_Id = ele.closest('.col-md-3').id
    localStorage.setItem('Edit_Id', Edit_Id)

    let EDIT_URL = `${Base_URL}/posts/${Edit_Id}`

    let xhr = new XMLHttpRequest()

    xhr.open('GET',EDIT_URL)

    xhr.send(null)

    xhr.onload = function(){
        if(xhr.status >= 200 && xhr.status <= 299){
            let EDIT_OBJ = JSON.parse(xhr.response)
            titleControl.value = EDIT_OBJ.title
            bodyControl.value = EDIT_OBJ.body
            userIdControl.value = EDIT_OBJ.userId

            addBtn.classList.add('d-none')
            updateBtn.classList.remove('d-none')
        }else{

        }
        spinner.classList.add('d-none')
    }
}


function onPostUpdate(){
    spinner.classList.remove('d-none')

    let UPDATE_ID = localStorage.getItem('Edit_Id');
    let UPDATE_URL = `${Base_URL}/posts/${UPDATE_ID}`

    let UPDATE_OBJ ={
        title : titleControl.value,
        body : bodyControl.value,
        userId : userIdControl.value,
        id : UPDATE_ID
    }

    let xhr = new XMLHttpRequest()

    xhr.open('PATCH', UPDATE_URL)

    xhr.send(JSON.stringify(UPDATE_OBJ))

    xhr.onload = function(){
        if(xhr.status >= 200 && xhr.status <= 299){
            let res = JSON.parse(xhr.response)
            cl(res)

            let col = document.getElementById(UPDATE_ID)
            let h3 = col.querySelector('.card-header h3')
            h3.innerText = UPDATE_OBJ.title
            let p = col.querySelector('.card-body p')
            p.innerText = UPDATE_OBJ.body

            addBtn.classList.remove('d-none')
            updateBtn.classList.add('d-none')

            postForm.reset()
        }else{

        }
        spinner.classList.add('d-none')
    }
}


function onRemove(ele){
    spinner.classList.remove('d-none')

    let REMOVE_Id = ele.closest('.col-md-3').id

    let REMOVE_URL = `${Base_URL}/posts/${REMOVE_Id}`

    let xhr = new XMLHttpRequest()

    xhr.open('DELETE', REMOVE_URL)

    xhr.send(null)

    xhr.onload = function(){
        if(xhr.status >= 200 && xhr.status <= 299){
           let res = ele.closest('.col-md-3').remove()
        }else{

        }
        spinner.classList.add('d-none')
    }
}




postForm.addEventListener('submit', onPostSubmit);
updateBtn.addEventListener('click', onPostUpdate);