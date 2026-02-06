import { useState } from "react";
import G from "./componnets/SearchUser";
import GitHubSearch from "./componnets/SearchUser";

function App() {
  const [username, setUsername] = useState("");

  return (
    <>
  <GitHubSearch/>
    </>
  );
}

export default App;
