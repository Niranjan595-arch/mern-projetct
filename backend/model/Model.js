import mongoose from "mongoose";


const UserSchema=new mongoose.Schema({

username:{
    type:String,
    required:true
},
email:{
     type:String,
     unique:true,
    required:true

},
password:{

     type:String,
    required:true

},
role:{

  type:String,
  enum: ["user", "admin"],
  default:"user"
}




})


export const User=mongoose.model("User",UserSchema)




const PlayerSchema = new mongoose.Schema({
  id: Number,
  web_name: String,
  element_type: Number,
  price: Number,
});

const MyTeamSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  players: [PlayerSchema],
});

export const MyTeam = mongoose.model("MyTeam", MyTeamSchema);