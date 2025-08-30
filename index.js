const posts = [
	{
		name: "Vincent van Gogh",
		username: "vincey1853",
		location: "Zundert, Netherlands",
		avatar: "images/avatar-vangogh.jpg",
		post: "images/post-vangogh.jpg",
		comment: "just took a few mushrooms lol",
		likes: 21,
		liked: false,
	},
	{
		name: "Gustave Courbet",
		username: "gus1819",
		location: "Ornans, France",
		avatar: "images/avatar-courbet.jpg",
		post: "images/post-courbet.jpg",
		comment: "i'm feelin a bit stressed tbh",
		likes: 4,
		liked: false,
	},
	{
		name: "Joseph Ducreux",
		username: "jd1735",
		location: "Paris, France",
		avatar: "images/avatar-ducreux.jpg",
		post: "images/post-ducreux.jpg",
		comment:
			"gm friends! which coin are YOU stacking up today?? post below and WAGMI!",
		likes: 152,
		liked: false,
	},
];

const mainEl = document.querySelector("main");
for (let i = 0; i < posts.length; i += 1) {
	mainEl.innerHTML += `
    <section class="post">
				<section class="about-author">
					<div class="about-author-flex">
						<img
							src="/${posts[i].avatar}"
							alt="${posts[i].name} avatar picture"
							class="img-author-avatar"
						/>
						<div class="container-about-author">
							<h2 class="author-name">${posts[i].name}</h2>
							<p class="location">${posts[i].location}</p>
						</div>
					</div>
				</section>
				
				<img
					src="${posts[i].post}"
					alt="post of ${posts[i].name} art"
					class="img-post"
					data-id="${i}"
				/>

				<section class="post-info">
					<div class="post-interaction-flex">
						<img
							src="/images/icon-heart.png"
							alt="icon of heart"
							class="img-post-interaction"
							data-id="${i}"
						/>
						<img
							src="/images/icon-comment.png"
							alt="comment icon"
							class="img-post-interaction"
						/>
						<img
							src="/images/icon-dm.png"
							alt="direct message icon"
							class="img-post-interaction"
						/>
					</div>
					
					<h3 class="post-likes" id="likes-${i}">${posts[i].likes} likes</h3>
					
					<p class="post-comment">
						<span class="comment-author">${posts[i].username}</span> ${posts[i].comment}
					</p>
				</section>
			</section>
    `;
}

document.addEventListener("click", function (e) {
	if (
		e.target.classList.contains("img-post") ||
		e.target.classList.contains("img-post-interaction")
	) {
		const id = parseInt(e.target.dataset.id);
		const post = posts[id];

		if (!post.liked) {
			post.likes += 1;
			post.liked = true;
			document.getElementById(
				`likes-${id}`
			).textContent = `${post.likes} likes`;
		}
	}
});
