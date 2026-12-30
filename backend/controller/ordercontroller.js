
import Order from "../models/order.js";

export const orderpost = async (req, res) => {
  try {
    const {
      userId,
      customer,
      products,
      totalAmount,
      address,
      city,
      pincode,
      paymentMethod
    } = req.body;

    if (
      !userId ||
      !customer?.name ||
      !customer?.phone ||
      !products?.length ||
      !address ||
      !city ||
      !pincode
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required order details"
      });
    }

    // Calculate total on server
    const calculatedTotal = products.reduce((sum, item) => {
      return sum + Number(item.price) * Number(item.quantity || 1);
    }, 0);

    const order = await Order.create({
      userId,
      customer,
      products,
      totalAmount: calculatedTotal,
      address,
      city,
      pincode,
      paymentMethod
    });

    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      order
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// GET ALL ORDERS
export const getorders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("userId", "name")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      total: orders.length,
      orders
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// GET SINGLE ORDER
export const getorderbyid = async (req, res) => {

  try {

    const { id } = req.params;

    const orders = await Order.find({
      userId: id
    }).populate("products.productId");

    res.status(200).json({
      success: true,
      orders
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};



export const updateorder = async (req, res) => {
  try {
    const { orderStatus, paymentStatus } = req.body;

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      {
        orderStatus,
        paymentStatus
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Order updated successfully",
      order
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};



export const deleteorder = async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Order deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
