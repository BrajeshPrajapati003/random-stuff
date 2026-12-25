function Users(){
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(()=> {
        const fetchUsers = async()=>{
            try{
                setLoading(true);
                const res = await fetch("https://api.example.com/users");

                if()
            }
        }
    })
}
