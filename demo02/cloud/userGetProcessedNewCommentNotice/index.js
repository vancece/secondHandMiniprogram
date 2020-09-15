// @Author: vancece
// @Time: 2020/9/14 15:06
// @ChangeTime: 2020年9月15日00:19:24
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

        //2.进行要获取的openid数组的获取
        let fromOpenidBoxArray = [];
        let isExit = false;
        for (let i = 0; i < targetCommentNoticeData.length; i++) {
            //  1.检查是否在数组中
            isExit = false;
            for (let j = 0; j < fromOpenidBoxArray.length; j++) {
                if(fromOpenidBoxArray[j] === targetCommentNoticeData[i].fromOpenid) {
                    isExit = true;
                }
            }

            //  2.如果没有的话，push
            if(!isExit) {
                fromOpenidBoxArray.push(targetCommentNoticeData[i].fromOpenid);
            }
        }

        console.log("加工后的数组是");
        console.log(fromOpenidBoxArray);

        if(fromOpenidBoxArray.length === 0) {
            return {
                newCommentNoticeData: []
            }
        }

        //3.进行数据的获取
        const _ = db.command;
        let targetUserData = await db.collection('user').where({
            openid: _.in(fromOpenidBoxArray)
        }).get();
        targetUserData = targetUserData.data;
        console.log("查询数据库");
        console.log(targetUserData);

        //4.进行对象数据的包装
        let userDataObj = {};
        for (let i = 0; i < targetUserData.length; i++) {
            userDataObj[targetUserData[i].openid] = targetUserData[i];
        }

        console.log("对象数据的包装是");
        console.log(userDataObj);

        //5.进行数据的烹饪
        for (let i = 0; i < targetCommentNoticeData.length; i++) {
            targetCommentNoticeData[i]['fromImageUrl'] = userDataObj[targetCommentNoticeData[i].fromOpenid].imageUrl;
            targetCommentNoticeData[i]['fromName'] = userDataObj[targetCommentNoticeData[i].fromOpenid].username;
        }

        console.log("烹饪的数据是");
        console.log(targetCommentNoticeData);
        return {
            newCommentNoticeData: targetCommentNoticeData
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
