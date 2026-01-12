
#devTinder Api

#Auth Router
-post /signup
-post/login
-post/logout

#profile Router
-Get/profile/view
-patch/profile/edit
-patch/profile/password

#Connection Request Router
-post/request/send/intrested/:UserId
-post/request/send/ignored/:userId
-post/request/review/Accept/:RequestId
-post/request/review/reject/:RequestId

#User Router
-Get user/connection
-get user/request/recieved
-get user /feed           Get you profile for other User on the paltform




