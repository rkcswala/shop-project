import contact from '../models/contact.js'

export const postmessage = async (req,res) => {
  try {
    const  postdata = req.body;
    const data = await contact.create(postdata)

    res.status(200).json({
      success: true,
      message:"Message send successful ❤️",
      
    })
  } catch (error) {
    res.status(500).json({
      success:false,
      message:error.message
    })
  }
}


export const getmessage = async (req,res) => {
  try {
    const {id} = req.params
    const data = await contact.find()

    res.status(200).json({
      success:true,
      message:"data fetched. 👌",
      data
    })



  } catch (error) {
    res.status(500).json({
      success:false,
      messsage:error.message
    })
  }
}


export const deletemessage = async (req,res) => {
  try {
    const {id} = req.params;
    const deldata = await contact.findByIdAndDelete(id)

    if(!deldata){
      return res.status(404).json({
        success:false,
        message:"data not found 😥"
      })
    }

    res.status(200).json({
      success:true,
      message:"message deleted .👌"
    })


  } catch (error) {
    res.status(500).json({
      success:true,
      message:error.message
    })
  }
}