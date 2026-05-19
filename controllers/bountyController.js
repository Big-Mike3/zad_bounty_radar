const Bounty = require("../models/Bounty");
const { fetchBounties } = require("../services/zadService");

async function getBounties(req, res) {
  try {
        const data = await fetchBounties();
        
        const enhancedData = data.map((bounty) => ({
            ...bounty,
            trendingScore: Math.floor(Math.random() * 100)
        }));
       
        await Bounty.insertMany(enhancedData);

        res.json(enhancedData);

  } catch (error) {
    res.status(500).json({
      message: "Error fetching bounties"
    });
  }
}
module.exports = {
  getBounties
};
