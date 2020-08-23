// <!--
// * @FileName: index
// * @FilePath: I:\WeiXin\ershougou\demo02\cloud\leaveMessageToNobodyInGoodsDisplay\index.js
// * @Author: vancece
// * @Email: vancece@outlook.com
// * @CreatedTime: 2020/8/23 22:54
// * @LastChangeTime: 22:54
// * @Declaration: 传入goods默认id
// -->

// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init()
db = cloud.database();
exports.main = async (event, context) => {
// 云函数入口函数
    const wxContext = cloud.getWXContext();
    try{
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
                data:{
                    comment: targetGoods.comment
                }
            });
        });
        return "ok"
    }
    catch (e) {
        console.error(e)
    }
}
