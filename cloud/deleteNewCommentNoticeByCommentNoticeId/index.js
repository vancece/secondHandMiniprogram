// @Author: vancece
// @Time: 2020/9/15 13:21
// @ChangeTime: 2020/9/15 13:21
// @Declaration: 接收参数commentNoticeId参数，进行该用户的未读留言消息的删除
// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init()

// 云函数入口函数
exports.main = async (event, context) => {
    const wxContext = cloud.getWXContext()
    const db = cloud.database();

    try {
        // console.log("传入的参数是");
        console.log(event);
        //1.获取用户的commentNotice
        let targetUserCursor = await db.collection('user').where({
            openid: wxContext.OPENID
        }).limit(1);
        let targetUserCommentNotice = await targetUserCursor.get();
        targetUserCommentNotice = targetUserCommentNotice.data[0].commentNotice;
        // console.log("从数据库获取的数组为");
        // console.log(targetUserCommentNotice);

        //2.进行指定数组索引的查找
        let targetIndex = -1;
        for (let i = 0; i < targetUserCommentNotice.length; i++) {
            if(targetUserCommentNotice[i].id === event.commentNoticeId) {
                targetIndex = i;
            }
        }

        //3.进行指定数组的删除
        if(targetIndex === -1) {
            console.log("没在数组中，退出");
            return 'ok';
        }
        let newCommentNotice = [];
        for (let i = 0; i < targetUserCommentNotice.length; i++) {
            if (i !== targetIndex) {
                newCommentNotice.push(targetUserCommentNotice[i]);
            }
        }
        console.log("加工后的数据为");
        console.log(newCommentNotice);

        //4.进行数据的更新
        targetUserCursor.update({
            data:{
                commentNotice: newCommentNotice
            }
        });
        return 'ok';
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
