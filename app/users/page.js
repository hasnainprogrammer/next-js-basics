import AddNewUser from "./components/AddNewUser";

async function UsersPage() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await res.json();

  return (
    <div className="m-8">
      <h1>Hello from UsersPage Page</h1>
      <AddNewUser />

      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}

      <p>Time: {new Date().toLocaleTimeString()}</p>
    </div>
  );
}
export default UsersPage;
