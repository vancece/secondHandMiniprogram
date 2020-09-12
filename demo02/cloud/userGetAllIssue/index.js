// @Author: vancece
// @Time: 2020/9/12 12:39
// @ChangeTime: 2020/9/12 12:39
// @Declaration: 用户获取所有已经发布的商品!!!存在数量限制
// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init()

// 云函数入口函数
exports.main = async (event, context) => {
    const MAX_LENGTH = 20;
    const wxContext = cloud.getWXContext();
    const db = cloud.database();
    try {
        let targetData = await db.collection('goods').where({
            ownerWxid: wxContext.OPENID
        }).limit(MAX_LENGTH).get();
        targetData = targetData.data;
        // console.log("找到的数据是");
        // console.log(targetData);

        //包装数据
        return targetData;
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
