import { createUserService, deletUserService, getAllUsersService, getUserByIdService, updateUserService } from "../models/userModel.js";

//Standardized response function
const handleResponse = (res, status, message, data = null) => {
  res.status(status).json({
    status,
    message,
    data,
  });
};

export const createUser = async (req, res, next) => {
  const { name, email } = req.body;
  try {
    const newUser = await createUserService(name, email);
    handleResponse(res, 201, "User created successfully", newUser);
  } catch (err) {
    next(err);
  }
};

export const getAllUsers = async (req, res, next) => {
    try {
        const users = await getAllUsersService();
        handleResponse(res, 200, "All users fetched successfully", users)
    } catch (err) {
        next(err)
    }
}

export const getUserById = async (req, res, next) => {
    try {
        const user = await getUserByIdService(req.params.id);
        if(!user) {
            return handleResponse(res, 404, "User not found")
        }
            handleResponse(res, 200, "User fetched successfully by id", user)
    } catch (err) {
     next(err)   
    }
}

export const updateUserById = async (req, res, next) => {
    const {name, email} = req.body;
    try {
        const user = await getUserByIdService(req.params.id);
        if(!user) {
            return handleResponse(res, 404, "User not found")
        }
        const userUpdate = await updateUserService(req.params.id, name, email);
        handleResponse(res, 200, "User updated successfully", userUpdate)
    } catch (err) {
     next(err)   
    }
}

export const deleteUserById = async (req, res, next) => {
    try {
        const user = await getUserByIdService(req.params.id);
        if(!user) {
            return handleResponse(res, 404, "User not found")
        }
        await deletUserService(req.params.id);
            handleResponse(res, 200, "User deleted successfully")
    } catch (err) {
     next(err)   
    }
}
