// controllers/applications.js

const express = require('express');
const router = express.Router();

const User = require('../models/user.js');
//Apllication index page 
router.get('/',(req,res)=>{
    try{
        res.render('applications/index.js');
    }catch(error){
        console.log(error);
    }
res.redirect('/')
});
//Application Create Form Page 
router.get('/new',async(req,res)=>{
    res.render('applications/new.ejs');

});

//Application Create Route 
router.post('/',async(req,res)=>{
    try{
        const currentuser=await User.findById(req.session.user._id);
            await currentuser.save();
            res.render('/application/new.ejs',{
                applicatsions:currentuser.applications,
            }

            );
           
    }catch(error){
            console.lof(error)
    }

});
//Application create route 
router.get('/:applicationId', async (req, res) => {
  try {
    // Look up the user from req.session
    const currentUser = await User.findById(req.session.user._id);
    // Find the application by the applicationId supplied from req.params
    const application = currentUser.applications.id(req.params.applicationId);
    // Render the show view, passing the application data in the context object
    res.render('applications/show.ejs', {
      application: application,
    });
  } catch (error) {
    // If any errors, log them and redirect back home
    console.log(error);
    res.redirect('/');
  }
});
//Application delete route 
router.delete('/:applicationId', async (req, res) => {
  try {
    // Look up the user from req.session
    const currentUser = await User.findById(req.session.user._id);
    // Use the Mongoose .deleteOne() method to delete
    // an application using the id supplied from req.params
    currentUser.applications.id(req.params.applicationId).deleteOne();
    // Save changes to the user
    await currentUser.save();
    // Redirect back to the applications index view
    res.redirect(`/users/${currentUser._id}/applications`);
  } catch (error) {
    // If any errors, log them and redirect back home
    console.log(error);
    res.redirect('/');
  }
});
// we will build out our router logic here

module.exports = router;
