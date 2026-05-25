// fetch('http://localhost:8900/server2/allusers')
// .then((res) => {
//    return res.json()
// })
// .then((data) => {
//     console.log(data)
// })
// .catch(err => {
//     console.error(err)
// })

const fetchz = async () => {
    try {
        const res = await fetch('http://localhost:8900/server2/allusers');
        const data = await res.json();
        console.log(data)
    } catch (error) {
        console.log(error)
    }
}

fetchz()