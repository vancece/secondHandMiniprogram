// @Author: vancece
// @Time: 2020/9/12 14:16
// @ChangeTime: 2020/9/12 14:16
// @Declaration: 通过传入的gid更改其status为2,
// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init()

// 云函数入口函数
exports.main = async (event, context) => {
    const wxContext = cloud.getWXContext();
    const db = cloud.database();
    console.log("参数gid" + event.gid);
    try {
        //1.进行检查否是是属于该用户的商品，才有权限更改商品的状态
        let targetResult = await db.collection('goods').doc(event.gid).get();
        targetResult = targetResult.data;
        console.log("从数据库获取的数据是"+targetResult);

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
