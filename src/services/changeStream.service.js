import Unit from "../models/unit.model.js";
import Snapshot from "../models/snapshot.model.js";

export function startChangeStream(){
    const changeStream = Unit.watch();

    changeStream.on('change', async()=>{
        const today = new Date().toISOString().split('T')[0];
        const stats = await Unit.aggregate([
            {
                $group: {
                    _id: null,
                    total: {$sum: 1},
                    revoked: {
                        $sum: {
                            $cond: [{$eq: ['$status', 'REVOKED']},1,0]
                        }
                    }
                }
            }
        ]);

        await Snapshot.findOneAndUpdate(
            {date: today},
            {
                total: stats[0]?.total || 0,
                revoked: stats[0]?.revoked || 0
            },
            {upsert: true}
        )
    })
}