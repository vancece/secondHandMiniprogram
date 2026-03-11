// @Author: vancece
// @Time: 2020/9/20 1:06
// @ChangeTime: 2020/9/20 1:06
// @Declaration: sort页面获取数据
// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init()

// 云函数入口函数
exports.main = async (event, context) => {
    const wxContext = cloud.getWXContext();
    const db = cloud.database();

    try {
        const $ = db.command.aggregate
        // console.log("开始")
        let result = await db.collection('goods').aggregate()
            .match({status: 1})
            .sort({
                timestamp: -1
            })
            .group({
                _id: '$sort',
                idBox: $.push('$_id'),
                bargainBox: $.push('$bargain'),
                picturesUrlBox: $.push('$picturesUrl'),
                titleBox: $.push('$title'),
                describeBox: $.push('$describe'),
                viewBox: $.push('$view')
            })
            .limit(100)
            .end()
        // console.log(result.list)
        return result.list;
    } catch (err) {
        console.error(err);
    }

    return {
        event,
        openid: wxContext.OPENID,
        appid: wxContext.APPID,
        unionid: wxContext.UNIONID,
    }
}
