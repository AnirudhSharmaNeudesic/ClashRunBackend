export const createUser = (req, res) => {
    const { user_name, email, id } = req.body;
    if (!user_name || !email || !id) {
        return res.status(400).json({ message: 'All fields are required' });
    }
}