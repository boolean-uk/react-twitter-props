import { useState } from "react";
import initialTweets from "./assets/data/tweets.js";
import user from "./assets/data/user.js";
import SideMenu from "./components/SideMenu";
import Content from "./components/Content";
import Explore from "./components/Explore";

function App() {
	const [loggedInUser] = useState(user);
	const [tweets, setTweets] = useState(initialTweets);
	const [search, setSearch] = useState("");

	return (
		<div className="container">
			<SideMenu loggedInUser={loggedInUser} />
			<Content loggedInUser={loggedInUser} tweets={tweets} setTweets={setTweets} search={search} />
			<Explore search={search} setSearch={setSearch} /> {}
		</div>
	);
}

export default App;
