// <!--
// * @FileName: index
// * @FilePath: I:\WeiXin\ershougou\demo02\cloud\responseByGoodsDefaultIdAndCommentIndexResponseIndex\index.js
// * @Author: vancece
// * @Email: vancece@outlook.com
// * @CreatedTime: 2020/8/24 3:49
// * @LastChangeTime: 3:49
// * @Declaration: 回复处理
// -->

// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init()
const db = cloud.database()
// 云函数入口函数
exports.main = async (event, context) => {
    const wxContext = cloud.getWXContext()
    //包装数据
    let targetGoods = await db.collection('goods').doc(event.goods_id).get();
    targetGoods = targetGoods.data;
    //进行数据加工
    let secondResponseData = {
        "responderOpenid": wxContext.OPENID,
        "toOpenid": event.toOpenid,
        "message": event.message,
    };
    targetGoods.comment[event.index].response[event.secondIndex].secondResponse.push(secondResponseData);
    db.collection('goods').doc(event.goods_id).update({
        data: {
            comment: targetGoods.comment
        }
    });

    //1.9如果是自己给自己留言的话，就不发送
    if(wxContext.OPENID === event.toOpenid) {
        // console.log("自己给自己回复，不进行消息的通知");
        return "ok"
    }
    //2.进行留言通知的发送
    //	0.获取时间
    cloud.callFunction({
        name: 'getTime',
        data: {}
    }).then((res) => {
        let now = res.result.time;

        //  1.获取要跳转的url
        const detailPageSrc = '/pages/detail/detail' + '?' + '_id=' + event.goods_id;
        let messageTitle = "给你回复";
        let messageBody = event.message;
        // console.log("插入通知");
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
}
