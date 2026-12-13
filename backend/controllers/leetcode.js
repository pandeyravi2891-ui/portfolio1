
exports.getTotalSolved = async (req, res) => {
    try {
        const username = req.params.username || "Ravikant321";

        const query = `
            query userSessionProgress($username: String!) {
                matchedUser(username: $username) {
                    submitStats {
                        acSubmissionNum {
                            difficulty
                            count
                        }
                    }
                }
            }
        `;

        const response = await fetch(
            "https://leetcode.com/graphql",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Referer": "https://leetcode.com",
                    "Origin": "https://leetcode.com",
                    "User-Agent": "Mozilla/5.0"
                },
                body: JSON.stringify({
                    query,
                    variables: { username }
                })
            }
        );

        if (!response.ok) {
            return res.status(response.status).json({
                success: false,
                message: "Failed to fetch LeetCode stats"
            });
        }

        const result = await response.json();

        if (result.errors || !result.data?.matchedUser) {
            return res.status(404).json({
                success: false,
                message: "LeetCode user not found"
            });
        }

        const stats =
            result.data.matchedUser.submitStats.acSubmissionNum;

        const totalSolved = stats.find(
            item => item.difficulty === "All"
        )?.count || 0;

        return res.status(200).json({
            success: true,
            username,
            totalSolved
        });

    } catch (error) {
        console.error("LeetCode Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch LeetCode stats"
        });
    }
};
