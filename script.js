const requestURL = 'https://jsonplaceholder.typicode.com/users';
async function fetchAndDisplayUsers() {
    try {
        const response = await fetch(requestURL);
        const users = await response.json();
        const userList  = document.querySelector("#usersList");
        users.forEach(user => {
            const listItem = document.createElement("li");
            listItem.textContent = `${user.id}. ${user.name}, ${user.username}`;
            userList.appendChild(listItem);
        })
    } catch (error) {
        throw new Error("error by server:", error);
    }
}
fetchAndDisplayUsers()

async function sendUserData() {
    const createUserList=document.querySelector("#createdUsers");
    if (!createUserList) {
        console.error('element with id "createdUsersList"is not found');
        return;
    }
    const usersToCreate=[
        {name:"vlad",age:26},
        {name:"artem",age:60},
        {name:"anna",age:19},
        {name:"sara",age:16},
    ]
    for(const body of usersToCreate){
        try{
            const response = await fetch(requestURL,{
                    method:'POST',
                    headers: {
                        'Content-Type':'application/json',
                    },
                    body: JSON.stringify(body)
            })
            const data= await response.json();
            console.log('creare users:',data);
            const listItem = document.createElement("li");
            listItem.textContent=`name:${data.name},age:${data.age},Id:${data.id}`;
            createUserList.appendChild(listItem);
        }catch(error){
            console.error("error by sending info:", error);
    } 
    }
}
sendUserData();