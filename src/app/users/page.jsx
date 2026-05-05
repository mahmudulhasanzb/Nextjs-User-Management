

const UsersPage = async () => {
  const res = await fetch('http://localhost:8000/users');
  
const users = await res.json()
console.log(users);

  return (
    <div>
      <h2>Users:</h2>
    </div>
  );
}

export default UsersPage