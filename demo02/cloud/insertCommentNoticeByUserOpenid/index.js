// @Author: vancece
// @Time: 2020/9/14 13:41
// @ChangeTime: 2020/9/14 13:41
// @Declaration: 必须传入一个对象，包括
//             toOpenid: ''目标用户oepnid
//             jumpToScr: '',
//             messageTitle: '',
//             messageBody: '',
//             time: '',
//             fromOpenid: ''
// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init()

// 云函数入口函数
exports.main = async (event, context) => {
    const wxContext = cloud.getWXContext()
    const db = cloud.database();
    try {
        // console.log("收到传入参数");
        // console.log(event);

        //1.包装数据
        let newNoticeObject = {
            id: '',
            jumpToScr: '',
            messageTitle: '',
            messageBody: '',
            time: '',
            fromOpenid: '',
            status: 0
        }
        //  1.包装id
        await cloud.callFunction({
            name: 'generateId',
            data: {}
        }).then((res)=>{
            // console.log(res.result);
            newNoticeObject.id = res.result;
            //  2.包装其他数据
            newNoticeObject.jumpToScr = event.jumpToScr;
            newNoticeObject.messageTitle = event.messageTitle;
            newNoticeObject.messageBody = event.messageBody;
            newNoticeObject.time = event.time;
            newNoticeObject.fromOpenid = event.fromOpenid;
        });
        // console.log("包装后的数据是");
        // console.log(newNoticeObject);

        //2.获取留言目标用户的数据
        let targetUserCursor = await db.collection('user').where({
            openid: event.toOpenid
        }).limit(1);

        let targetUserData = await targetUserCursor.get();
        targetUserData = targetUserData.data[0];
        // console.log("从数据库获取到该留言目标的数据是");
        // console.log(targetUserData);

        //对该用户commentNotice进行加工
        let targetCommentNoticeData = targetUserData.commentNotice;//array类型
        targetCommentNoticeData.push(newNoticeObject);

        //3.对数据进行更新
        targetUserCursor.update({
            data: {
                commentNotice: targetCommentNoticeData
            }
        });

        return 'ok';

    } catch (err) {
        console.log(err)
    }

    return {
        event,
        openid: wxContext.OPENID,
        appid: wxContext.APPID,
        unionid: wxContext.UNIONID,
    }
}
