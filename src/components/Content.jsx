import Tweet from "./Tweet";
import CreateTweetForm from "./CreateTweetForm";

const Content = ({ loggedInUser, tweets, setTweets, search }) => {
	const addTweet = (content) => {
		setTweets([
			{
				...loggedInUser,
				date: "1m",
				content,
				commentCount: 0,
				retweetCount: 0,
				heartCount: 0,
				analyticsCount: 0,
			},
			...tweets,
		]);
	};

	const filteredTweets = tweets.filter(
		(tweet) =>
			(tweet.name && tweet.name.toLowerCase().includes(search.toLowerCase())) ||
			(tweet.handle && tweet.handle.toLowerCase().includes(search.toLowerCase())) ||
			(tweet.content && tweet.content.toLowerCase().includes(search.toLowerCase()))
	);

	return (
		<main>
			<div className="top-bar">
				<h2 className="title">Home</h2>
			</div>
			<div className="create-tweet">
				<CreateTweetForm loggedInUser={loggedInUser} onAddTweet={addTweet} />
			</div>
			<div className="show-more-tweets">
				<p>Show 35 Tweets</p>
			</div>
			{filteredTweets.map((tweet, index) => (
				<Tweet tweet={tweet} key={index} />
			))}
		</main>
	);
};

export default Content;
