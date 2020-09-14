// @Author: vancece
// @Time: 2020/9/14 15:06
// @ChangeTime: 2020/9/14 15:06
// @Declaration: 不需要传入任何参数，获取用户的commentNotice，然后进行加工，然后加工后的数据
// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init()

// 云函数入口函数
exports.main = async (event, context) => {
    const wxContext = cloud.getWXContext()
    const db = cloud.database();
    try {
        //1.进行数据的获取
        let targetCommentNoticeData = await db.collection('user').where({
            openid: wxContext.OPENID
        }).get();
        targetCommentNoticeData = targetCommentNoticeData.data[0].commentNotice;
        console.log("获取到用户的数据是");
        console.log(targetCommentNoticeData);

        //2.
        for (let i = 0; i < targetCommentNoticeData.length; i++) {

        }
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
