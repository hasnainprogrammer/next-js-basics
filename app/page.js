import Link from "next/link";

function Home() {
  return (
    <div>
      <h1>Hello from Next Js</h1>
      <Link href="/users">Users Page</Link>
    </div>
  );
}
export default Home;
