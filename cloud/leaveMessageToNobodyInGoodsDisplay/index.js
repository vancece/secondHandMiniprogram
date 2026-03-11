// <!--
// * @FileName: index
// * @FilePath: I:\WeiXin\ershougou\demo02\cloud\leaveMessageToNobodyInGoodsDisplay\index.js
// * @Author: vancece
// * @Email: vancece@outlook.com
// * @CreatedTime: 2020/8/23 22:54
// * @LastChangeTime: 2020年9月14日11:34:50
// * @Declaration: 传入goods默认id，用于商品的留言,同时进行通知的发送处理
// -->

// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init()
db = cloud.database();
exports.main = async (event, context) => {
// 云函数入口函数
    const wxContext = cloud.getWXContext();
    try {
        let targetGoods = await db.collection('goods').doc(event.goods_id).get();
        targetGoods = targetGoods.data;
        //进行数据加工
        cloud.callFunction({
            name: 'getTime',
            data: {}
        }).then((res) => {
            let now = res.result.time;
            let processedCommentData = {
                "commenterOpenid": wxContext.OPENID,
                "message": event.message,
                "time": now,
                "response": []
            };
            targetGoods.comment.push(processedCommentData);
            db.collection('goods').doc(event.goods_id).update({
                data: {
                    comment: targetGoods.comment
                }
            });

            //1.9如果是自己给自己留言的话，就不发送
            if(wxContext.OPENID === event.toOpenid) {
                console.log("自己给自己留言，不进行消息的通知");
                return "ok"
            }
            //2.进行留言通知的发送
            //  1.获取要跳转的url
            const detailPageSrc = '/pages/detail/detail' + '?' + '_id=' + event.goods_id;
            let messageTitle = "给你留言";
            let messageBody = event.message;
            console.log("插入通知");
            // console.log(time);
            let fromOpenid = wxContext.OPENID;
            cloud.callFunction({
                name: 'insertCommentNoticeByUserOpenid',
                data: {
                    toOpenid: event.toOpenid,
                    jumpToScr: detailPageSrc,
                    messageTitle: messageTitle,
                    messageBody: messageBody,
                    time: now,
                    fromOpenid: fromOpenid
                }
            });
        });
        return "ok"
    } catch (e) {
        console.error(e)
    }
}
