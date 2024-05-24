const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');


const userSchema = new mongoose.Schema(
    {
        firstname: {
            type: String,
            required: true,
        },
    
        lastname: {
            type: String,
            required: true,
        },

        email: {
            type: String,
            required: true,
            unique: true,
        },
    
        password: {
            type: String,
            required: true,
            minlength:[8,'too short password'],
        },
    
        position: {
            type: String,
            enum: ["member", "admin"],
            default: "member"
        },
        active: {
            type: Boolean,
            default: true,
            required: false
        }, 
     

        passwordChangedAt: {
            type: Date,
            required: false,
          }, 
        passwordResetToken: {
            type: String,
            required: false,
          },
        passwordResetTokenExpires: {
            type: Date,
            required: false,
          },
          groups: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Group' }],
          categories:[{
            type: mongoose.Schema.Types.ObjectId,
           ref: "Categorie"
       }],
        permissions: [{
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Permission'
        }],

        groupId: { type: mongoose.Schema.Types.ObjectId, ref: 'Group' },
        
        // verificationToken: {
        //     type: String,
        //     required: true,
        // },
      
        // isVerified: {
        //     type: Boolean,
        //     default: false,
        // },

    },
    {timestamps:true}
);
//next yaani mech thezni lel next middlewares
//.pre(save) 9bal mataamel save lel user
userSchema.pre("save",async function(next){
    if(!this.isModified("password")) return next();
    //hashing user password
    this.password = await bcrypt.hash(this.password, 12);
    // generating verificationToken
    // this.verificationToken = crypto.randomBytes(20).toString('hex');
    // next();
});

userSchema.methods.createResetPasswordToken = function() {
    const resetToken = crypto.randomBytes(32).toString('hex');

    this.passwordResetToken = crypto
      .createHash('sha256')
      .update(resetToken)
      .digest('hex');

    this.passwordResetTokenExpires = Date.now() + 3600000; // 1 hour

    return resetToken;
};
const User = mongoose.model('User', userSchema);
module.exports = User;