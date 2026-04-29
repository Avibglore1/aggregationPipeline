import Unit from "../models/unit.model.js";

export async function getOwnershipReport(req,res){
    const {drugType} = req.query;

    try {
        const result = await Unit.aggregate([
            {$match: {drugType}},
            {
                $graphLookup: {
                    from: 'medicineunits',
                    startWith: '$previousOwner',
                    connectFromField: 'previousOwner',
                    connectToField: 'currentOwner',
                    as: 'ownershipChain',
                    depthField: 'level'
                }
            },
            {
                $facet: {
                    totalUnits: [
                        {$count: 'count'}
                    ],
                    avgTransferTime: [
                        {
                            $group: {
                                _id: null,
                                avgTime: {$avg: '$transferTime'}
                            }
                        }
                    ],
                    revokedPercentage: [
                        {
                            $group: {
                                _id: '$status',
                                count: {$sum: 1}
                            }
                        }
                    ]
                }
            }
        ]);
        res.json(result);
    } catch (error) {
        res.status(500).json({error: error.message})
    }
}