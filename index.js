// the api to day is these https://jsonplaceholder.typicode.com/users
// async/await

async function fetchData(userId){
    try {
      console.log("fetching data:", userId)
        // 1 make api request

        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
        // 2 check if the request is succesful

        if (!response.ok){
            throw new Error('HTTP error! status: ${response.status}');
        }

        // parse the Json response

        const data = await response.json();

        // return
        return data
    } catch (error) {  

      console.log("error fetching user data:", Error)
      return null; 
    }
}
async function displayUser(){
    const user = await fetchData(2);
    if (user){
        console.log("User Name",user.name)
        console.log("user Email",user.email)
    } else{console.log("User not found");
}
}
displayUser()