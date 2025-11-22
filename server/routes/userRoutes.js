const {register}=require("../controllers/usersController.js");
const router=require("express").Router();
router.post("/register",register);
module.exports=router;