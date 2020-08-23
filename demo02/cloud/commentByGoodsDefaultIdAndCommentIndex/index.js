// <!--
// * @FileName: index
// * @FilePath: I:\WeiXin\ershougou\demo02\cloud\commentByGoodsDefaultIdAndCommentIndex\index.js
// * @Author: vancece
// * @Email: vancece@outlook.com
// * @CreatedTime: 2020/8/24 2:46
// * @LastChangeTime: 2:46
// * @Declaration: 用户评论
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
	cloud.callFunction({
		name: 'getTime',
		data: {}
	}).then((res) => {
		let now = res.result.time;
		let processedResponseData = {
			"responderOpenid": wxContext.OPENID,
			"message": event.message,
			"time": now,
			"secondResponse": []
		};
		targetGoods.comment[event.index].response.push(processedResponseData);
		db.collection('goods').doc(event.goods_id).update({
			data:{
				comment: targetGoods.comment
			}
		});
	});
	return "ok"
}
