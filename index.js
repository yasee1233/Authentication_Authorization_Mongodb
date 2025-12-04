const express =require('express');
const connectDB =require('./database.js');
const authRoutes=require('./routes/auth');
const User = require('./models/users');
const authmiddleware =require('./authmiddleware');
const adminmiddleware =require('./adminmiddleware');
const app =express();
connectDB();
app.use(express.json());
app.use('/auth',authRoutes);
app.get('/dashboard',authmiddleware, (req,res)=>{
  res.status(200).json({message:'Welcome to dashboard', userId : req.user.userId });
});
app.delete("/delete/:id",authmiddleware ,adminmiddleware, async(req,res)=>{
const userId =req.params.id;
const user =await User.findById(userId);
if(!user){{
  res.json({message :"User not found"});
}
await User.findByIdAndDelete(userId);
res.json({message :"User deleted successfully"});
}
})
app.listen(8080,()=>{
  console.log('Server running http://localhost:8080');
  console.log('Server running yaseen malik');
});