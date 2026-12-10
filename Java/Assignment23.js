
function fakeApi(endpoint, callback) {

    setTimeout(function() {

        if (endpoint === "user") {

            let user = {
                id: 1,
                name: "Ali"
            };

            callback(user);

        }

        else if (endpoint === "posts") {

            let posts = [
                {
                    id: 101,
                    title: "Learning JavaScript",
                    userId: 1
                },
                {
                    id: 102,
                    title: "Understanding Callbacks",
                    userId: 1
                }
            ];

            callback(posts);

        }

        else if (endpoint === "comments") {

            let comments = [
                {
                    id: 1,
                    postId: 101,
                    comment: "Very helpful post!"
                },
                {
                    id: 2,
                    postId: 101,
                    comment: "Great explanation!"
                }
            ];

            callback(comments);

        }

    }, 1500);

}


fakeApi("user", function(user) {

    console.log("User:", user);

    fakeApi("posts", function(posts) {

        let userPosts = posts.filter(function(post) {
            return post.userId === user.id;
        });

        console.log("User Posts:", userPosts);

        let firstPost = userPosts[0];

        fakeApi("comments", function(comments) {

            let postComments = comments.filter(function(comment) {
                return comment.postId === firstPost.id;
            });

            console.log("First Post Comments:", postComments);

        });

    });

});

setTimeout(function() {
    console.log("Hello!");
}, 2000);

setInterval(function() {
    console.log("Tick");
}, 1000);

let count = 0;

let timer = setInterval(function() {

    console.log("Tick");

    count++;

    if (count === 5) {
        clearInterval(timer);
        console.log("Timer stopped!");
    }

}, 1000);