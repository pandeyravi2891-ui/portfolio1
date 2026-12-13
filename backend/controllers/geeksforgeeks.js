exports.getGfgTotalSolved = async (req, res) => {
    try {
        const username = req.params.username || "royalbrahman";

        const response = await fetch(
            `https://authapi.geeksforgeeks.org/api-get/user-profile-info/?handle=${encodeURIComponent(username)}`,
            {
                method: "GET",
                headers: {
                    "User-Agent": "Mozilla/5.0"
                }
            }
        );

        if (response.status === 400 || response.status === 404) {
            return res.status(404).json({
                success: false,
                message: "GeeksforGeeks user not found"
            });
        }

        if (!response.ok) {
            return res.status(response.status).json({
                success: false,
                message: "Failed to fetch GeeksforGeeks stats"
            });
        }

        const result = await response.json();

        if (!result?.data) {
            return res.status(404).json({
                success: false,
                message: "GeeksforGeeks user not found"
            });
        }

        const totalSolved = result.data.total_problems_solved ?? 0;

        return res.status(200).json({
            success: true,
            username,
            totalSolved
        });
    } catch (error) {
        console.error("GeeksforGeeks Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch GeeksforGeeks stats"
        });
    }
};
