






db.topics.find({
date:{
    $gte: ISODate("2020-10-01"),
    $lte: ISODate("2020-10-31")
}
})
db.tasks.find({
    date:{
        $gte: ISODate("2020-10-01"),
        $lte: ISODate("2020-10-31")

    }
})
db.company_drives.find({
    date:{
        $gte: ISODate("2020-10-17"),
        $lte: ISODate("2020-10-31")
    }
})
db.company_drivers.find(
    {},
    {company :1, students_appeared:1,  _id :0}
)
db.codekata.find(
    {user_id :1},
    {problems_solved :1, _id :0}
)

db.mentors.find({
    $expr:{$gt:[{$size:"$mentees"},15]}
})
db.attandance.aggregate([
    {
        $match:{
            status :"absent",
            date:{
                $gte: ISODate("2020-10-15"),
                $lte: ISODate("2020-10-31")
            }
        }
    },
    {
        $lookup:{
            from :"tasks",
            localField :"user_id",
            foreignField :"user_id",
            as :"tasks"
        }
    },
    {
        $ match :{
            "tasks.submission" :"false"
        }
    },
    {
        count:" absolut_and_not_submitted"
    }
])
