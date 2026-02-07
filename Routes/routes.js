const router=require("express").Router();
const {createPost,getAllPosts, getPostById}=require("../Controllers/CreatePost")
const {LikePost,UnlikePost}=require("../Controllers/LikePost");
const {createComment,deleteComment}=require("../Controllers/CommentPost")

router.post("/createpost",createPost)
router.post("/likepost",LikePost)
router.post("/unlikepost",UnlikePost)
router.post("/commentpost",createComment)
router.get("/allpost",getAllPosts)
router.get("/postbyid/:id",getPostById)
router.post("/deletecomment",deleteComment)

module.exports=router;