import * as AuthServices from "../services/authService.js";

export const registration = async (req, res) => {
    const {firstName, lastName, dob, course, major, status} = req.body;
    try{
        const studentProfile = {
            firstName, lastName, dob, course, major, status
        }

        const result = await AuthServices.registerStudent(studentProfile);
        res.status(201).json({
            success: true,
            message: result
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "An error occured while registering the student."
        });
    }
}