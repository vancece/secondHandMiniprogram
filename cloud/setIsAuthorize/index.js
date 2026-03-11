// <!--
// * @FileName: index
// * @FilePath: I:\WeiXin\ershougou\demo02\cloud\setIsAuthorize\index.js
// * @Author: vancece
// * @Email: vancece@outlook.com
// * @CreatedTime: 2020/8/21 2:55
// * @LastChangeTime: 2:55
// * @Declaration: 修改用户授权状态
// -->

// 云函数入口文件
const cloud = require('wx-server-sdk')
cloud.init()
const db = cloud.database()

// 云函数入口函数
exports.main = async (event, context) => {
	const wxContext = cloud.getWXContext();
	try {
		return await db
			.collection('user')
			.where({openid: wxContext.OPENID})
			.update({
				data: {
					isAuthorize: event.isAuthorize
				}
			});
	} catch (e) {
		console.error(e);
	}
}
